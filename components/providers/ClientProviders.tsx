'use client';

import { ReactNode } from "react";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster as ShadcnToaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

type ClientProvidersProps = {
  children: ReactNode;
};

export function ClientProviders({ children }: ClientProvidersProps) {
  return (
    <TooltipProvider>
      {children}
      <ShadcnToaster />
      <SonnerToaster />
    </TooltipProvider>
  );
}
