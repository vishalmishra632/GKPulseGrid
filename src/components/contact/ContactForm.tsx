"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, TriangleAlert } from "lucide-react";
import { type BaseSyntheticEvent, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/Card";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import {
  contactFormCopy,
  contactFormResult,
  contactServiceOptions,
} from "@/content/contact";
import { contactFormSchema, honeypotField, type ContactFormValues } from "@/lib/validation/contact";

type SubmitState = "idle" | "submitting" | "success" | "error";

/** The public contact form. Validates with the shared Zod schema on the client,
 *  posts to /api/contact (which re-validates), and swaps to a success panel. */
export function ContactForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  async function submitLead(values: ContactFormValues, event?: BaseSyntheticEvent) {
    setState("submitting");
    setServerError(null);
    const honeypot = (event?.target as HTMLFormElement | undefined)?.elements.namedItem(honeypotField);
    const honeypotValue = honeypot instanceof HTMLInputElement ? honeypot.value : "";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, [honeypotField]: honeypotValue }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        setServerError(data?.error ?? null);
        setState("error");
        return;
      }
      reset();
      setState("success");
    } catch {
      setServerError(null);
      setState("error");
    }
  }

  if (state === "success") {
    return <SuccessPanel onReset={() => setState("idle")} />;
  }

  return (
    <GlassCard className="p-6 sm:p-8">
      <h2 className="font-display text-h2 font-semibold text-foreground">Send us a message</h2>
      <p className="mt-2 text-sm text-muted">
        Fill this in and the right person gets back to you — usually within a few hours.
      </p>

      {state === "error" ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-foreground"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />
          <span>{serverError ?? contactFormResult.error.body}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(submitLead)} noValidate className="mt-6 flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField name="name" label={contactFormCopy.name.label} required error={errors.name?.message}>
            {(field) => (
              <Input
                {...field}
                {...register("name")}
                type="text"
                autoComplete="name"
                placeholder={contactFormCopy.name.placeholder}
              />
            )}
          </FormField>

          <FormField name="email" label={contactFormCopy.email.label} required error={errors.email?.message}>
            {(field) => (
              <Input
                {...field}
                {...register("email")}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder={contactFormCopy.email.placeholder}
              />
            )}
          </FormField>

          <FormField
            name="phone"
            label={contactFormCopy.phone.label}
            helper={contactFormCopy.phone.helper}
            error={errors.phone?.message}
          >
            {(field) => (
              <Input
                {...field}
                {...register("phone")}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={contactFormCopy.phone.placeholder}
              />
            )}
          </FormField>

          <FormField
            name="service"
            label={contactFormCopy.service.label}
            required
            error={errors.service ? "Please choose a service" : undefined}
          >
            {(field) => (
              <Select {...field} {...register("service")} defaultValue="">
                <option value="" disabled>
                  {contactFormCopy.service.placeholder}
                </option>
                {contactServiceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            )}
          </FormField>
        </div>

        <FormField name="message" label={contactFormCopy.message.label} required error={errors.message?.message}>
          {(field) => (
            <Textarea
              {...field}
              {...register("message")}
              rows={5}
              placeholder={contactFormCopy.message.placeholder}
            />
          )}
        </FormField>

        {/* Honeypot — hidden from users and assistive tech; bots fill it, we drop it. */}
        <div aria-hidden className="pointer-events-none absolute left-[-9999px] size-0 overflow-hidden">
          <label htmlFor={honeypotField}>Company website</label>
          <input id={honeypotField} name={honeypotField} type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <Button type="submit" size="lg" loading={state === "submitting"} className="mt-1 sm:self-start">
          {state === "submitting" ? contactFormCopy.submitting : contactFormCopy.submit}
        </Button>
      </form>
    </GlassCard>
  );
}

/** Confirmation shown after a successful submission. */
function SuccessPanel({ onReset }: { onReset: () => void }) {
  return (
    <div role="status" aria-live="polite">
      <GlassCard className="flex flex-col items-center gap-4 p-8 text-center sm:p-12">
        <span className="inline-flex size-14 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <h2 className="font-display text-h2 font-semibold text-foreground">
          {contactFormResult.success.title}
        </h2>
        <p className="max-w-md text-muted">{contactFormResult.success.body}</p>
        <Button variant="outline" onClick={onReset} className="mt-2">
          {contactFormResult.success.again}
        </Button>
      </GlassCard>
    </div>
  );
}
