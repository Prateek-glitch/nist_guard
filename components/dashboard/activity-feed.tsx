import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, FileText, ShieldAlert, Upload } from "lucide-react"

const items = [
  {
    icon: Upload,
    accent: "text-brand-teal",
    title: "Scan ingested",
    body: "prod-cluster-east-2025-11-12.csv processed. 108 controls evaluated.",
    time: "2m ago",
  },
  {
    icon: ShieldAlert,
    accent: "text-brand-pink",
    title: "Critical deficiency raised",
    body: "PR.AC-01 — 12 stale privileged credentials on the prod cluster.",
    time: "1h ago",
  },
  {
    icon: FileText,
    accent: "text-brand-lavender",
    title: "Policy drafted (cloud)",
    body: "Information Security Governance Policy ratified by steering committee.",
    time: "5h ago",
  },
  {
    icon: CheckCircle2,
    accent: "text-brand-teal",
    title: "Compliance attained",
    body: "DE.AE-02 SIEM correlation rules tuned. Closed by Mira K.",
    time: "Yesterday",
  },
]

export function ActivityFeed() {
  return (
    <Card className="border-border/80 bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Recent activity</CardTitle>
        <p className="text-xs text-muted-foreground">Latest mutations across the workspace</p>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-border/60">
          {items.map((it) => {
            const Icon = it.icon
            return (
              <li key={it.title} className="flex items-start gap-4 py-3 first:pt-0 last:pb-0">
                <div className={`mt-0.5 rounded-md border border-border/60 bg-background/60 p-2 ${it.accent}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{it.title}</p>
                  <p className="text-xs text-muted-foreground">{it.body}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{it.time}</span>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
