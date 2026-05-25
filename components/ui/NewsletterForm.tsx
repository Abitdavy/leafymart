"use client";

import { useState } from "react";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");

    // Simulate API call — replace with your real endpoint
    await new Promise((resolve) => setTimeout(resolve, 1200));

    try {
      // Replace this with: await fetch("/api/newsletter", { method: "POST", body: JSON.stringify({ email }) });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex items-center gap-2 text-white bg-white/10 px-5 py-3 rounded-xl border border-green-400/40">
        <CheckCircle
          className="w-5 h-5 text-green-200 shrink-0"
          aria-hidden="true"
        />
        <p className="text-sm font-medium">
          You&apos;re subscribed! Check your inbox.
        </p>
      </div>
    );
  }

  return (
    <form
      className="flex w-full md:w-auto gap-2"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="flex-1 md:w-64">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          disabled={status === "loading"}
          aria-describedby={status === "error" ? "newsletter-error" : undefined}
          className="w-full px-4 py-2.5 rounded-xl bg-white/10 text-white placeholder-green-200 border border-green-400/40 outline-none focus:border-white transition-colors text-sm disabled:opacity-60"
        />
        {status === "error" && (
          <p
            id="newsletter-error"
            role="alert"
            className="flex items-center gap-1 text-red-300 text-xs mt-1"
          >
            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
            Something went wrong. Please try again.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading" || !email}
        className="px-5 py-2.5 bg-white text-brand-green font-semibold rounded-xl text-sm hover:bg-green-50 transition-colors whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Subscribing…</span>
          </>
        ) : (
          "Subscribe"
        )}
      </button>
    </form>
  );
}
