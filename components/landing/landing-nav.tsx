import Link from "next/link"
import { Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LandingNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/60 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-teal/10 ring-1 ring-brand-teal/30">
            <Shield className="h-4 w-4 text-brand-teal" />
          </div>
          <span className="text-sm font-semibold tracking-tight">NISTGuard</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#engines" className="hover:text-foreground transition-colors">
            AI Engines
          </a>
          <a href="#vault" className="hover:text-foreground transition-colors">
            Policy Vault
          </a>
          <a href="#docs" className="hover:text-foreground transition-colors">
            Docs
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-brand-teal text-black hover:bg-brand-teal/90"
          >
            <Link href="/dashboard">Launch console</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
