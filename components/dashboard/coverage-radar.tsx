"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  PolarRadiusAxis,
} from "recharts"
import { radarFunctions } from "@/lib/mock-data"

const config = {
  score: {
    label: "Coverage",
    color: "#00e5ff",
  },
} satisfies ChartConfig

export function CoverageRadar() {
  return (
    <Card className="border-border/80 bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">NIST Core function coverage</CardTitle>
        <p className="text-xs text-muted-foreground">Score per CSF 2.0 function</p>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-square w-full max-h-[280px]">
          <RadarChart data={radarFunctions}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarGrid stroke="hsl(var(--border))" />
            <PolarAngleAxis
              dataKey="function"
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
            />
            <PolarRadiusAxis tick={false} stroke="transparent" domain={[0, 100]} />
            <Radar
              dataKey="score"
              stroke="#00e5ff"
              fill="#00e5ff"
              fillOpacity={0.25}
              strokeWidth={2}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
