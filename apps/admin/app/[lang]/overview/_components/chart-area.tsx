// "use client"

// import {
//   Area,
//   AreaChart,
//   CartesianGrid,
//   XAxis,
// } from "@workspace/ui/lib/rechart"

// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@workspace/ui/components/card"
// import {
//   ChartConfig,
//   ChartContainer,
//   ChartTooltip,
//   ChartTooltipContent,
// } from "@workspace/ui/components/chart"
// import { cn } from "@workspace/ui/lib/utils"
// import { Button } from "@workspace/ui/components/button"
// import { FileText } from "lucide-react"

// export const description = "An area chart with gradient fill"

// const chartData = [
//   { month: "January", desktop: 186, mobile: 80 },
//   { month: "February", desktop: 305, mobile: 200 },
//   { month: "March", desktop: 237, mobile: 120 },
//   { month: "April", desktop: 73, mobile: 190 },
//   { month: "May", desktop: 209, mobile: 130 },
//   { month: "June", desktop: 214, mobile: 140 },
// ]

// const chartConfig = {
//   desktop: {
//     label: "Sales",
//     color: "var(--chart-1)",
//   },
//   mobile: {
//     label: "Revenue",
//     color: "var(--chart-2)",
//   },
// } satisfies ChartConfig

// export function ChartAreaGradient({ className, dict }: { className?: string, dict: any }) {
//   const langPrefix = dict.pages.overview.salesRevenue

//   return (
//     <Card className={cn("@container/card", className)}>
//       <div className="flex justify-between gap-2 px-6">
//         <CardHeader className="flex-1 px-0">
//           <CardTitle>{langPrefix.title}</CardTitle>
//           <CardDescription>
//             {langPrefix.description}
//           </CardDescription>
//         </CardHeader>
//         <Button>
//           <FileText className="size-4" />
//           <span>{langPrefix.export}</span>
//         </Button>
//       </div>
//       <CardContent>
//         <ChartContainer config={chartConfig} className="h-72 w-full">
//           <AreaChart
//             accessibilityLayer
//             data={chartData}
//             margin={{
//               left: 12,
//               right: 12,
//             }}
//           >
//             <CartesianGrid vertical={false} />
//             <XAxis
//               dataKey="month"
//               tickLine={false}
//               axisLine={false}
//               tickMargin={8}
//               tickFormatter={(value) => value.slice(0, 3)}
//             />
//             <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
//             <defs>
//               <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
//                 <stop
//                   offset="5%"
//                   stopColor="var(--color-desktop)"
//                   stopOpacity={0.8}
//                 />
//                 <stop
//                   offset="95%"
//                   stopColor="var(--color-desktop)"
//                   stopOpacity={0.1}
//                 />
//               </linearGradient>
//               <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
//                 <stop
//                   offset="5%"
//                   stopColor="var(--color-mobile)"
//                   stopOpacity={0.8}
//                 />
//                 <stop
//                   offset="95%"
//                   stopColor="var(--color-mobile)"
//                   stopOpacity={0.1}
//                 />
//               </linearGradient>
//             </defs>
//             <Area
//               dataKey="mobile"
//               type="natural"
//               fill="url(#fillMobile)"
//               fillOpacity={0.4}
//               stroke="var(--color-mobile)"
//               stackId="a"
//             />
//             <Area
//               dataKey="desktop"
//               type="natural"
//               fill="url(#fillDesktop)"
//               fillOpacity={0.4}
//               stroke="var(--color-desktop)"
//               stackId="a"
//             />
//           </AreaChart>
//         </ChartContainer>
//       </CardContent>
//     </Card>
//   )
// }


"use client"

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
} from "@workspace/ui/lib/rechart"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@workspace/ui/components/chart"
import { cn } from "@workspace/ui/lib/utils"
import { Button } from "@workspace/ui/components/button"
import { FileText } from "lucide-react"
import { Skeleton } from "@workspace/ui/components/skeleton"
import { useQuery } from "@tanstack/react-query"
import { Dictionary as DictionaryType } from "@/i18n/get-dictionary"

export const description = "An area chart with gradient fill"

type AreaChartData = {
  month: string
  desktop: number
  mobile: number
}

const chartConfig: ChartConfig = {
  desktop: { label: "Sales", color: "var(--chart-1)" },
  mobile: { label: "Revenue", color: "var(--chart-2)" },
}

// 🧠 Simulate API call
async function fetchAreaChartData(): Promise<AreaChartData[]> {
  await new Promise((res) => setTimeout(res, 1500)) // simulate 1.5s delay
  return [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ]
}

export function ChartAreaGradient({ className, dict }: { className?: string; dict: DictionaryType }) {
  const langPrefix = dict.pages.overview.salesRevenue
  const { data, isLoading, isError } = useQuery({
    queryKey: ["area-chart-data"],
    queryFn: fetchAreaChartData,
  })

  const chartData = data ?? []

  return (
    <Card className={cn("@container/card", className)}>
      <div className="flex justify-between gap-2 px-6">
        <CardHeader className="flex-1 px-0">
          <CardTitle>{langPrefix.title}</CardTitle>
          <CardDescription>{langPrefix.description}</CardDescription>
        </CardHeader>
        <Button>
          <FileText className="size-4" />
          <span>{langPrefix.export}</span>
        </Button>
      </div>

      <CardContent className="relative h-72 w-full">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <Skeleton className="h-full w-full rounded-lg" />
          </div>
        ) : isError ? (
          <div className="absolute inset-0 flex items-center justify-center text-destructive">
            Failed to load chart
          </div>
        ) : (
          <ChartContainer config={chartConfig} className="h-72 w-full">
            <AreaChart
              accessibilityLayer
              data={chartData}
              margin={{ left: 12, right: 12 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <defs>
                <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-desktop)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-desktop)" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-mobile)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-mobile)" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <Area
                dataKey="mobile"
                type="natural"
                fill="url(#fillMobile)"
                fillOpacity={0.4}
                stroke="var(--color-mobile)"
                stackId="a"
              />
              <Area
                dataKey="desktop"
                type="natural"
                fill="url(#fillDesktop)"
                fillOpacity={0.4}
                stroke="var(--color-desktop)"
                stackId="a"
              />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  )
}
