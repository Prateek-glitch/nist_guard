"use client"

import { useState } from "react"
import { UploadCloud, FileSpreadsheet } from "lucide-react"
import { Button } from "@/components/ui/button"

export function UploadZone() {
  const [drag, setDrag] = useState(false)
  const [file, setFile] = useState<string | null>(null)

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setDrag(true)
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDrag(false)
        const f = e.dataTransfer.files?.[0]
        if (f) setFile(f.name)
      }}
      className={`relative overflow-hidden rounded-xl border border-dashed p-8 transition-colors ${
        drag ? "border-brand-teal bg-brand-teal/5" : "border-border bg-card/40"
      }`}
    >
      <div className="absolute inset-0 bg-radial-teal opacity-30" aria-hidden />
      <div className="relative flex flex-col items-center justify-center text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-teal/10 ring-1 ring-brand-teal/30">
          <UploadCloud className="h-5 w-5 text-brand-teal" />
        </div>
        <h3 className="mt-4 text-base font-medium">Drop telemetry CSV to ingest</h3>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          Supports Tenable, Qualys, Wiz, and AWS Inspector exports. We never run models on raw rows — parsing is
          deterministic and replayable.
        </p>

        {file && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-md border border-border/60 bg-background/60 px-3 py-1.5 text-xs">
            <FileSpreadsheet className="h-3.5 w-3.5 text-brand-teal" />
            <span className="font-mono">{file}</span>
            <span className="text-brand-teal">queued</span>
          </div>
        )}

        <div className="mt-6 flex items-center gap-2">
          <Button className="bg-brand-teal text-black hover:bg-brand-teal/90">Browse files</Button>
          <Button variant="outline" className="bg-card/60">
            Trigger deterministic parse
          </Button>
        </div>
      </div>
    </div>
  )
}
