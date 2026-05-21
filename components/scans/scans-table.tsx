import { MoreHorizontal, FileSpreadsheet } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { scans, maturityLabel } from "@/lib/mock-data"

function tierClasses(tier: 1 | 2 | 3 | 4) {
  switch (tier) {
    case 4:
      return "border-brand-teal/40 bg-brand-teal/10 text-brand-teal"
    case 3:
      return "border-brand-lavender/40 bg-brand-lavender/10 text-brand-lavender"
    case 2:
      return "border-yellow-500/40 bg-yellow-500/10 text-yellow-400"
    case 1:
      return "border-brand-pink/40 bg-brand-pink/10 text-brand-pink"
  }
}

function fmt(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function ScansTable() {
  return (
    <Card className="border-border/80 bg-card">
      <div className="flex items-center justify-between border-b border-border/60 p-4">
        <div>
          <h3 className="text-sm font-medium">Historical scans</h3>
          <p className="text-xs text-muted-foreground">{scans.length} scans · 108 controls evaluated</p>
        </div>
        <Button variant="outline" size="sm" className="bg-card/60">
          Export ledger
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="border-border/60 hover:bg-transparent">
            <TableHead>Scan file</TableHead>
            <TableHead>Score</TableHead>
            <TableHead>Maturity</TableHead>
            <TableHead>Deficiencies</TableHead>
            <TableHead>Controls</TableHead>
            <TableHead>Ingested</TableHead>
            <TableHead className="w-12" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {scans.map((s) => (
            <TableRow key={s.id} className="border-border/60">
              <TableCell>
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
                  <span className="font-mono text-xs">{s.filename}</span>
                </div>
              </TableCell>
              <TableCell>
                <span
                  className={`font-medium ${
                    s.totalScore >= 80
                      ? "text-brand-teal"
                      : s.totalScore >= 60
                        ? "text-brand-lavender"
                        : "text-brand-pink"
                  }`}
                >
                  {s.totalScore.toFixed(1)}
                </span>
              </TableCell>
              <TableCell>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${tierClasses(
                    s.maturityTier,
                  )}`}
                >
                  Tier {s.maturityTier} · {maturityLabel(s.maturityTier)}
                </span>
              </TableCell>
              <TableCell>
                <span className={s.deficiencies > 10 ? "text-brand-pink" : "text-foreground"}>
                  {s.deficiencies}
                </span>
              </TableCell>
              <TableCell className="text-muted-foreground">{s.controls}</TableCell>
              <TableCell className="text-muted-foreground">{fmt(s.createdAt)}</TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
