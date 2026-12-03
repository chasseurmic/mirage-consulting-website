"use client";

import { useEffect, useRef, useState } from "react";

/*
  How an AI agent works inside a real process, in four beats.
  mode="scroll": pinned, the visitor's scroll advances the steps.
  mode="auto":   cycles on its own while visible.
*/

const STEPS = [
  {
    name: "Ingest",
    title: "An order arrives by email.",
    body: "A PDF purchase order lands in a shared inbox, like hundreds of others every week. No one has to open it.",
  },
  {
    name: "Understand",
    title: "The agent reads and extracts.",
    body: "Customer, products, quantities, delivery terms and prices are extracted, each field with a confidence score and a link to the page it came from.",
  },
  {
    name: "Act",
    title: "It checks the ERP and drafts the order.",
    body: "Stock, credit limit and contract price are checked against live data. The sales order is drafted, ready to post.",
  },
  {
    name: "Review",
    title: "A person approves what matters.",
    body: "Anything outside the rules (here, a price deviation) goes to a human with the evidence attached. Every decision is logged.",
  },
];

const FIELDS = [
  ["Customer", "Account #2041", "0.99"],
  ["Product", "Sunflower oil 1 L × 2,400", "0.97"],
  ["Delivery", "Jebel Ali · CFR · 12 Jan", "0.94"],
  ["Unit price", "USD 1.42", "0.92"],
];

function Panel({ step }: { step: number }) {
  const on = (n: number) => step >= n;
  return (
    <div className="relative rounded-[1.5rem] border border-line-night bg-night-2/90 p-5 shadow-2xl shadow-black/40 backdrop-blur sm:p-6">
      <div className="flex items-center gap-2 border-b border-line-night pb-4">
        <span className="h-2.5 w-2.5 rounded-full bg-night-3" />
        <span className="h-2.5 w-2.5 rounded-full bg-night-3" />
        <span className="h-2.5 w-2.5 rounded-full bg-night-3" />
        <span className="label ml-3 text-bone-faint">order-agent · run 7f3a</span>
      </div>

      {/* 1. Email */}
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-line-night p-3.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-night-3 text-[0.62rem] font-semibold text-bone-soft">PDF</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.92rem]">PO-48213 · Purchase order</p>
          <p className="truncate text-[0.78rem] text-bone-faint">orders@ · 3 pages · received 09:41</p>
        </div>
        <span className={`label transition-colors duration-500 ${on(1) ? "text-ember" : "text-bone-faint"}`}>{on(1) ? "Read" : "New"}</span>
      </div>

      {/* 2. Extraction */}
      <div className={`mt-3 grid gap-1.5 transition-all duration-700 ${on(1) ? "opacity-100" : "opacity-20"}`}>
        {FIELDS.map(([k, v, c], i) => (
          <div
            key={k}
            className="flex items-center gap-3 rounded-lg bg-night-3/50 px-3 py-2 text-[0.84rem]"
            style={{ transition: `opacity .5s ${i * 0.08}s, transform .5s ${i * 0.08}s`, opacity: on(1) ? 1 : 0, transform: on(1) ? "none" : "translateX(-8px)" }}
          >
            <span className="w-20 shrink-0 text-bone-faint">{k}</span>
            <span className="flex-1 truncate">{v}</span>
            <span className="label text-bone-faint">{c}</span>
          </div>
        ))}
      </div>

      {/* 3. ERP checks */}
      <div className={`mt-3 grid grid-cols-3 gap-1.5 transition-opacity duration-700 ${on(2) ? "opacity-100" : "opacity-15"}`}>
        {[
          ["Stock", "OK", false],
          ["Credit", "OK", false],
          ["Price", "+1.8%", true],
        ].map(([k, v, warn]) => (
          <div key={k as string} className={`rounded-lg border px-3 py-2 ${warn && on(2) ? "border-ember/60" : "border-line-night"}`}>
            <p className="label text-bone-faint">{k}</p>
            <p className={`mt-0.5 text-[0.92rem] font-medium ${warn && on(2) ? "text-ember" : ""}`}>{v}</p>
          </div>
        ))}
      </div>

      {/* 4. Human review */}
      <div
        className={`mt-3 rounded-xl border p-3.5 transition-all duration-700 ${on(3) ? "border-ember/60 bg-ember/[0.06] opacity-100" : "border-line-night opacity-15"}`}
      >
        <p className="text-[0.88rem]">
          <span className="text-ember">Approval needed:</span> price 1.8% above contract (threshold 1.5%).
        </p>
        <div className="mt-3 flex items-center gap-2">
          <span className="rounded-full bg-bone px-3 py-1 text-[0.78rem] font-medium text-night">Approve</span>
          <span className="rounded-full border border-line-night px-3 py-1 text-[0.78rem]">Edit</span>
          <span className="label ml-auto text-bone-faint">logged</span>
        </div>
      </div>
    </div>
  );
}

function StepList({ step }: { step: number }) {
  return (
    <ol className="flex gap-2">
      {STEPS.map((s, i) => (
        <li key={s.name} className="flex-1">
          <span className={`block h-[3px] rounded-full transition-colors duration-500 ${i <= step ? "bg-ember" : "bg-night-3"}`} />
          <span className={`label mt-2 block transition-colors duration-500 ${i === step ? "text-bone" : "text-bone-faint"}`}>
            {String(i + 1).padStart(2, "0")} {s.name}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function AgentPipeline({ mode = "auto", intro }: { mode?: "scroll" | "auto"; intro?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (mode === "scroll") {
      let raf = 0;
      const update = () => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const travel = r.height - window.innerHeight;
        const p = travel > 0 ? Math.min(Math.max(-r.top / travel, 0), 0.999) : 0;
        setStep(Math.floor(p * STEPS.length));
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("scroll", onScroll);
      };
    }
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (timer) clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2800);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [mode]);

  const s = STEPS[step];

  if (mode === "auto") {
    return (
      <div ref={ref} className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          {intro}
          <StepList step={step} />
          <div key={step} className="mt-8" style={{ animation: "toast-in .5s var(--ease-out) both" }}>
            <h3 className="display display-sm">{s.title}</h3>
            <p className="mt-3 max-w-md text-bone-soft">{s.body}</p>
          </div>
        </div>
        <Panel step={step} />
      </div>
    );
  }

  return (
    <div ref={ref} className="relative" style={{ height: "320svh" }}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="shell grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            {intro}
            <div className="mt-10">
              <StepList step={step} />
            </div>
            <div key={step} className="mt-8 min-h-[11rem]" style={{ animation: "toast-in .5s var(--ease-out) both" }}>
              <h3 className="display display-md">{s.title}</h3>
              <p className="mt-4 max-w-md text-bone-soft lede">{s.body}</p>
            </div>
          </div>
          <Panel step={step} />
        </div>
      </div>
    </div>
  );
}
