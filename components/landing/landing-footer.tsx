import Link from "next/link"
import { Shield } from "lucide-react"

export function LandingFooter() {
  return (
    <footer id="docs" className="border-t border-border/60 bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-teal/10 ring-1 ring-brand-teal/30">
              <Shield className="h-4 w-4 text-brand-teal" />
            </div>
            <span className="text-sm font-semibold tracking-tight">NISTGuard</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Deterministic GRC automation and an air-gapped AI policy vault for teams that take auditable
            controls seriously.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-foreground">Product</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/dashboard" className="hover:text-foreground">
                Command center
              </Link>
            </li>
            <li>
              <Link href="/scans" className="hover:text-foreground">
                Network scans
              </Link>
            </li>
            <li>
              <Link href="/remediation" className="hover:text-foreground">
                Remediation
              </Link>
            </li>
            <li>
              <Link href="/vault" className="hover:text-foreground">
                Policy vault
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-foreground">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>About</li>
            <li>Security</li>
            <li>Trust center</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 text-xs text-muted-foreground lg:px-8">
          <span>© 2026 NISTGuard, Inc.</span>
          <span>Built for regulated infrastructure.</span>
        </div>
      </div>
    </footer>
  )
}
