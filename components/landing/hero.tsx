"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/60">
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
      <div className="absolute inset-0 bg-radial-teal" aria-hidden />
      <div className="absolute inset-0 bg-radial-pink opacity-70" aria-hidden />
      <div
        className="absolute left-1/2 top-1/2 -z-10 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-teal/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 lg:px-8 lg:pb-32 lg:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-teal" />
            NIST CSF 2.0 — Deterministic Scoring Engine
          </div>

          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Compliance you can{" "}
            <span className="text-brand-teal">prove</span>. Policies you can{" "}
            <span className="text-brand-lavender">trust</span>.
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            NISTGuard parses raw infrastructure telemetry, calculates auditable NIST CSF 2.0 scores,
            and drafts remediation policies with a dual-engine AI vault — cloud and air-gapped.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-brand-teal text-black hover:bg-brand-teal/90"
            >
              <Link href="/dashboard">
                Open command center
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-border bg-card/40">
              <Link href="#features">See how it works</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground">
            <span>SOC 2 mappable</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>FedRAMP-aligned controls</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>Air-gap deployable</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="rounded-xl border border-border/80 bg-card/60 p-2 shadow-2xl shadow-brand-teal/5 backdrop-blur">
            <div className="rounded-lg border border-border/60 bg-[#0c0c0c]">
              <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-pink/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-teal/70" />
                </div>
                <span className="text-xs text-muted-foreground">command-center.nistguard.io</span>
                <span className="text-xs text-muted-foreground">v2.4.1</span>
              </div>
              <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3">
                {[
                  { label: "Overall score", value: "87.4", accent: "text-brand-teal" },
                  { label: "Open deficiencies", value: "12", accent: "text-brand-pink" },
                  { label: "Policies drafted", value: "34", accent: "text-brand-lavender" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-border/60 bg-card/80 p-4"
                  >
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {m.label}
                    </p>
                    <p className={`mt-2 text-2xl font-semibold ${m.accent}`}>{m.value}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-6 gap-1 px-4 pb-4">
                {Array.from({ length: 36 }).map((_, i) => {
                  const intensity = Math.sin(i * 0.6) * 0.5 + 0.5
                  return (
                    <div
                      key={i}
                      className="h-8 rounded"
                      style={{
                        background:
                          intensity > 0.66
                            ? "rgba(0, 229, 255, 0.55)"
                            : intensity > 0.33
                              ? "rgba(180, 160, 255, 0.35)"
                              : "rgba(255, 0, 127, 0.25)",
                      }}
                    />
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
