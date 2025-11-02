// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@workspace/ui/components/card"
// import { Badge } from "@workspace/ui/components/badge"
// import { Button } from "@workspace/ui/components/button"
// import { getRecentLogs } from "../../activity-log/_components/data"
// import {
//   Plus,
//   Settings,
//   AlertTriangle,
//   UserPlus,
//   UserX,
//   LogIn,
//   CheckCircle2,
//   Activity,
//   ArrowRightIcon,
// } from "lucide-react"
// import { LocaleLink } from "@/components/locale-link"

// function getActivityIcon(type: string, status: string) {
//   if (status === "Failed") {
//     return <AlertTriangle className="size-4 text-destructive" />
//   }

//   switch (type) {
//     case "Create":
//       return <Plus className="size-4 text-primary" />
//     case "Update":
//       return <Settings className="size-4 text-blue-500" />
//     case "Admin":
//       return <UserPlus className="size-4 text-purple-500" />
//     case "Suspend":
//       return <UserX className="size-4 text-orange-500" />
//     case "Login":
//       return <LogIn className="size-4 text-cyan-500" />
//     case "HIE":
//       return <Activity className="size-4 text-emerald-500" />
//     case "System":
//       return <CheckCircle2 className="size-4 text-green-500" />
//     default:
//       return <Activity className="size-4 text-muted-foreground" />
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

// const RecentActivityCard = ({ dict
// }: {
//   dict: any
// }) => {
//   const logs = getRecentLogs(5)
//   const langPrefix = dict.pages.overview.recentActivityCard

//   return (
//     <Card className="gap-2">
//       <CardHeader>
//         <div className="flex items-start justify-between">
//           <div>
//             <CardTitle className="mb-2">{langPrefix.title}</CardTitle>
//             <CardDescription>
//               {langPrefix.description}
//             </CardDescription>
//           </div>
//           <Button variant="outline" size="sm" asChild>
//             <LocaleLink
//               href="/activity-log"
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
//           {logs.map((log) => (
//             <div
//               key={log.id}
//               className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
//             >
//               <div className="mt-0.5 flex-shrink-0 size-8 rounded-full bg-muted flex items-center justify-center">
//                 {getActivityIcon(log.type, log.status)}
//               </div>
//               <div className="flex-1 min-w-0 space-y-1">
//                 <div className="flex items-start justify-between gap-2">
//                   <p className="font-medium text-sm leading-tight">
//                     {log.action}
//                   </p>
//                   <span className="text-xs text-muted-foreground whitespace-nowrap">
//                     {formatTimeAgo(log.timestamp)}
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-2 text-xs text-muted-foreground">
//                   <span>{log.performedBy}</span>
//                   <span>•</span>
//                   <span className="truncate">{log.hospital}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Badge variant="outline" className="text-xs">
//                     {log.type}
//                   </Badge>
//                   {log.status === "Failed" && (
//                     <Badge variant="destructive" className="text-xs">
//                       Failed
//                     </Badge>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </CardContent>
//     </Card>
//   )
// }

// export default RecentActivityCard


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
import { Skeleton } from "@workspace/ui/components/skeleton"
import { ArrowRightIcon, Plus, Settings, AlertTriangle, UserPlus, UserX, LogIn, CheckCircle2, Activity } from "lucide-react"
import { useQuery } from "@tanstack/react-query"
import { Dictionary as DictionaryType } from "@/i18n/get-dictionary"

type ActivityLog = {
  id: string
  action: string
  hospital: string
  type: string
  status: string
  performedBy: string
  timestamp: string
}

// 🧠 Simulate API call
async function fetchRecentLogs(limit = 5): Promise<ActivityLog[]> {
  await new Promise((res) => setTimeout(res, 1200))
  return [
    { id: "L-001", action: "Created user", hospital: "City Hospital", type: "Create", status: "Success", performedBy: "Admin1", timestamp: new Date().toISOString() },
    { id: "L-002", action: "Updated record", hospital: "Metro Hospital", type: "Update", status: "Success", performedBy: "Admin2", timestamp: new Date().toISOString() },
    { id: "L-003", action: "Login attempt", hospital: "Central Hospital", type: "Login", status: "Failed", performedBy: "User1", timestamp: new Date().toISOString() },
  ].slice(0, limit)
}

function getActivityIcon(type: string, status: string) {
  if (status === "Failed") return <AlertTriangle className="size-4 text-destructive" />
  switch (type) {
    case "Create": return <Plus className="size-4 text-primary" />
    case "Update": return <Settings className="size-4 text-blue-500" />
    case "Admin": return <UserPlus className="size-4 text-purple-500" />
    case "Suspend": return <UserX className="size-4 text-orange-500" />
    case "Login": return <LogIn className="size-4 text-cyan-500" />
    case "HIE": return <Activity className="size-4 text-emerald-500" />
    case "System": return <CheckCircle2 className="size-4 text-green-500" />
    default: return <Activity className="size-4 text-muted-foreground" />
  }
}

export function RecentActivityCard({ dict }: { dict: DictionaryType }) {
  const langPrefix = dict.pages.overview.recentActivityCard
  const { data: logs, isLoading } = useQuery({
    queryKey: ["recent-logs"],
    queryFn: () => fetchRecentLogs(5),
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
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="mb-2">{langPrefix.title}</CardTitle>
            <CardDescription>{langPrefix.description}</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <LocaleLink href="/activity-log" className="inline-flex items-center gap-1.5">
              <span>{langPrefix.button}</span>
              <ArrowRightIcon className="size-4" />
            </LocaleLink>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="px-4">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-16 mb-2 rounded-lg" />)
          : logs?.map((log) => (
              <div key={log.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="mt-0.5 flex-shrink-0 size-8 rounded-full bg-muted flex items-center justify-center">
                  {getActivityIcon(log.type, log.status)}
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium text-sm leading-tight">{log.action}</p>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{formatTimeAgo(log.timestamp)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{log.performedBy}</span>
                    <span>•</span>
                    <span className="truncate">{log.hospital}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">{log.type}</Badge>
                    {log.status === "Failed" && <Badge variant="destructive" className="text-xs">Failed</Badge>}
                  </div>
                </div>
              </div>
            ))}
      </CardContent>
    </Card>
  )
}

