// import {
//   Banknote,
//   CalendarSync,
//   CheckCheck,
//   Hospital,
//   MonitorCog,
//   Ticket,
//   TrendingDown,
//   TrendingUp,
// } from "lucide-react"

// import { Badge } from "@workspace/ui/components/badge"
// import {
//   Card,
//   CardAction,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@workspace/ui/components/card"

// export function SectionCards({dict}:{dict : any}) {
//   return (
//     <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-5">
//       <Card className="@container/card gap-2 py-4">
//         <CardHeader className="px-4">
//           <CardDescription className="flex items-center gap-2 text-lg text-primary font-semibold">
//             <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center">
//               <Hospital className="size-5" />
//             </div>
//             <span>Total Hospitals</span>
//           </CardDescription>
//           <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
//             30
//           </CardTitle>
//           <CardAction></CardAction>
//         </CardHeader>
//         <CardFooter className="flex-col items-start gap-1.5 text-sm px-4">
//           <Badge variant="outline">
//             <TrendingUp />
//             +25%
//           </Badge>
//           <div className="line-clamp-1 flex gap-2 font-medium text-sm">
//             +12 new this month
//           </div>
//         </CardFooter>
//       </Card>
//       <Card className="@container/card gap-2 py-4">
//         <CardHeader className="px-4">
//           <CardDescription className="flex items-center gap-2 text-lg text-primary font-semibold">
//             <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center">
//               <CalendarSync className="size-5" />
//             </div>
//             <span>Subscriptions</span>
//           </CardDescription>
//           <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
//             30
//           </CardTitle>
//           <CardAction></CardAction>
//         </CardHeader>
//         <CardFooter className="flex-col items-start gap-1.5 text-sm px-4">
//           <Badge variant="outline">
//             <TrendingUp />
//             +17%
//           </Badge>
//           <div className="line-clamp-1 flex gap-2 font-medium text-sm">
//             +5 new customers
//           </div>
//         </CardFooter>
//       </Card>
//       <Card className="@container/card gap-2 py-4">
//         <CardHeader className="px-4">
//           <CardDescription className="flex items-center gap-2 text-lg text-primary font-semibold">
//             <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center">
//               <Banknote className="size-5" />
//             </div>
//             <span>Monthly Revenue</span>
//           </CardDescription>
//           <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
//             $1,250.00
//           </CardTitle>
//           <CardAction></CardAction>
//         </CardHeader>
//         <CardFooter className="flex-col items-start gap-1.5 text-sm px-4">
//           <Badge variant="outline">
//             <TrendingUp />
//             +12.5%
//           </Badge>
//           <div className="line-clamp-1 flex gap-2 font-medium text-sm">
//             +$125.00 vs last month
//           </div>
//         </CardFooter>
//       </Card>
//       <Card className="@container/card gap-2 py-4">
//         <CardHeader className="px-4">
//           <CardDescription className="flex items-center gap-2 text-lg text-primary font-semibold">
//             <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center">
//               <MonitorCog className="size-5" />
//             </div>
//             <span>System Uptime</span>
//           </CardDescription>
//           <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
//             30
//           </CardTitle>
//           <CardAction></CardAction>
//         </CardHeader>
//         <CardFooter className="flex-col items-start gap-1.5 text-sm px-4">
//           <Badge variant="outline">
//             <CheckCheck />
//             99.9%
//           </Badge>
//           <div className="line-clamp-1 flex gap-2 font-medium text-sm">
//             No downtime this month
//           </div>
//         </CardFooter>
//       </Card>
//       <Card className="@container/card gap-2 py-4">
//         <CardHeader className="px-4">
//           <CardDescription className="flex items-center gap-2 text-lg text-primary font-semibold">
//             <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center">
//               <Ticket className="size-5" />
//             </div>
//             <span>Support Tickets</span>
//           </CardDescription>
//           <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
//             55
//           </CardTitle>
//           <CardAction></CardAction>
//         </CardHeader>
//         <CardFooter className="flex-col items-start gap-1.5 text-sm px-4">
//           <Badge variant="outline">
//             <TrendingDown />
//             -23%
//           </Badge>
//           <div className="line-clamp-1 flex gap-2 font-medium text-sm">
//             +12 new this month
//           </div>
//         </CardFooter>
//       </Card>
//     </div>
//   )
// }


"use client"

import {
  Banknote,
  CalendarSync,
  CheckCheck,
  Hospital,
  MonitorCog,
  Ticket,
  TrendingDown,
  TrendingUp,
} from "lucide-react"
import { Badge } from "@workspace/ui/components/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Skeleton } from "@workspace/ui/components/skeleton"
import { useQuery } from "@tanstack/react-query"
import { Dictionary as DictionaryType } from "@/i18n/get-dictionary"

type CardItem = {
  id: string
  icon: any
  value: string | number
  trend: string
  trendType: "up" | "down" | "stable"
  supportive: string
  title: string
}

// Simulated API function
async function fetchDashboardStats(): Promise<Record<string, any>> {
  // Simulate 1.5s network delay
  await new Promise((res) => setTimeout(res, 1500))

  // Return dummy API-like data
  return {
    data: {
      totalHospitals: { value: 30, trend: "+25%", trendType: "up", supportiveValue: "+12" },
      subscriptions: { value: 30, trend: "+17%", trendType: "up", supportiveValue: "+5" },
      monthlyRevenue: { value: "$1,250.00", trend: "+12.5%", trendType: "up", supportiveValue: "+$125.00" },
      systemUptime: { value: "30", trend: "99.9%", trendType: "stable", supportiveValue: "" },
      supportTickets: { value: 55, trend: "-23%", trendType: "down", supportiveValue: "+12" },
    },
  }
}

export function SectionCards({ dict }: { dict: DictionaryType }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: fetchDashboardStats,
  })

  const apiData = data?.data ?? {}

  const cards = [
    {
      id: "totalHospitals",
      icon: Hospital,
      title: dict.pages.overview.headerCards.totalHospitals.title,
      ...apiData.totalHospitals,
      supportive:
        apiData.totalHospitals?.supportiveValue &&
        `${apiData.totalHospitals.supportiveValue} ${dict.pages.overview.headerCards.totalHospitals.supportive}`,
    },
    {
      id: "subscriptions",
      icon: CalendarSync,
      title: dict.pages.overview.headerCards.subscriptions.title,
      ...apiData.subscriptions,
      supportive:
        apiData.subscriptions?.supportiveValue &&
        `${apiData.subscriptions.supportiveValue} ${dict.pages.overview.headerCards.subscriptions.supportive}`,
    },
    {
      id: "monthlyRevenue",
      icon: Banknote,
      title: dict.pages.overview.headerCards.monthlyRevenue.title,
      ...apiData.monthlyRevenue,
      supportive:
        apiData.monthlyRevenue?.supportiveValue &&
        `${apiData.monthlyRevenue.supportiveValue} ${dict.pages.overview.headerCards.monthlyRevenue.supportive}`,
    },
    {
      id: "systemUptime",
      icon: MonitorCog,
      title: dict.pages.overview.headerCards.systemUptime.title,
      ...apiData.systemUptime,
      supportive: dict.pages.overview.headerCards.systemUptime.supportive,
    },
    {
      id: "supportTickets",
      icon: Ticket,
      title: dict.pages.overview.headerCards.supportTickets.title,
      ...apiData.supportTickets,
      supportive:
        apiData.supportTickets?.supportiveValue &&
        `${apiData.supportTickets.supportiveValue} ${dict.pages.overview.headerCards.supportTickets.supportive}`,
    },
  ]

  return (
    // <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-5">
    <div className="*:data-[slot=card]:from-primary/5 
                *:data-[slot=card]:to-card 
                dark:*:data-[slot=card]:bg-card 
                grid grid-cols-1 gap-4 
                *:data-[slot=card]:bg-gradient-to-t 
                *:data-[slot=card]:shadow-xs 
                @xl/main:grid-cols-2 
                @5xl/main:grid-cols-5">
      {/* <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-5"> */}
      {cards.map((card) => {
        const Icon = card.icon
        const TrendIcon =
          card.trendType === "up"
            ? TrendingUp
            : card.trendType === "down"
              ? TrendingDown
              : CheckCheck

        return (
          <Card key={card.id} className="@container/card gap-2 py-4">
            <CardHeader className="px-4">
              <CardDescription className="flex items-center gap-2 text-lg text-primary font-semibold">
                <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center">
                  <Icon className="size-5" />
                </div>
                <span>{card.title}</span>
              </CardDescription>

              {isLoading ? (
                <Skeleton className="h-8 w-24 mt-2" />
              ) : (
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
                  {card.value}
                </CardTitle>
              )}

              <CardAction />
            </CardHeader>

            <CardFooter className="flex-col items-start gap-1.5 text-sm px-4">
              {isLoading ? (
                <>
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-4 w-32" />
                </>
              ) : isError ? (
                <div className="text-destructive text-sm">Failed to load</div>
              ) : (
                <>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <TrendIcon className="size-4" />
                    {card.trend}
                  </Badge>
                  <div className="line-clamp-1 flex gap-2 font-medium text-sm">
                    {card.supportive}
                  </div>
                </>
              )}
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}
