import { ScansTable } from "@/components/scans/scans-table"
import { UploadZone } from "@/components/scans/upload-zone"

export default function ScansPage() {
  return (
    <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.2em] text-brand-teal">Telemetry ingest</p>
        <h2 className="text-2xl font-semibold tracking-tight">Network Scans Ledger</h2>
        <p className="text-sm text-muted-foreground">
          Drop a CSV from your scanner of choice. NISTGuard maps fields to control IDs deterministically — no
          model in the scoring path.
        </p>
      </div>

      <UploadZone />
      <ScansTable />
    </div>
  )
}
