// "use client"

// import {
//   Label,
//   PolarGrid,
//   PolarRadiusAxis,
//   RadialBar,
//   RadialBarChart,
// } from "@workspace/ui/lib/rechart"

// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@workspace/ui/components/card"
// import { ChartConfig, ChartContainer } from "@workspace/ui/components/chart"
// import { cn } from "@workspace/ui/lib/utils"

// export const description = "A radial chart with text"

// const chartData = [
//   { browser: "safari", visitors: 80, fill: "var(--color-safari)" },
// ]

// const chartConfig = {
//   visitors: {
//     label: "Visitors",
//   },
//   safari: {
//     label: "Safari",
//     color: "var(--chart-2)",
//   },
// } satisfies ChartConfig

// export function ChartRadialText({ className, dict }: { className?: string, dict: object }) {
//   const langPrefix = dict.pages.overview.systemUpCard

//   return (
//     <Card className={cn("flex flex-col", className)}>
//       <CardHeader className="items-center pb-0">
//         <CardTitle>{langPrefix.title}</CardTitle>
//         <CardDescription>January - June 2024</CardDescription>
//       </CardHeader>
//       <CardContent className="flex-1 pb-0">
//         <ChartContainer
//           config={chartConfig}
//           className="mx-auto aspect-square max-h-[250px]"
//         >
//           <RadialBarChart
//             data={chartData}
//             startAngle={0}
//             endAngle={250}
//             innerRadius={80}
//             outerRadius={110}
//           >
//             <PolarGrid
//               gridType="circle"
//               radialLines={false}
//               stroke="none"
//               className="first:fill-muted last:fill-background"
//               polarRadius={[86, 74]}
//             />
//             <RadialBar dataKey="visitors" background cornerRadius={10} />
//             <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
//               <Label
//                 content={({ viewBox }) => {
//                   if (viewBox && "cx" in viewBox && "cy" in viewBox) {
//                     return (
//                       <text
//                         x={viewBox.cx}
//                         y={viewBox.cy}
//                         textAnchor="middle"
//                         dominantBaseline="middle"
//                       >
//                         <tspan
//                           x={viewBox.cx}
//                           y={viewBox.cy}
//                           className="fill-foreground text-4xl font-bold"
//                         >
//                           {chartData[0]?.visitors.toLocaleString()}%
//                         </tspan>
//                         <tspan
//                           x={viewBox.cx}
//                           y={(viewBox.cy || 0) + 24}
//                           className="fill-muted-foreground"
//                         >
//                           {langPrefix.graphTitle}
//                         </tspan>
//                       </text>
//                     )
//                   }
//                 }}
//               />
//             </PolarRadiusAxis>
//           </RadialBarChart>
//         </ChartContainer>
//       </CardContent>
//       <CardFooter className="flex justify-between gap-2 text-sm">
//         <div className="leading-none">{langPrefix.numberOfUser} : 11,123</div>
//         <div className=" leading-none">{langPrefix.peakUser} : 3,000</div>
//       </CardFooter>
//     </Card>
//   )
// }


"use client"

import {
  Label,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "@workspace/ui/lib/rechart"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { ChartConfig, ChartContainer } from "@workspace/ui/components/chart"
import { cn } from "@workspace/ui/lib/utils"
import { Skeleton } from "@workspace/ui/components/skeleton"
import { useQuery } from "@tanstack/react-query"
import { Dictionary as DictionaryType } from "@/i18n/get-dictionary"

export const description = "A radial chart with text"

type RadialChartData = {
  browser: string
  visitors: number
  fill: string
}

const chartConfig: ChartConfig = {
  visitors: { label: "Visitors" },
  safari: { label: "Safari", color: "var(--chart-2)" },
}

// 🧠 Simulated API fetch
async function fetchRadialChartData(): Promise<RadialChartData[]> {
  await new Promise((res) => setTimeout(res, 1500)) // simulate 1.5s delay
  return [{ browser: "safari", visitors: 80, fill: "var(--color-safari)" }]
}

export function ChartRadialText({
  className,
  dict,
}: {
  className?: string
  dict: DictionaryType
}) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["radial-chart-data"],
    queryFn: fetchRadialChartData,
  })

  const chartData = data ?? []

  const langPrefix = dict.pages.overview.systemUpCard

  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader className="items-center pb-0">
        <CardTitle>{langPrefix.title}</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>

      <CardContent className="flex-1 pb-0">
        {isLoading ? (
          <div className="mx-auto flex h-[250px] w-[250px] items-center justify-center">
            <Skeleton className="h-full w-full rounded-full" />
          </div>
        ) : isError ? (
          <div className="text-center text-destructive">Failed to load chart</div>
        ) : (
          <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
            <RadialBarChart
              data={chartData}
              startAngle={0}
              endAngle={250}
              innerRadius={80}
              outerRadius={110}
            >
              <PolarGrid
                gridType="circle"
                radialLines={false}
                stroke="none"
                className="first:fill-muted last:fill-background"
                polarRadius={[86, 74]}
              />
              <RadialBar dataKey="visitors" background cornerRadius={10} />
              <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-foreground text-4xl font-bold"
                          >
                            {chartData[0]?.visitors.toLocaleString()}%
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 24}
                            className="fill-muted-foreground"
                          >
                            {langPrefix.graphTitle}
                          </tspan>
                        </text>
                      )
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
        )}
      </CardContent>

      <CardFooter className="flex justify-between gap-2 text-sm">
        {isLoading ? (
          <>
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-20" />
          </>
        ) : isError ? (
          <div className="text-destructive text-sm">Failed to load data</div>
        ) : (
          <>
            <div className="leading-none">
              {langPrefix.numberOfUser} : 11,123
            </div>
            <div className="leading-none">
              {langPrefix.peakUser} : 3,000
            </div>
          </>
        )}
      </CardFooter>
    </Card>
  )
}

