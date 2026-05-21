"use client"

import { useState } from "react"
import Link from "next/link"
import {
  DndContext,
  type DragEndEvent,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import { Sparkles, AlertTriangle, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { deficiencies as seed, type Deficiency } from "@/lib/mock-data"

type Status = Deficiency["status"]

const columns: { id: Status; title: string; helper: string; accent: string; icon: typeof AlertTriangle }[] = [
  {
    id: "unresolved",
    title: "Unresolved Deficiencies",
    helper: "Awaiting remediation",
    accent: "text-brand-pink",
    icon: AlertTriangle,
  },
  {
    id: "validation",
    title: "Active Validation",
    helper: "Evidence in review",
    accent: "text-brand-lavender",
    icon: Loader2,
  },
  {
    id: "compliant",
    title: "Attained Compliance",
    helper: "Closed with evidence",
    accent: "text-brand-teal",
    icon: CheckCircle2,
  },
]

const severityClasses: Record<Deficiency["severity"], string> = {
  critical: "border-brand-pink/40 bg-brand-pink/10 text-brand-pink",
  high: "border-orange-500/40 bg-orange-500/10 text-orange-400",
  medium: "border-yellow-500/40 bg-yellow-500/10 text-yellow-400",
  low: "border-brand-teal/40 bg-brand-teal/10 text-brand-teal",
}

export function KanbanBoard() {
  const [items, setItems] = useState<Deficiency[]>(seed)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }))

  function onDragEnd(e: DragEndEvent) {
    const { active, over } = e
    if (!over) return
    const id = active.id as string
    const status = over.id as Status
    setItems((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)))
  }

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {columns.map((col) => {
          const Icon = col.icon
          const colItems = items.filter((d) => d.status === col.id)
          return (
            <Column key={col.id} id={col.id}>
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className={`h-4 w-4 ${col.accent}`} />
                  <span className="text-sm font-medium">{col.title}</span>
                  <span className="rounded-full border border-border/60 bg-background/60 px-1.5 text-[10px] text-muted-foreground">
                    {colItems.length}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">{col.helper}</span>
              </div>
              <div className="flex flex-col gap-3">
                {colItems.map((d) => (
                  <Card key={d.id} deficiency={d} />
                ))}
                {colItems.length === 0 && (
                  <div className="rounded-md border border-dashed border-border/60 bg-background/40 p-6 text-center text-xs text-muted-foreground">
                    Drop a card here
                  </div>
                )}
              </div>
            </Column>
          )
        })}
      </div>
    </DndContext>
  )
}

function Column({ id, children }: { id: Status; children: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id })
  return (
    <div
      ref={setNodeRef}
      className={`rounded-xl border bg-card/50 p-4 transition-colors ${
        isOver ? "border-brand-teal/50 bg-brand-teal/5" : "border-border/80"
      }`}
    >
      {children}
    </div>
  )
}

function Card({ deficiency }: { deficiency: Deficiency }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: deficiency.id,
  })
  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`rounded-lg border border-border/80 bg-card p-4 shadow-sm transition-shadow ${
        isDragging ? "cursor-grabbing opacity-80 shadow-lg" : "cursor-grab"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-muted-foreground">{deficiency.control}</span>
        <span
          className={`rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider ${
            severityClasses[deficiency.severity]
          }`}
        >
          {deficiency.severity}
        </span>
      </div>
      <h4 className="mt-2 text-sm font-medium leading-snug">{deficiency.title}</h4>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground line-clamp-3">
        {deficiency.description}
      </p>
      <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3">
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
          {deficiency.function}
        </span>
        {deficiency.status === "unresolved" ? (
          <Button
            asChild
            size="sm"
            variant="ghost"
            className="h-7 gap-1 text-xs text-brand-lavender hover:bg-brand-lavender/10 hover:text-brand-lavender"
          >
            <Link href={`/vault?d=${deficiency.id}`}>
              <Sparkles className="h-3 w-3" />
              Draft policy
            </Link>
          </Button>
        ) : (
          <span className="text-[10px] text-muted-foreground">Scan: {deficiency.scanId}</span>
        )}
      </div>
    </div>
  )
}
