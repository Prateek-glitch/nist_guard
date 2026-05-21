import Link from "next/link"
import { Shield, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen overflow-hidden lg:grid-cols-2">
      <div className="absolute inset-0 bg-grid opacity-40 lg:hidden" aria-hidden />

      <section className="relative flex items-center justify-center px-6 py-12 lg:px-12">
        <div className="w-full max-w-sm">
          <Link href="/" className="mb-10 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-teal/10 ring-1 ring-brand-teal/30">
              <Shield className="h-4 w-4 text-brand-teal" />
            </div>
            <span className="text-sm font-semibold tracking-tight">NISTGuard</span>
          </Link>

          <h1 className="text-2xl font-semibold tracking-tight">Sign in to your console</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Welcome back. Enter your credentials or continue with SSO.
          </p>

          <div className="mt-8 grid gap-2">
            <Button variant="outline" className="bg-card/40">
              <Github className="mr-2 h-4 w-4" />
              Continue with GitHub
            </Button>
            <Button variant="outline" className="bg-card/40">
              <GoogleIcon className="mr-2 h-4 w-4" />
              Continue with Google
            </Button>
          </div>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <Separator className="flex-1" />
            <span>OR</span>
            <Separator className="flex-1" />
          </div>

          <form className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="email" className="text-xs">
                Work email
              </Label>
              <Input id="email" type="email" placeholder="you@company.com" autoComplete="email" />
            </div>
            <div className="grid gap-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-xs">
                  Password
                </Label>
                <a href="#" className="text-xs text-muted-foreground hover:text-foreground">
                  Forgot?
                </a>
              </div>
              <Input id="password" type="password" autoComplete="current-password" />
            </div>
            <Button asChild className="bg-brand-teal text-black hover:bg-brand-teal/90">
              <Link href="/dashboard">Sign in</Link>
            </Button>
          </form>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            Don&apos;t have an account?{" "}
            <a href="#" className="text-foreground hover:underline">
              Request access
            </a>
          </p>
        </div>
      </section>

      <aside className="relative hidden overflow-hidden border-l border-border/60 bg-card lg:flex">
        <div className="absolute inset-0 bg-grid opacity-40" aria-hidden />
        <div className="absolute inset-0 bg-radial-teal opacity-80" aria-hidden />
        <div className="absolute inset-0 bg-radial-lavender opacity-60" aria-hidden />
        <div className="relative z-10 flex w-full flex-col justify-between p-12">
          <div className="text-xs uppercase tracking-[0.2em] text-brand-teal">
            NIST CSF 2.0 — Console
          </div>
          <div>
            <p className="text-balance text-2xl font-medium leading-snug">
              &ldquo;NISTGuard collapsed our quarterly evidence cycle from three weeks to a single
              afternoon — and our auditors trusted every artifact.&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-brand-lavender/30 ring-1 ring-brand-lavender/50" />
              <div>
                <p className="text-sm font-medium">Priya Anand</p>
                <p className="text-xs text-muted-foreground">VP Security, Northwind Federal</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </main>
  )
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M21.35 11.1H12v3.2h5.35c-.23 1.4-1.62 4.1-5.35 4.1-3.22 0-5.85-2.66-5.85-5.95S8.78 6.5 12 6.5c1.83 0 3.06.78 3.76 1.45l2.57-2.48C16.78 3.97 14.6 3 12 3 6.98 3 3 7 3 12s3.98 9 9 9c5.2 0 8.64-3.66 8.64-8.8 0-.6-.06-1.06-.14-1.5z"
      />
    </svg>
  )
}
