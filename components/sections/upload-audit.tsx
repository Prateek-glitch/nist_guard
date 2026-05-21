"use client"

import { useRef, useState } from "react"
import Papa from "papaparse"
import {
  UploadCloud,
  FileSpreadsheet,
  PlayCircle,
  Loader2,
  ChevronDown,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useToast } from "@/hooks/use-toast"
import { useAppContext } from "@/context/app-context"
import { MOCK_GAPS, MOCK_MATURITY_SCORE } from "@/lib/mock-data"
import {
  validateHeaders,
  normalizeStatus,
  formatFileSize,
  MAX_FILE_SIZE_BYTES,
} from "@/lib/csv-validator"
import { cn } from "@/lib/utils"

const STAGES = [
  { key: "parse", label: "Parse" },
  { key: "map", label: "Map Controls" },
  { key: "score", label: "Score Engine" },
] as const

export function UploadAudit() {
  const { setMaturityScore, setGaps, setAuditData, setActiveSection } = useAppContext()
  const { toast } = useToast()
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [stageLabel, setStageLabel] = useState("")
  const [stagesDone, setStagesDone] = useState(0)
  const [helperOpen, setHelperOpen] = useState(false)

  const handleFile = (f: File) => {
    if (!f.name.toLowerCase().endsWith(".csv")) {
      toast({
        variant: "destructive",
        title: "Invalid file type",
        description: "Please upload a .csv file.",
      })
      return
    }
    if (f.size > MAX_FILE_SIZE_BYTES) {
      toast({
        variant: "destructive",
        title: "File too large",
        description: `File too large. Maximum size is 10MB. Your file is ${(f.size / 1024 / 1024).toFixed(1)}MB.`,
      })
      return
    }
    setFile(f)
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const f = e.dataTransfer.files?.[0]
    if (f) handleFile(f)
  }

  const startAssessment = () => {
    if (!file) return
    setIsProcessing(true)

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const fields = result.meta.fields ?? []
        const validation = validateHeaders(fields)
        if (!validation.ok) {
          toast({
            variant: "destructive",
            title: "CSV format error",
            description: validation.errorMessage,
          })
          setIsProcessing(false)
          return
        }

        const map = validation.columnMap
        const rawRows = result.data as Record<string, string>[]
        const normalizedRows = rawRows.map((r) => ({
          controlId: map.controlId ? r[map.controlId] : "",
          nistFunction: map.nistFunction ? r[map.nistFunction] : "",
          category: map.category ? r[map.category] : "",
          status: normalizeStatus(map.status ? r[map.status] : ""),
          comments: map.comments ? r[map.comments] : "",
        }))

        runStages(normalizedRows as unknown as Record<string, string>[])
      },
      error: () => {
        toast({ variant: "destructive", title: "Parse error", description: "Could not parse CSV." })
        setIsProcessing(false)
      },
    })
  }

  const runStages = (rows: Record<string, string>[]) => {
    setProgress(5)
    setStageLabel("Parsing CSV rows...")
    setStagesDone(0)

    const timeline: { at: number; pct: number; label?: string; stage?: number }[] = [
      { at: 600, pct: 33, label: "Mapping to NIST functions...", stage: 1 },
      { at: 1400, pct: 66, label: "Running scoring engine...", stage: 2 },
      { at: 2100, pct: 90, label: "Finalizing maturity tier..." },
      { at: 2600, pct: 100, stage: 3 },
    ]

    timeline.forEach(({ at, pct, label, stage }) => {
      setTimeout(() => {
        setProgress(pct)
        if (label) setStageLabel(label)
        if (stage) setStagesDone(stage)
      }, at)
    })

    setTimeout(() => {
      setMaturityScore(MOCK_MATURITY_SCORE)
      setGaps(MOCK_GAPS)
      setAuditData(rows)
      toast({
        title: "✓ Assessment complete!",
        description: "Maturity Tier 2 calculated successfully.",
      })
      setIsProcessing(false)
      setProgress(0)
      setStagesDone(0)
      setStageLabel("")
      setActiveSection("dashboard")
    }, 2800)
  }

  return (
    <div className="animate-in fade-in duration-200 mx-auto max-w-3xl py-2">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-zinc-100">Upload Audit Data</h2>
        <p className="mt-1 text-sm text-zinc-400">
          Upload your NIST CSF 2.0 compliance audit CSV to begin the maturity assessment process.
        </p>
      </div>

      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={cn(
          "group flex min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-zinc-900 p-8 text-center transition-all duration-200",
          isDragging
            ? "border-emerald-400 bg-emerald-950/20"
            : file
              ? "border-emerald-500 bg-emerald-950/20"
              : "border-zinc-700 hover:border-zinc-600",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) handleFile(f)
          }}
          aria-label="Upload CSV file"
        />

        {!file ? (
          <>
            <UploadCloud className="h-[52px] w-[52px] text-zinc-500 transition-colors group-hover:text-emerald-400" strokeWidth={1.5} />
            <h3 className="mt-4 text-lg text-zinc-300">Drop your CSV file here</h3>
            <p className="mt-1 text-sm text-zinc-500">or click to browse files</p>
            <div className="mt-4 flex gap-2">
              <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">.csv files only</span>
              <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">Max 10MB</span>
            </div>
          </>
        ) : (
          <>
            <FileSpreadsheet className="h-10 w-10 text-emerald-400" />
            <p className="mt-3 font-mono text-sm text-zinc-100">{file.name}</p>
            <p className="text-xs text-zinc-500">{formatFileSize(file.size)}</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-3 text-zinc-400 hover:bg-zinc-800 hover:text-rose-400"
              onClick={(e) => {
                e.stopPropagation()
                setFile(null)
                if (inputRef.current) inputRef.current.value = ""
              }}
            >
              <X className="mr-1 h-3 w-3" />
              Remove
            </Button>
          </>
        )}
      </div>

      <Collapsible open={helperOpen} onOpenChange={setHelperOpen} className="mt-4">
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100"
          >
            Expected CSV Format
            <ChevronDown
              className={cn("ml-1 h-4 w-4 text-zinc-400 transition-transform", helperOpen && "rotate-180")}
            />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="mt-3 rounded-lg bg-zinc-950 border border-zinc-800 p-4">
            <p className="mb-2 text-xs text-zinc-400">Your CSV can use any of these column name styles:</p>
            <p className="mb-1 text-xs font-semibold text-zinc-300">FORMAT A (Standard Export)</p>
            <pre className="overflow-x-auto font-mono text-xs text-zinc-300">
{`ControlID,Function,Category,Status,Comments
ID.AM-01,Identify,Asset Management,Not Started,No hardware inventory exists.
PR.AC-01,Protect,Access Control,Partial,MFA only for admins.
GV.OC-01,Govern,Organizational Context,Not Started,Risk not tracked.`}
            </pre>
            <p className="mb-1 mt-3 text-xs font-semibold text-zinc-300">FORMAT B (Underscore Style)</p>
            <pre className="overflow-x-auto font-mono text-xs text-zinc-300">
{`Control_ID,NIST_Function,Control_Name,Status,Implementation_Notes
PR.AC-1,Protect,Identity Management,Partial,MFA deployed for admins only.`}
            </pre>
            <p className="mb-1 mt-3 text-xs font-semibold text-zinc-300">FORMAT C (Minimal — 3 columns only)</p>
            <pre className="overflow-x-auto font-mono text-xs text-zinc-300">
{`ControlID,Function,Status
DE.CM-01,Detect,Not Implemented`}
            </pre>
            <div className="mt-3 space-y-1 text-xs text-amber-400">
              <p>{"\u2713 Required columns: Control ID + NIST Function + Status"}</p>
              <p>{"\u2713 Optional columns: Category/Name + Comments/Notes"}</p>
              <p>{"\u2713 Status values accepted: Implemented, Partial, Not Started, In Progress, Yes, No, Complete, Gap \u2014 and more"}</p>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <div className="mt-6 flex gap-3">
        <Button
          disabled={!file || isProcessing}
          onClick={startAssessment}
          className="bg-emerald-500 font-semibold text-zinc-950 hover:bg-emerald-400 disabled:opacity-50"
        >
          {isProcessing ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <PlayCircle className="mr-2 h-4 w-4" />
          )}
          Begin Assessment
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setFile(null)
            if (inputRef.current) inputRef.current.value = ""
          }}
          className="text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
        >
          Reset
        </Button>
      </div>

      {isProcessing && (
        <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900 p-6 animate-in fade-in duration-200">
          <p className="mb-3 text-sm text-zinc-300">{stageLabel}</p>
          <Progress value={progress} className="h-3 bg-zinc-800" indicatorColor="#34d399" />
          <div className="mt-4 flex items-center justify-between gap-2">
            {STAGES.map((s, i) => {
              const done = stagesDone > i
              return (
                <div key={s.key} className="flex flex-1 items-center gap-2">
                  <span
                    className={cn(
                      "h-3 w-3 shrink-0 rounded-full transition-colors",
                      done ? "bg-emerald-400" : "bg-zinc-700",
                    )}
                  />
                  <span className={cn("text-xs", done ? "text-emerald-400" : "text-zinc-500")}>
                    {s.label}
                  </span>
                  {i < STAGES.length - 1 && <span className="ml-2 hidden h-px flex-1 bg-zinc-800 sm:block" />}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
