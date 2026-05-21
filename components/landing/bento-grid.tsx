import { Cloud, Server, FileLock2, GitBranch, Activity, Layers } from "lucide-react"

export function BentoGrid() {
  return (
    <section id="engines" className="relative border-b border-border/60 py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-brand-lavender">Built for regulated infra</p>
          <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            A control plane for your compliance posture.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Six surfaces, one auditable workflow. Designed for security engineers who refuse to choose
            between speed and rigor.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:grid-rows-3">
          <div className="group relative col-span-1 row-span-2 overflow-hidden rounded-xl border border-border/80 bg-card p-6 md:col-span-2">
            <div className="absolute inset-0 bg-radial-teal opacity-60" aria-hidden />
            <div className="relative">
              <div className="flex items-center gap-2 text-brand-teal">
                <Cloud className="h-4 w-4" />
                <span className="text-xs font-medium uppercase tracking-widest">Cloud engine</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">Stream policy drafts in seconds.</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Gemini routes deficiency context through a markdown streaming pipeline. Edits are saved as you type.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <Stat label="Median draft latency" value="2.4s" tone="teal" />
                <Stat label="Tokens per policy" value="~3.1k" tone="lavender" />
              </div>

              <div className="mt-8 rounded-lg border border-border/60 bg-background/60 p-4 font-mono text-xs">
                <p className="text-muted-foreground">{"// streaming"}</p>
                <p className="mt-1">
                  <span className="text-brand-pink">const</span>{" "}
                  <span className="text-brand-teal">policy</span> = await streamPolicy(deficiency)
                </p>
                <p className="text-muted-foreground">{"// 'PR.AC-01 — Stale credentials...'"}</p>
              </div>
            </div>
          </div>

          <div id="vault" className="relative overflow-hidden rounded-xl border border-border/80 bg-card p-6">
            <div className="absolute inset-0 bg-radial-lavender opacity-70" aria-hidden />
            <div className="relative">
              <Server className="h-5 w-5 text-brand-lavender" />
              <h3 className="mt-3 text-lg font-semibold tracking-tight">Air-gapped vault</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Pivot to a local Llama 3 runtime — no egress, no telemetry leaving your perimeter.
              </p>
              <div className="mt-6 space-y-1 text-xs text-muted-foreground">
                <Row k="Runtime" v="Ollama 0.4" />
                <Row k="Model" v="llama3:70b-q4" />
                <Row k="Egress" v="Disabled" tone="pink" />
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-border/80 bg-card p-6">
            <FileLock2 className="h-5 w-5 text-brand-pink" />
            <h3 className="mt-3 text-lg font-semibold tracking-tight">Evidence-grade exports</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              One-click <span className="text-foreground">.md</span> and{" "}
              <span className="text-foreground">.pdf</span> exports with embedded control mappings.
            </p>
          </div>

          <div className="relative col-span-1 overflow-hidden rounded-xl border border-border/80 bg-card p-6 md:col-span-2">
            <div className="absolute inset-0 bg-radial-pink opacity-60" aria-hidden />
            <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <Activity className="h-5 w-5 text-brand-teal" />
                <h3 className="mt-3 text-lg font-semibold tracking-tight">Drift detection</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Continuous scoring against the prior baseline. We surface the controls that regressed,
                  not just the ones that failed.
                </p>
              </div>
              <div className="flex items-end gap-1">
                {[40, 56, 48, 62, 70, 65, 78, 81, 76, 89, 84, 92].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-brand-teal/30"
                    style={{ height: `${h}%`, minHeight: 12 }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-border/80 bg-card p-6">
            <GitBranch className="h-5 w-5 text-brand-lavender" />
            <h3 className="mt-3 text-lg font-semibold tracking-tight">Versioned policies</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Every policy is immutable; revisions are stored as diffs against the ratified baseline.
            </p>
          </div>

          <div className="relative col-span-1 overflow-hidden rounded-xl border border-border/80 bg-card p-6 md:col-span-2">
            <Layers className="h-5 w-5 text-brand-teal" />
            <h3 className="mt-3 text-lg font-semibold tracking-tight">108 controls. One ledger.</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              The full NIST CSF 2.0 catalog, mapped to SOC 2, ISO 27001, and FedRAMP — so a single piece
              of evidence retires deficiencies across multiple frameworks.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ label, value, tone }: { label: string; value: string; tone: "teal" | "lavender" }) {
  return (
    <div className="rounded-lg border border-border/60 bg-background/60 p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p
        className={`mt-1 text-2xl font-semibold ${
          tone === "teal" ? "text-brand-teal" : "text-brand-lavender"
        }`}
      >
        {value}
      </p>
    </div>
  )
}

function Row({ k, v, tone }: { k: string; v: string; tone?: "pink" }) {
  return (
    <div className="flex items-center justify-between border-b border-border/40 py-1.5 last:border-b-0">
      <span>{k}</span>
      <span className={tone === "pink" ? "text-brand-pink" : "text-foreground"}>{v}</span>
    </div>
  )
}
