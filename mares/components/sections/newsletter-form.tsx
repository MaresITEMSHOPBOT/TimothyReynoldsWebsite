"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

const schema = z.object({
  email: z
    .string()
    .min(1, "Zadej e-mail")
    .email("Neplatný formát e-mailu"),
});

type FormValues = z.infer<typeof schema>;

type Variant = "footer" | "inline" | "popup";

type Props = {
  variant?: Variant;
  className?: string;
  onSuccess?: () => void;
};

export function NewsletterForm({ variant = "inline", className, onSuccess }: Props) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed");
      setSubmitted(true);
      reset();
      toast.success("Děkujeme. Brzy se ozveme.");
      onSuccess?.();
    } catch {
      toast.error("Něco se nepodařilo. Zkus to znovu.");
    }
  });

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "flex items-center gap-3 rounded-md border border-green/40 bg-green/10 px-4 py-3 text-sm text-cream",
          className,
        )}
      >
        <Check className="h-4 w-4 text-green-light" aria-hidden="true" />
        <span>Děkujeme. Brzy se ozveme.</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("flex flex-col gap-2", className)}
    >
      <div className="flex w-full items-center gap-2">
        <label htmlFor={`newsletter-${variant}`} className="sr-only">
          E-mail
        </label>
        <Input
          id={`newsletter-${variant}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="tvůj@email.cz"
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? `newsletter-${variant}-err` : undefined}
          {...register("email")}
          className={cn(
            "h-11 rounded-full border-line-strong bg-transparent px-4 text-sm",
            errors.email && "border-coral",
          )}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          aria-label="Odeslat"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-bg transition-all hover:bg-coral hover:text-cream cursor-pointer disabled:opacity-50"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {errors.email && (
        <p id={`newsletter-${variant}-err`} className="text-xs text-coral">
          {errors.email.message}
        </p>
      )}
      <p className="text-xs text-cream-dim/70">
        Posíláme jen to, co stojí za to. Odhlásit se můžeš jedním klikem.
      </p>
    </form>
  );
}
