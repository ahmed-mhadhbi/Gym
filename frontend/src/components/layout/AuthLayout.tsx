import React from "react";

interface AuthLayoutProps {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

const features = [
  ["LIVE", "Crowd intelligence", "Know the floor pressure before it becomes a problem."],
  ["ONE", "Focused workspace", "Members, coaches, and owners each see what matters."],
  ["24/7", "Always in motion", "Plans, progress, and operations stay connected."]
];

export const AuthLayout: React.FC<AuthLayoutProps> = ({ eyebrow, title, description, children }) => (
  <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-6 sm:px-6 lg:py-10">
    <div aria-hidden="true" className="absolute -left-28 top-16 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
    <div aria-hidden="true" className="absolute -right-24 bottom-8 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
    <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-border/80 bg-card/90 shadow-[0_35px_100px_-48px_rgba(15,23,42,0.65)] backdrop-blur-xl lg:grid-cols-[1.08fr_0.92fr]">
      <section className="relative hidden min-h-[680px] overflow-hidden bg-[#11150e] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden="true" className="absolute -right-24 -top-16 h-72 w-72 rounded-full border-[52px] border-primary/10" />
        <div aria-hidden="true" className="absolute -bottom-24 left-16 h-64 w-64 rotate-12 rounded-[4rem] bg-violet-500/10" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-xl font-extrabold text-primaryForeground">G</span>
          <div>
            <p className="text-xl font-extrabold tracking-[-0.04em]">GymPro</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Performance OS</p>
          </div>
        </div>

        <div className="relative max-w-lg py-12">
          <span className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Built for momentum
          </span>
          <h1 className="mt-5 text-5xl font-extrabold leading-[1.04] tracking-[-0.055em]">
            A gym that runs as strong as its members.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-white/55">
            Turn live attendance, coaching, and membership signals into better daily decisions.
          </p>
        </div>

        <div className="relative grid gap-2">
          {features.map(([value, label, detail]) => (
            <div key={label} className="grid grid-cols-[3.5rem_1fr] gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-3.5">
              <span className="flex h-11 items-center justify-center rounded-xl bg-primary/10 text-xs font-extrabold text-primary">{value}</span>
              <div>
                <p className="text-sm font-bold">{label}</p>
                <p className="mt-0.5 text-xs leading-5 text-white/40">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex items-center p-6 sm:p-9 lg:p-10">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary font-extrabold text-primaryForeground">G</span>
            <div>
              <p className="text-lg font-extrabold tracking-[-0.04em]">GymPro</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-mutedForeground">Performance OS</p>
            </div>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-secondary">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-3 text-sm leading-6 text-mutedForeground">{description}</p>
          <div className="mt-8">{children}</div>
        </div>
      </section>
    </div>
  </main>
);
