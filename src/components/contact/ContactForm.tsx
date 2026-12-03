"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { unlock } from "@/components/quest/store";

// Same Formspree form and Turnstile widget as the group website. Submissions are tagged
// "[mirage.consulting]" in the subject. Add mirage.consulting to the widget's hostnames in Cloudflare.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mwvryvwg";
const TURNSTILE_SITE_KEY = "0x4AAAAAACtPocuLORo75MMH";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string;
      reset: (id: string) => void;
    };
  }
}

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ interests }: { interests: string[] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [token, setToken] = useState("");
  const [captcha, setCaptcha] = useState<"loading" | "ready" | "unavailable">("loading");
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef("");

  useEffect(() => {
    let cancelled = false;
    let tries = 0;
    const render = () => {
      if (cancelled || !box.current) return;
      if (!window.turnstile) {
        if (++tries > 40) return setCaptcha("unavailable");
        window.setTimeout(render, 200);
        return;
      }
      if (box.current.childElementCount > 0) return;
      widget.current = window.turnstile.render(box.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "dark",
        callback: (t: string) => {
          setToken(t);
          setCaptcha("ready");
        },
        "expired-callback": () => setToken(""),
        "error-callback": () => setCaptcha("unavailable"),
      });
    };
    if (!document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.onerror = () => setCaptcha("unavailable");
      document.head.appendChild(s);
    }
    render();
    return () => {
      cancelled = true;
    };
  }, []);

  const toggle = (i: string) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (captcha !== "unavailable" && !token) {
      setError("Please complete the security check just above the button.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("interests", picked.join(", ") || "Not specified");
    data.set("_subject", `[mirage.consulting] New enquiry${picked.length ? `: ${picked.join(", ")}` : ""}`);
    data.set("source", "mirage.consulting/contact");
    if (token) data.set("cf-turnstile-response", token);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (res.ok) {
        form.reset();
        setPicked([]);
        setStatus("sent");
        unlock("signal");
        if (window.turnstile && widget.current) window.turnstile.reset(widget.current);
        setToken("");
      } else {
        const json = await res.json().catch(() => null);
        setError(json?.errors?.[0]?.message ?? "Something went wrong on our side.");
        setStatus("error");
      }
    } catch {
      setError("Network error. Please check your connection.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="relative overflow-hidden rounded-[1.75rem] border border-ember/40 bg-ember/10 p-10 sm:p-14" role="status">
        <p className="label text-ember">Signal received</p>
        <p className="display display-md mt-5">Thank you. We&apos;re on it.</p>
        <p className="mt-5 max-w-md text-bone-soft">
          A real person will reply within one business day, usually with a couple of questions and a proposed time for a
          call.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost mt-8">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-10" noValidate={false}>
      <fieldset>
        <legend className="label text-bone-soft">What are you interested in?</legend>
        <div className="mt-5 flex flex-wrap gap-2">
          {interests.map((i) => {
            const on = picked.includes(i);
            return (
              <button
                key={i}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(i)}
                className={`rounded-full border px-4 py-2 text-[0.95rem] transition-[background,border-color,color] duration-300 ${
                  on ? "border-ember bg-ember text-night" : "border-line-night text-bone-soft hover:border-bone-soft hover:text-bone"
                }`}
              >
                {on && <span aria-hidden>✓ </span>}
                {i}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <label className="block">
          <span className="label text-bone-soft">Name *</span>
          <input name="name" required autoComplete="name" className="field" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="label text-bone-soft">Work email *</span>
          <input name="email" type="email" required autoComplete="email" className="field" placeholder="you@company.com" />
        </label>
        <label className="block">
          <span className="label text-bone-soft">Company</span>
          <input name="company" autoComplete="organization" className="field" placeholder="Optional" />
        </label>
        <label className="block">
          <span className="label text-bone-soft">When would you like to start?</span>
          <select name="timeline" className="field" defaultValue="">
            <option value="">Select…</option>
            <option>As soon as possible</option>
            <option>Within 3 months</option>
            <option>Later this year</option>
            <option>Just exploring</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="label text-bone-soft">Tell us about it *</span>
        <textarea
          name="message"
          required
          rows={5}
          className="field resize-y"
          placeholder="What are you trying to achieve, what's in the way, and what does success look like?"
        />
      </label>

      <div className="hidden" aria-hidden>
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div ref={box} className={captcha === "unavailable" ? "hidden" : "min-h-[65px]"} />

      {status === "error" && error && (
        <p className="rounded-xl border border-ember/40 bg-ember/10 px-5 py-4 text-[0.95rem]" role="alert">
          {error} You can also write to us directly at{" "}
          <a href={`mailto:${site.email}`} className="text-ember link-underline">
            {site.email}
          </a>
          .
        </p>
      )}

      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" disabled={status === "sending"} className="btn btn-ember disabled:cursor-wait disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send message"} <span className="arrow" aria-hidden>→</span>
        </button>
        <p className="text-sm text-bone-faint">We reply within one business day. NDA on request.</p>
      </div>
    </form>
  );
}
