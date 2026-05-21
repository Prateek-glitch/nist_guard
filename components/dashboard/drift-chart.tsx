"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { driftSeries } from "@/lib/mock-data"

const config = {
  score: { label: "Compliance score", color: "#00e5ff" },
} satisfies ChartConfig

export function DriftChart() {
  return (
    <Card className="border-border/80 bg-card">
      <CardHeader className="flex flex-row items-start justify-between pb-2">
        <div>
          <CardTitle className="text-sm font-medium">Compliance drift</CardTitle>
          <p className="text-xs text-muted-foreground">Trailing 12 weeks · all functions</p>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-semibold text-brand-teal">87.4</span>
          <span className="text-xs text-muted-foreground">+25.4 wk</span>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="h-[260px] w-full">
          <AreaChart data={driftSeries} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="driftFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00e5ff" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#00e5ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
            <XAxis
              dataKey="date"
              stroke="hsl(var(--muted-foreground))"
              tickLine={false}
              axisLine={false}
              fontSize={11}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              tickLine={false}
              axisLine={false}
              fontSize={11}
              domain={[40, 100]}
            />
            <ChartTooltip cursor={{ stroke: "hsl(var(--border))" }} content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="score"
              stroke="#00e5ff"
              strokeWidth={2}
              fill="url(#driftFill)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
