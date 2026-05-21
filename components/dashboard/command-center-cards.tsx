import { ArrowDownRight, ArrowUpRight, Gauge, ShieldAlert, Sparkles, Target } from "lucide-react"
import { Card } from "@/components/ui/card"

const cards = [
  {
    label: "Overall Score",
    value: "87.4",
    suffix: "/100",
    delta: "+4.2",
    direction: "up" as const,
    icon: Gauge,
    accent: "text-brand-teal",
    helper: "Weighted across 108 controls",
  },
  {
    label: "Open Deficiencies",
    value: "12",
    delta: "-5",
    direction: "down" as const,
    icon: ShieldAlert,
    accent: "text-brand-pink",
    helper: "3 critical, 4 high, 5 medium",
  },
  {
    label: "AI Policies Generated",
    value: "34",
    delta: "+8",
    direction: "up" as const,
    icon: Sparkles,
    accent: "text-brand-lavender",
    helper: "21 cloud · 13 air-gapped",
  },
  {
    label: "Maturity Tier",
    value: "Tier 4",
    delta: "Adaptive",
    direction: "up" as const,
    icon: Target,
    accent: "text-brand-teal",
    helper: "Up from Tier 3 last quarter",
  },
]

export function CommandCenterCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => {
        const Icon = c.icon
        const Arrow = c.direction === "up" ? ArrowUpRight : ArrowDownRight
        return (
          <Card key={c.label} className="relative overflow-hidden border-border/80 bg-card p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</p>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-3xl font-semibold tracking-tight">{c.value}</span>
                  {c.suffix && (
                    <span className="text-sm text-muted-foreground">{c.suffix}</span>
                  )}
                </div>
              </div>
              <div className={`rounded-md border border-border/60 bg-background/60 p-2 ${c.accent}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{c.helper}</span>
              <span
                className={`inline-flex items-center gap-0.5 ${
                  c.direction === "up" ? "text-brand-teal" : "text-brand-pink"
                }`}
              >
                <Arrow className="h-3 w-3" />
                {c.delta}
              </span>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
