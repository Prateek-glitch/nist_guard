import { KanbanBoard } from "@/components/remediation/kanban-board"

export default function RemediationPage() {
  return (
    <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.2em] text-brand-pink">Remediation</p>
        <h2 className="text-2xl font-semibold tracking-tight">Deficiency Kanban</h2>
        <p className="text-sm text-muted-foreground">
          Drag deficiencies through validation. State changes are persisted via Server Actions.
        </p>
      </div>
      <KanbanBoard />
    </div>
  )
}
