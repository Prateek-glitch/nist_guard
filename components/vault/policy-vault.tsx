"use client"

import { useState } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Cloud, Server, Sparkles, Download, Plus, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { policies as seed, type Policy } from "@/lib/mock-data"

type Engine = "gemini" | "llama3-local"

export function PolicyVault() {
  const [policies] = useState<Policy[]>(seed)
  const [activeId, setActiveId] = useState<string>(seed[0]?.id ?? "")
  const [engine, setEngine] = useState<Engine>("gemini")
  const [streaming, setStreaming] = useState(false)
  const [streamed, setStreamed] = useState<string | null>(null)

  const active = streamed
    ? null
    : policies.find((p) => p.id === activeId) ?? policies[0]

  function generate() {
    setStreaming(true)
    setStreamed("")
    const target = `# Generated Remediation Policy\n\n**Engine:** ${
      engine === "gemini" ? "Cloud AI (Gemini)" : "Air-Gapped AI (Local Llama 3)"
    }\n**Control:** PR.AC-01\n\n## Objective\n\nRotate all privileged service-account credentials older than 365 days and enforce a 90-day rotation SLA going forward.\n\n## Scope\n\n- All cloud IAM service accounts\n- All on-premise privileged break-glass identities\n- All CI/CD platform tokens with cluster-admin\n\n## Controls\n\n1. Inventory and tag every privileged credential in the secrets manager.\n2. Enforce rotation through automated workflows; manual rotations require ticketed exceptions.\n3. Alert on any credential exceeding 90 days without rotation.\n\n## Verification\n\nQuarterly attestation by the IAM lead, with evidence stored in the GRC platform.\n`
    let i = 0
    const interval = setInterval(() => {
      i += 8
      setStreamed(target.slice(0, i))
      if (i >= target.length) {
        clearInterval(interval)
        setStreaming(false)
      }
    }, 25)
  }

  return (
    <div className="grid h-[calc(100vh-var(--header-height))] grid-cols-1 lg:grid-cols-[280px_1fr]">
      <aside className="flex flex-col border-b border-border/60 bg-card/40 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between border-b border-border/60 p-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Library</p>
            <h2 className="text-sm font-medium">Policies</h2>
          </div>
          <Button size="icon" variant="ghost" className="h-8 w-8">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <ul className="flex-1 divide-y divide-border/60 overflow-auto">
          {policies.map((p) => {
            const isActive = p.id === activeId && !streamed
            return (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(p.id)
                    setStreamed(null)
                  }}
                  className={`block w-full px-4 py-3 text-left transition-colors hover:bg-accent/50 ${
                    isActive ? "bg-accent/60" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="font-mono text-[10px] text-muted-foreground">{p.control}</span>
                    <span
                      className={`ml-auto rounded-full px-1.5 py-0.5 text-[9px] uppercase tracking-wider ${
                        p.engine === "gemini"
                          ? "bg-brand-teal/10 text-brand-teal"
                          : "bg-brand-lavender/10 text-brand-lavender"
                      }`}
                    >
                      {p.engine === "gemini" ? "cloud" : "air-gap"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium leading-tight">{p.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{p.preview}</p>
                </button>
              </li>
            )
          })}
        </ul>
      </aside>

      <section className="flex min-h-0 flex-col">
        <div className="flex flex-col gap-3 border-b border-border/60 bg-background/60 px-6 py-3 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/60 p-1">
              <button
                onClick={() => setEngine("gemini")}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition-colors ${
                  engine === "gemini"
                    ? "bg-brand-teal/15 text-brand-teal"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Cloud className="h-3.5 w-3.5" />
                Cloud AI
              </button>
              <button
                onClick={() => setEngine("llama3-local")}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition-colors ${
                  engine === "llama3-local"
                    ? "bg-brand-lavender/15 text-brand-lavender"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Server className="h-3.5 w-3.5" />
                Air-Gapped
              </button>
            </div>

            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-2">
              <Switch id="egress" defaultChecked={engine === "gemini"} disabled />
              <Label htmlFor="egress" className="text-xs text-muted-foreground">
                Egress allowed
              </Label>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={generate}
              disabled={streaming}
              className="bg-brand-teal text-black hover:bg-brand-teal/90"
              size="sm"
            >
              <Sparkles className="mr-1 h-3.5 w-3.5" />
              {streaming ? "Streaming..." : "Generate policy"}
            </Button>
            <Button variant="outline" size="sm" className="bg-card/40">
              <Download className="mr-1 h-3.5 w-3.5" />
              Export .md
            </Button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-auto">
          <article className="mx-auto max-w-3xl px-6 py-10">
            {streamed !== null ? (
              <MarkdownView content={streamed} streaming={streaming} />
            ) : (
              active && <MarkdownView content={active.content} />
            )}
          </article>
        </div>
      </section>
    </div>
  )
}

function MarkdownView({ content, streaming }: { content: string; streaming?: boolean }) {
  return (
    <div className="prose prose-invert max-w-none prose-headings:tracking-tight prose-h1:text-3xl prose-h1:font-semibold prose-h2:mt-8 prose-h2:text-lg prose-h2:font-medium prose-h2:text-foreground prose-p:leading-relaxed prose-p:text-muted-foreground prose-strong:text-foreground prose-li:text-muted-foreground prose-table:text-sm prose-th:text-foreground prose-th:font-medium prose-td:text-muted-foreground prose-hr:border-border">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      {streaming && (
        <span className="ml-1 inline-block h-4 w-1.5 animate-pulse bg-brand-teal align-middle" />
      )}
    </div>
  )
}
