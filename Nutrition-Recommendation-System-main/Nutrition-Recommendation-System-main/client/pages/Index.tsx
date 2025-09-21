import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { DemoResponse } from "@shared/api";

export default function Index() {
  const [exampleFromServer, setExampleFromServer] = useState("");
  useEffect(() => {
    fetchDemo();
  }, []);

  const fetchDemo = async () => {
    try {
      const response = await fetch("/api/demo");
      const data = (await response.json()) as DemoResponse;
      setExampleFromServer(data.message);
    } catch (error) {
      // no-op
    }
  };

  return (
    <div className="space-y-16">
      <Hero />
      <Goals />
      <Features />
      <Endpoints />
      <CTA />
      <p className="hidden">{exampleFromServer}</p>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-emerald-600 via-emerald-500 to-emerald-700 px-6 py-14 text-primary-foreground shadow-lg">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-black/10 blur-3xl" />
      <div className="relative mx-auto max-w-3xl text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Personalized Nutrition Recommendations
        </h1>
        <p className="mt-4 text-white/90 text-lg">
          Detect nutrient gaps from your diet, symptoms, and labs. Get
          explainable meal plans and safe supplement guidance—tailored to your
          restrictions.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/analyze"
            className="inline-flex items-center rounded-xl bg-white px-5 py-3 text-emerald-900 font-semibold shadow hover:brightness-95"
          >
            Try the Analyzer
          </Link>
        </div>
        <p className="mt-4 text-xs text-white/70">
          Disclaimer: Educational purposes only. Not medical advice.
        </p>
      </div>
    </section>
  );
}

function Goals() {
  const items = [
    "Detect macro- and micronutrient deficiencies",
    "Generate meal plans and grocery lists",
    "Explainable recommendations with evidence",
    "Respect allergies and dietary restrictions",
    "CLI + optional web UI and JSON REST API",
    "100% Python backend design (this UI is a demo)",
  ];
  return (
    <section>
      <h2 className="text-2xl font-bold">Goals</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((g) => (
          <li
            key={g}
            className="flex items-start gap-3 rounded-xl border border-border bg-card/60 p-4 shadow-sm"
          >
            <CheckIcon className="mt-0.5 h-5 w-5 text-emerald-600" />
            <span>{g}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Features() {
  const core = [
    "User profile with health data",
    "Diet logs + symptoms + labs ingestion",
    "Rule-based inference + optional ML",
    "Personalized meal planning",
    "Explainable outputs with %RDI",
    "Export: JSON, PDF summary, grocery list",
  ];
  return (
    <section>
      <h2 className="text-2xl font-bold">Core Features</h2>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {core.map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-border bg-card/60 p-6 shadow-sm"
          >
            <div
              className={cn(
                "mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full",
                "bg-emerald-100 text-emerald-900",
              )}
            >
              <LeafIcon className="h-5 w-5" />
            </div>
            <div className="font-semibold">{item}</div>
            <p className="mt-2 text-sm text-muted-foreground">
              Production-ready architecture with privacy-first principles and
              fast responses.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Endpoints() {
  const endpoints = [
    {
      method: "POST",
      path: "/api/v1/profile",
      desc: "Create or update user profile",
    },
    {
      method: "POST",
      path: "/api/v1/analyze",
      desc: "Submit diet + symptoms + labs and return JSON report",
    },
    {
      method: "GET",
      path: "/api/v1/report/{user_id}",
      desc: "Retrieve last report",
    },
  ];
  return (
    <section>
      <h2 className="text-2xl font-bold">API Endpoints</h2>
      <div className="mt-4 rounded-2xl border border-border bg-card/60 p-4 shadow-sm">
        <ul className="divide-y divide-border">
          {endpoints.map((e) => (
            <li
              key={e.path}
              className="flex flex-col sm:flex-row sm:items-center justify-between py-3 gap-2"
            >
              <code className="text-sm">
                <span className="rounded bg-emerald-100 px-2 py-1 text-emerald-900 mr-2">
                  {e.method}
                </span>{" "}
                {e.path}
              </code>
              <span className="text-sm text-muted-foreground">{e.desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="rounded-3xl border border-border bg-gradient-to-r from-emerald-600 to-emerald-500 p-8 text-primary-foreground">
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-2xl font-extrabold">Start your analysis</h3>
          <p className="text-white/80">
            Use sample inputs or your own. Results in seconds.
          </p>
        </div>
        <Link
          to="/analyze"
          className="inline-flex items-center rounded-xl bg-white px-5 py-3 text-emerald-900 font-semibold shadow hover:brightness-95"
        >
          Launch Analyzer
        </Link>
      </div>
    </section>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M20 6L9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M4 13c0 4 3 7 7 7s9-4 9-11c0-3-2-6-5-6-7 0-11 6-11 10z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 20C11 13 14 7 19 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
