import { LandingNav } from "@/components/landing/landing-nav"
import { Hero } from "@/components/landing/hero"
import { FeatureScroll } from "@/components/landing/feature-scroll"
import { BentoGrid } from "@/components/landing/bento-grid"
import { LandingFooter } from "@/components/landing/landing-footer"

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <LandingNav />
      <Hero />
      <FeatureScroll />
      <BentoGrid />
      <LandingFooter />
    </main>
  )
}
