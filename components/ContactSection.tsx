"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FormStatus = "idle" | "success" | "error";

const createInitialFormState = () => ({
  name: "",
  company: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  consent: false,
});

export function ContactSection() {
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("Ett fel uppstod. Försök igen senare.");
  const [formData, setFormData] = useState(createInitialFormState());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("idle");
    setErrorMessage("Ett fel uppstod. Försök igen senare.");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        if (payload?.error) {
          setErrorMessage(payload.error);
        }
        throw new Error("Request failed");
      }

      setFormStatus("success");
      setFormData(createInitialFormState());
    } catch (error) {
      console.error("Failed to submit contact form", error);
      setFormStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (formStatus === "success") {
    return (
      <section id="kontakt" className="section-padding">
        <div className="section-container">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Tack för ditt meddelande!
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Vi har tagit emot ditt meddelande och återkommer så snart vi kan,
              vanligtvis inom 24 timmar.
            </p>
            <Button onClick={() => setFormStatus("idle")}>
              Skicka ett nytt meddelande
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="kontakt" className="section-padding">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Info */}
          <div>
            <span className="hero-badge mb-4">Kontakt</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Har du frågor? Vi hjälper dig gärna!
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Oavsett om du vill boka en demo, få en offert eller har frågor om
              TaxiDrift fyll i formuläret så hör vi av oss snart.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Send className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">E-post</h4>
                  <p className="text-muted-foreground">kontakt@TaxiDrift.se</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
            {formStatus === "error" && (
              <div className="flex items-center gap-3 p-4 mb-6 bg-destructive/10 border border-destructive/20 rounded-lg">
                <AlertCircle className="w-5 h-5 text-destructive" />
                <p className="text-sm text-destructive">
                  {errorMessage}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Namn *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Ditt namn"
                  />
                </div>
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Företag / Åkeri
                  </label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Företagsnamn"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    E-post *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="din@email.se"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Telefonnummer
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="070-123 45 67"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Välj ärende *
                </label>
                <Select
                  value={formData.subject}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, subject: value }))
                  }
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Välj ett alternativ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="demo">Boka demo</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                    <SelectItem value="pricing">Pris/offert</SelectItem>
                    <SelectItem value="other">Annat</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Meddelande *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Berätta mer om hur vi kan hjälpa dig..."
                />
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="consent"
                  checked={formData.consent}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({
                      ...prev,
                      consent: checked === true,
                    }))
                  }
                  required
                />
                <label
                  htmlFor="consent"
                  className="text-sm text-muted-foreground cursor-pointer"
                >
                  Jag godkänner att TaxiDrift behandlar mina uppgifter enligt{" "}
                  <a href="#" className="text-primary hover:underline">
                    integritetspolicyn
                  </a>
                  . *
                </label>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting || !formData.consent}
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    Skickar...
                  </>
                ) : (
                  <>
                    Skicka
                    <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
