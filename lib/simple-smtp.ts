// Lightweight SMTP transport to avoid bundling the full nodemailer dependency.
import { connect as createNetConnection, Socket } from "node:net";
import { connect as createTlsConnection, TLSSocket } from "node:tls";

export type SmtpTransportOptions = {
  host: string;
  port: number;
  secure?: boolean;
  auth: {
    user: string;
    pass: string;
  };
  helo?: string;
  timeoutMs?: number;
  allowStartTls?: boolean;
};

export type SendMailOptions = {
  from: string;
  to: string | string[];
  replyTo?: string;
  subject: string;
  text?: string;
  html?: string;
};

type ResolvedTransportOptions = {
  host: string;
  port: number;
  secure: boolean;
  auth: SmtpTransportOptions["auth"];
  helo: string;
  timeoutMs: number;
  allowStartTls: boolean;
};

type SocketLike = Socket | TLSSocket;

type SmtpResponse = {
  code: number;
  lines: string[];
};

export type SimpleTransport = {
  sendMail: (mail: SendMailOptions) => Promise<void>;
};

export function createTransport(options: SmtpTransportOptions): SimpleTransport {
  const resolved: ResolvedTransportOptions = {
    host: options.host,
    port: options.port,
    secure: options.secure ?? options.port === 465,
    auth: options.auth,
    helo: options.helo ?? options.host ?? "localhost",
    timeoutMs: options.timeoutMs ?? 15000,
    allowStartTls: options.allowStartTls ?? true,
  };

  return {
    async sendMail(mail) {
      const connection = new SmtpConnection(resolved);
      await connection.send(mail);
    },
  };
}

class SmtpConnection {
  private socket: SocketLike | null = null;

  constructor(private readonly options: ResolvedTransportOptions) {}

  async send(mail: SendMailOptions) {
    const recipients = normalizeAddressList(mail.to);
    if (recipients.length === 0) {
      throw new Error("No recipients provided");
    }

    this.socket = await this.createSocket();

    try {
      await this.expectResponse(220);
      let ehloResponse = await this.sendCommand(`EHLO ${this.options.helo}`, 250);

      if (
        !this.options.secure &&
        this.options.allowStartTls &&
        responseSupportsStartTls(ehloResponse)
      ) {
        await this.sendCommand("STARTTLS", 220);
        this.socket = await this.upgradeToTls(this.socket!);
        ehloResponse = await this.sendCommand(`EHLO ${this.options.helo}`, 250);
      }

      await this.performAuth();

      await this.sendCommand(`MAIL FROM:<${sanitizeAddress(mail.from)}>`, 250);

      for (const recipient of recipients) {
        await this.sendCommand(`RCPT TO:<${sanitizeAddress(recipient)}>`, [250, 251]);
      }

      await this.sendCommand("DATA", 354);

      const message = buildMessage(mail, recipients);
      await this.write(`${message}\r\n.\r\n`);
      await this.expectResponse(250);

      await this.sendCommand("QUIT", 221);
    } finally {
      this.close();
    }
  }

  private createSocket(): Promise<SocketLike> {
    const { host, port, secure, timeoutMs } = this.options;

    return new Promise((resolve, reject) => {
      const handleError = (error: Error) => {
        cleanup();
        reject(error);
      };

      const handleConnect = () => {
        cleanup();
        socket.setTimeout(timeoutMs, () => {
          socket.destroy(new Error("SMTP connection timed out"));
        });
        resolve(socket);
      };

      const cleanup = () => {
        socket.removeListener("error", handleError);
        socket.removeListener("secureConnect", handleConnect);
        socket.removeListener("connect", handleConnect);
      };

      const socket = secure
        ? createTlsConnection(
            {
              host,
              port,
              servername: host,
            },
            handleConnect,
          )
        : createNetConnection({ host, port }, handleConnect);

      socket.once("error", handleError);
    });
  }

  private upgradeToTls(currentSocket: SocketLike): Promise<TLSSocket> {
    return new Promise((resolve, reject) => {
      const tlsSocket = createTlsConnection(
        {
          socket: currentSocket,
          host: this.options.host,
          servername: this.options.host,
        },
        () => resolve(tlsSocket),
      );

      tlsSocket.once("error", reject);
    });
  }

  private async performAuth() {
    const { user, pass } = this.options.auth;
    await this.sendCommand("AUTH LOGIN", 334);
    await this.sendCommand(Buffer.from(user).toString("base64"), 334);
    await this.sendCommand(Buffer.from(pass).toString("base64"), 235);
  }

  private sendCommand(command: string, expected: number | number[]) {
    return this.write(`${command}\r\n`).then(() => this.expectResponse(expected));
  }

  private expectResponse(expected: number | number[]) {
    const allowed = Array.isArray(expected) ? expected : [expected];
    return this.readResponse().then((response) => {
      if (!allowed.includes(response.code)) {
        throw new Error(
          `Unexpected SMTP response ${response.code}: ${response.lines.join(" ")}`,
        );
      }
      return response;
    });
  }

  private readResponse(): Promise<SmtpResponse> {
    if (!this.socket) {
      return Promise.reject(new Error("SMTP connection not established"));
    }

    const socket = this.socket;

    return new Promise((resolve, reject) => {
      let buffer = "";

      const cleanup = () => {
        socket.removeListener("data", handleData);
        socket.removeListener("error", handleError);
        socket.removeListener("close", handleClose);
      };

      const handleError = (error: Error) => {
        cleanup();
        reject(error);
      };

      const handleClose = () => {
        cleanup();
        reject(new Error("SMTP connection closed unexpectedly"));
      };

      const handleData = (chunk: Buffer) => {
        buffer += chunk.toString("utf8");
        const response = parseResponse(buffer);
        if (!response) {
          return;
        }
        cleanup();
        resolve(response);
      };

      socket.on("data", handleData);
      socket.once("error", handleError);
      socket.once("close", handleClose);
    });
  }

  private write(data: string) {
    if (!this.socket) {
      return Promise.reject(new Error("SMTP connection not established"));
    }

    return new Promise<void>((resolve, reject) => {
      this.socket!.write(data, (error) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
  }

  private close() {
    if (this.socket) {
      this.socket.removeAllListeners();
      this.socket.end();
      this.socket.destroy();
      this.socket = null;
    }
  }
}

function parseResponse(buffer: string): SmtpResponse | null {
  if (!buffer.includes("\r\n")) {
    return null;
  }

  const lines = buffer.split("\r\n");
  if (lines[lines.length - 1] === "") {
    lines.pop();
  }

  const lastLine = lines[lines.length - 1];
  if (!lastLine) {
    return null;
  }

  if (/^\d{3}-/.test(lastLine)) {
    return null;
  }

  if (!/^\d{3}\s/.test(lastLine)) {
    return null;
  }

  return {
    code: Number(lastLine.slice(0, 3)),
    lines,
  };
}

function responseSupportsStartTls(response: SmtpResponse) {
  return response.lines.some((line) => line.toUpperCase().includes("STARTTLS"));
}

function normalizeAddressList(value: string | string[]): string[] {
  const normalized = Array.isArray(value) ? value : value.split(",");
  return normalized
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);
}

function sanitizeHeader(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function sanitizeAddress(value: string) {
  const trimmed = value.trim();
  const match = /<([^>]+)>/.exec(trimmed);
  const address = match ? match[1] : trimmed;
  return address.replace(/[\r\n\s]/g, "");
}

function buildMessage(mail: SendMailOptions, recipients: string[]) {
  const headers = [
    `From: ${sanitizeHeader(mail.from)}`,
    `To: ${sanitizeHeader(recipients.join(", "))}`,
    `Subject: ${sanitizeHeader(mail.subject)}`,
    "MIME-Version: 1.0",
  ];

  if (mail.replyTo) {
    headers.push(`Reply-To: ${sanitizeHeader(mail.replyTo)}`);
  }

  const content = buildContent(mail);
  headers.push(...content);

  const message = headers.join("\r\n");
  return dotStuff(message);
}

function buildContent(mail: SendMailOptions) {
  const text = normalizeBody(mail.text ?? "");
  const html = mail.html ? normalizeBody(mail.html) : undefined;

  if (text && html) {
    const boundary = `simple-boundary-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 8)}`;
    return [
      `Content-Type: multipart/alternative; boundary="${boundary}"`,
      "",
      `--${boundary}`,
      "Content-Type: text/plain; charset=utf-8",
      "Content-Transfer-Encoding: 7bit",
      "",
      text,
      `--${boundary}`,
      "Content-Type: text/html; charset=utf-8",
      "Content-Transfer-Encoding: 7bit",
      "",
      html,
      `--${boundary}--`,
    ];
  }

  if (html) {
    return [
      "Content-Type: text/html; charset=utf-8",
      "Content-Transfer-Encoding: 7bit",
      "",
      html,
    ];
  }

  return [
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 7bit",
    "",
    text,
  ];
}

function normalizeBody(value: string) {
  return value.replace(/\r\n/g, "\n").replace(/\n/g, "\r\n");
}

function dotStuff(content: string) {
  return content.replace(/(^|\r\n)\./g, "$1..");
}
