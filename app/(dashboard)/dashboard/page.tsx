import { CommandCenterCards } from "@/components/dashboard/command-center-cards"
import { CoverageRadar } from "@/components/dashboard/coverage-radar"
import { DriftChart } from "@/components/dashboard/drift-chart"
import { ActivityFeed } from "@/components/dashboard/activity-feed"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-brand-teal">Command Center</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">Posture overview</h2>
        <p className="text-sm text-muted-foreground">
          Aggregated metrics across all active scans, deficiencies, and policy drafts.
        </p>
      </div>

      <CommandCenterCards />

      <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DriftChart />
        </div>
        <CoverageRadar />
      </div>

      <ActivityFeed />
    </div>
  )
}
