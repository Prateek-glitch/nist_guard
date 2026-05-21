"use client"

import { usePathname } from "next/navigation"
import { Search, Bell } from "lucide-react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"

const titles: Record<string, string> = {
  "/dashboard": "Command Center",
  "/scans": "Network Scans",
  "/remediation": "Remediation Kanban",
  "/vault": "Policy Vault",
}

export function DashboardHeader() {
  const pathname = usePathname()
  const title = titles[pathname] ?? "NISTGuard"

  return (
    <header className="sticky top-0 z-30 flex h-(--header-height) shrink-0 items-center gap-2 border-b border-border/60 bg-background/70 backdrop-blur-md transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-2 px-4 lg:gap-3 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-1 data-[orientation=vertical]:h-4" />
        <h1 className="text-sm font-medium tracking-tight">{title}</h1>
        <span className="ml-3 hidden rounded-full border border-border/60 bg-card/60 px-2 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground sm:inline">
          NIST CSF 2.0
        </span>

        <div className="ml-auto flex items-center gap-1.5">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Search className="h-4 w-4" />
            <span className="sr-only">Search</span>
          </Button>
          <Button variant="ghost" size="icon" className="relative h-8 w-8">
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-brand-pink" />
            <span className="sr-only">Notifications</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
