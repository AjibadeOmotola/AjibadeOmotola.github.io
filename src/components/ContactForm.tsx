"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useActionState, useEffect, useRef } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { opportunityTypes } from "@/content/site";

const initial: ContactState = { status: "idle", message: "" };

const field =
  "w-full rounded-md border border-border bg-surface-2 px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle transition-colors focus:border-accent focus:outline-none";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") form.current?.reset();
  }, [state]);

  return (
    <form ref={form} action={action} className="panel space-y-4 p-5 sm:p-6" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-subtle">Name</span>
          <input name="name" required autoComplete="name" maxLength={200} className={field} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-subtle">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={320}
            className={field}
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-subtle">Opportunity</span>
        <select name="opportunity" defaultValue="" className={field}>
          <option value="" disabled>
            Type of opportunity
          </option>
          {opportunityTypes.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-subtle">Subject</span>
        <input name="subject" maxLength={300} className={field} placeholder="What's it about?" />
      </label>
      <label className="block">
        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-subtle">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          maxLength={5000}
          className={`${field} resize-y`}
          placeholder="Tell me about the role or project…"
        />
      </label>

      {/* Honeypot for bots: hidden from people and screen readers. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 font-medium text-accent-fg transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {pending ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
          {pending ? "Sending…" : "Send message"}
        </button>
        <p role="status" aria-live="polite" className="flex items-center gap-2 text-sm">
          {state.status === "success" && (
            <>
              <CircleCheck className="size-4 text-success" aria-hidden />
              <span className="text-success">{state.message}</span>
            </>
          )}
          {state.status === "error" && (
            <>
              <CircleAlert className="size-4 text-danger" aria-hidden />
              <span className="text-danger">{state.message}</span>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
