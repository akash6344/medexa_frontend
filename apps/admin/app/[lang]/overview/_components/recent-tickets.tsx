// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@workspace/ui/components/card"
// import { Badge } from "@workspace/ui/components/badge"
// import { Button } from "@workspace/ui/components/button"
// import {
//   getRecentTickets,
//   type SupportTicket,
// } from "../../support/_components/data"
// import {
//   AlertCircle,
//   CheckCircle2,
//   Clock,
//   AlertTriangle,
//   Info,
//   ArrowRightIcon,
// } from "lucide-react"
// import { LocaleLink } from "@/components/locale-link"

// function getPriorityIcon(priority: SupportTicket["priority"]) {
//   switch (priority) {
//     case "Critical":
//       return <AlertCircle className="size-4 text-destructive" />
//     case "High":
//       return <AlertTriangle className="size-4 text-orange-500" />
//     case "Medium":
//       return <Info className="size-4 text-blue-500" />
//     case "Low":
//       return <Clock className="size-4 text-muted-foreground" />
//   }
// }

// function getStatusIcon(status: SupportTicket["status"]) {
//   switch (status) {
//     case "Open":
//       return <AlertCircle className="size-4" />
//     case "Pending":
//       return <Clock className="size-4" />
//     case "Resolved":
//       return <CheckCircle2 className="size-4" />
//     case "Closed":
//       return <CheckCircle2 className="size-4" />
//   }
// }

// function formatTimeAgo(timestamp: string) {
//   const now = new Date()
//   const past = new Date(timestamp)
//   const diffInMinutes = Math.floor((now.getTime() - past.getTime()) / 60000)

//   if (diffInMinutes < 1) return "Just now"
//   if (diffInMinutes < 60) return `${diffInMinutes}m ago`
//   const hours = Math.floor(diffInMinutes / 60)
//   if (hours < 24) return `${hours}h ago`
//   const days = Math.floor(hours / 24)
//   return `${days}d ago`
// }

// function getPriorityVariant(
//   priority: SupportTicket["priority"]
// ): "default" | "secondary" | "destructive" | "outline" {
//   switch (priority) {
//     case "Critical":
//       return "destructive"
//     case "High":
//       return "destructive"
//     case "Medium":
//       return "secondary"
//     case "Low":
//       return "outline"
//   }
// }

// function getStatusVariant(
//   status: SupportTicket["status"]
// ): "default" | "secondary" | "destructive" | "outline" {
//   switch (status) {
//     case "Open":
//       return "outline"
//     case "Pending":
//       return "secondary"
//     case "Resolved":
//       return "default"
//     case "Closed":
//       return "outline"
//   }
// }

// export function RecentTicketsCard({ dict,
// }: {
//   dict: any
// }) {
//   const tickets = getRecentTickets(5)
//   const langPrefix = dict.pages.overview.recentSupportCard

//   return (
//     <Card className="gap-2">
//       <CardHeader>
//         <div className="flex items-center justify-between">
//           <div>
//             <CardTitle className="mb-2">{langPrefix.title}</CardTitle>
//             <CardDescription>{langPrefix.description}</CardDescription>
//           </div>
//           <Button variant="outline" size="sm" asChild>
//             <LocaleLink
//               href="/support"
//               className="inline-flex items-center gap-1.5"
//             >
//               <span>{langPrefix.button}</span>
//               <ArrowRightIcon className="size-4" />
//             </LocaleLink>
//           </Button>
//         </div>
//       </CardHeader>
//       <CardContent className="px-4">
//         <div>
//           {tickets.map((ticket) => (
//             <div
//               key={ticket.id}
//               className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
//             >
//               <div className="mt-0.5 flex-shrink-0 size-8 rounded-full bg-muted flex items-center justify-center">
//                 {getPriorityIcon(ticket.priority)}
//               </div>
//               <div className="flex-1 min-w-0 space-y-1">
//                 <div className="flex items-start justify-between gap-2">
//                   <p className="font-medium text-sm leading-tight">
//                     {ticket.issue}
//                   </p>
//                   <span className="text-xs text-muted-foreground whitespace-nowrap">
//                     {formatTimeAgo(ticket.createdAt)}
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-2 text-xs text-muted-foreground">
//                   <span>{ticket.id}</span>
//                   <span>•</span>
//                   <span className="truncate">{ticket.hospital}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Badge
//                     variant={getStatusVariant(ticket.status)}
//                     className="text-xs"
//                   >
//                     {getStatusIcon(ticket.status)}
//                     {ticket.status}
//                   </Badge>
//                   <Badge
//                     variant={getPriorityVariant(ticket.priority)}
//                     className="text-xs"
//                   >
//                     {ticket.priority}
//                   </Badge>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </CardContent>
//     </Card>
//   )
// }

"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { LocaleLink } from "@/components/locale-link"
import { ArrowRightIcon, AlertCircle, AlertTriangle, Clock, CheckCircle2, Info } from "lucide-react"
import { Skeleton } from "@workspace/ui/components/skeleton"
import { useQuery } from "@tanstack/react-query"
import { Dictionary as DictionaryType } from "@/i18n/get-dictionary"

type SupportTicket = {
  id: string
  issue: string
  hospital: string
  priority: "Critical" | "High" | "Medium" | "Low"
  status: "Open" | "Pending" | "Resolved" | "Closed"
  createdAt: string
}

// 🧠 Simulate API call
// async function fetchRecentTickets(limit = 5): Promise<SupportTicket[]> {
//   await new Promise((res) => setTimeout(res, 1200))
//   return [
//     { id: "T-001", issue: "Server down", hospital: "City Hospital", priority: "Critical", status: "Open", createdAt: new Date().toISOString() },
//     { id: "T-002", issue: "Billing error", hospital: "Metro Hospital", priority: "High", status: "Pending", createdAt: new Date().toISOString() },
//     { id: "T-003", issue: "Login issue", hospital: "Central Hospital", priority: "Medium", status: "Resolved", createdAt: new Date().toISOString() },
//   ].slice(0, limit)
// }
async function fetchRecentTickets(limit = 5): Promise<SupportTicket[]> {
  await new Promise((res) => setTimeout(res, 1200))
  return [
    { id: "T-001", issue: "Server down", hospital: "City Hospital", priority: "Critical" as const, status: "Open" as const, createdAt: new Date().toISOString() },
    { id: "T-002", issue: "Billing error", hospital: "Metro Hospital", priority: "High" as const, status: "Pending" as const, createdAt: new Date().toISOString() },
    { id: "T-003", issue: "Login issue", hospital: "Central Hospital", priority: "Medium" as const, status: "Resolved" as const, createdAt: new Date().toISOString() },
  ].slice(0, limit)
}


function getPriorityIcon(priority: SupportTicket["priority"]) {
  switch (priority) {
    case "Critical": return <AlertCircle className="size-4 text-destructive" />
    case "High": return <AlertTriangle className="size-4 text-orange-500" />
    case "Medium": return <Info className="size-4 text-blue-500" />
    case "Low": return <Clock className="size-4 text-muted-foreground" />
  }
}

function getStatusIcon(status: SupportTicket["status"]) {
  switch (status) {
    case "Open": return <AlertCircle className="size-4" />
    case "Pending": return <Clock className="size-4" />
    case "Resolved":
    case "Closed": return <CheckCircle2 className="size-4" />
  }
}

// ✅ Restore Badge variants
function getPriorityVariant(priority: SupportTicket["priority"]) {
  switch (priority) {
    case "Critical":
    case "High": return "destructive"
    case "Medium": return "secondary"
    case "Low": return "outline"
  }
}

function getStatusVariant(status: SupportTicket["status"]) {
  switch (status) {
    case "Open": return "outline"
    case "Pending": return "secondary"
    case "Resolved": return "default"
    case "Closed": return "outline"
  }
}

export function RecentTicketsCard({ dict }: { dict: DictionaryType }) {
  const langPrefix = dict.pages.overview.recentSupportCard
  const { data: tickets, isLoading } = useQuery({
    queryKey: ["recent-tickets"],
    queryFn: () => fetchRecentTickets(5),
  })

  function formatTimeAgo(timestamp: string) {
    const diffInMinutes = Math.floor((new Date().getTime() - new Date(timestamp).getTime()) / 60000)
    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    const hours = Math.floor(diffInMinutes / 60)
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  return (
    <Card className="gap-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="mb-2">{langPrefix.title}</CardTitle>
            <CardDescription>{langPrefix.description}</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <LocaleLink href="/support" className="inline-flex items-center gap-1.5">
              <span>{langPrefix.button}</span>
              <ArrowRightIcon className="size-4" />
            </LocaleLink>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="px-4">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-16 mb-2 rounded-lg" />
            ))
          : tickets?.map((ticket) => (
              <div key={ticket.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="mt-0.5 flex-shrink-0 size-8 rounded-full bg-muted flex items-center justify-center">
                  {getPriorityIcon(ticket.priority)}
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium text-sm leading-tight">{ticket.issue}</p>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {formatTimeAgo(ticket.createdAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{ticket.id}</span>
                    <span>•</span>
                    <span className="truncate">{ticket.hospital}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={getStatusVariant(ticket.status)} className="text-xs">
                      {getStatusIcon(ticket.status)}{ticket.status}
                    </Badge>
                    <Badge variant={getPriorityVariant(ticket.priority)} className="text-xs">
                      {ticket.priority}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
      </CardContent>
    </Card>
  )
}
