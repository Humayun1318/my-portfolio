"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [error, setError] = useState<string>("");
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const name = (form.querySelector("#firstname") as HTMLInputElement).value;
    const email = (form.querySelector("#email") as HTMLInputElement).value;
    const message = (form.querySelector("#message") as HTMLTextAreaElement).value;

    if (!name) {
      return setError("Name");
    } else if (!email) {
      return setError("Mail");
    } else if (!message) {
      return setError("Message");
    }

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });

    const data = await res.json();
    if (data.success) {
      toast.success("Message sent successfully!", {
        position: "top-center",
      });
      form.reset();
      setError("");
    } else {
      toast.warn("Error sending message!", { position: "top-center" });
    }
  };

  return (
    <div className="mx-auto w-full max-w-11/12 rounded-2xl p-6 md:p-8 bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 shadow-sm transition-all duration-300 dark:bg-card/30 dark:border-border/30">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">Get in Touch</h2>
        <p className="mt-2 text-muted-foreground">
          Have a question or want to collaborate? I&apos;d love to hear from you. Drop me a message below.
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <LabelInputContainer>
          <Label htmlFor="firstname" className="text-base font-medium">
            Your Name
          </Label>
          <Input
            id="firstname"
            placeholder="John Doe"
            type="text"
            className="mt-2"
          />
          {error === "Name" && <p className="text-sm text-destructive mt-1">Name is required</p>}
        </LabelInputContainer>

        <LabelInputContainer>
          <Label htmlFor="email" className="text-base font-medium">
            Email Address
          </Label>
          <Input
            id="email"
            placeholder="john@example.com"
            type="email"
            className="mt-2"
          />
          {error === "Mail" && <p className="text-sm text-destructive mt-1">Email is required</p>}
        </LabelInputContainer>

        <LabelInputContainer>
          <Label htmlFor="message" className="text-base font-medium">
            Message
          </Label>
          <Textarea
            id="message"
            placeholder="Tell me about your project or question..."
            rows={5}
            className="mt-2"
          />
          {error === "Message" && <p className="text-sm text-destructive mt-1">Message is required</p>}
        </LabelInputContainer>

        <Button
          className="w-full h-11 mt-6 text-base font-semibold"
          type="submit"
          size="lg"
        >
          Send Message
        </Button>

        <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
      </form>
    </div>
  );
}

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("w-full flex flex-col space-y-2", className)}>{children}</div>
);
