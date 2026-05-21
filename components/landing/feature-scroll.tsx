"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { FileSpreadsheet, Gauge, Workflow, Sparkles } from "lucide-react"

const features = [
  {
    icon: FileSpreadsheet,
    title: "Deterministic CSV ingest",
    body: "Drop raw telemetry exports. Our parser maps fields to NIST CSF 2.0 control IDs with auditable, replayable logic — no model hallucinations in the scoring path.",
    accent: "text-brand-teal",
  },
  {
    icon: Gauge,
    title: "Maturity tier engine",
    body: "Every scan is graded across the six core functions and assigned a tier from Partial to Adaptive, with a per-control evidence trail.",
    accent: "text-brand-lavender",
  },
  {
    icon: Workflow,
    title: "Remediation Kanban",
    body: "Failures flow into a drag-and-drop board: Unresolved, Active Validation, Attained Compliance. Mutations are tracked Server Actions.",
    accent: "text-brand-pink",
  },
  {
    icon: Sparkles,
    title: "Dual-engine policy vault",
    body: "Stream policy markdown from cloud Gemini for speed, or pivot to a local Llama 3 for fully air-gapped environments. Same context, your choice of substrate.",
    accent: "text-brand-teal",
  },
]

export function FeatureScroll() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })

  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(features.length - 1) * 100}%`])

  return (
    <section id="features" ref={ref} className="relative h-[400vh]">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between px-4 pb-6 pt-20 lg:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-brand-teal">The pipeline</p>
            <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              From raw telemetry to ratified policy.
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm text-muted-foreground md:block">
            Scroll to walk the four stages of the NISTGuard pipeline.
          </p>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <motion.div style={{ x }} className="flex h-full">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <div
                  key={f.title}
                  className="flex h-full w-screen shrink-0 items-center justify-center px-4 lg:px-8"
                >
                  <div className="grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                        <span className={f.accent}>0{i + 1}</span>
                        <span className="h-px w-8 bg-border" />
                        Stage
                      </div>
                      <h3 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
                        {f.title}
                      </h3>
                      <p className="mt-5 max-w-lg text-pretty leading-relaxed text-muted-foreground">
                        {f.body}
                      </p>
                    </div>

                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border/80 bg-card/60 p-6">
                      <div className="absolute inset-0 bg-radial-teal opacity-50" aria-hidden />
                      <div className="relative flex h-full flex-col justify-between">
                        <Icon className={`h-10 w-10 ${f.accent}`} />
                        <div className="space-y-2">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <div
                              key={idx}
                              className="h-2 rounded-full bg-border/80"
                              style={{ width: `${40 + ((i * 7 + idx * 11) % 55)}%` }}
                            />
                          ))}
                        </div>
                        <div className="flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                          <span>NIST CSF 2.0</span>
                          <span className={f.accent}>● live</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>

        <div className="mx-auto flex w-full max-w-7xl justify-center gap-2 px-4 pb-10">
          {features.map((_, i) => (
            <span key={i} className="h-1 w-10 rounded-full bg-border" />
          ))}
        </div>
      </div>
    </section>
  )
}
