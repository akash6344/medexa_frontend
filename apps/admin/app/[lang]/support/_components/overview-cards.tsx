import { Badge } from "@workspace/ui/components/badge"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { summarizeTickets, SUPPORT_TICKETS } from "./data"
import { CheckCircle2, AlertCircle, Ticket, Clock } from "lucide-react"
import { Dictionary as DictionaryType } from "@/i18n/get-dictionary"

export function SupportOverviewCards({dict}:{dict : DictionaryType}) {
  const summary = summarizeTickets(SUPPORT_TICKETS)
  const langPrefix = dict.pages.support.overiewCard

  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card gap-2 py-4">
        <CardHeader className="px-4">
          <CardDescription className="flex items-center gap-2 text-lg text-primary font-semibold">
            <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center">
              <Ticket className="size-5" />
            </div>
            {/* <span>{langPrefix.total.title}</span> */}
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
            {summary.total}
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm px-4">
          {/* <Badge variant="outline">{langPrefix.total.bottom}</Badge> */}
        </CardFooter>
      </Card>

      <Card className="@container/card gap-2 py-4">
        <CardHeader className="px-4">
          <CardDescription className="flex items-center gap-2 text-lg text-primary font-semibold">
            <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center">
              <AlertCircle className="size-5" />
            </div>
            <span>Open Tickets</span>
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
            {summary.open}
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm px-4">
          <Badge variant="outline">Needs attention</Badge>
        </CardFooter>
      </Card>

      <Card className="@container/card gap-2 py-4">
        <CardHeader className="px-4">
          <CardDescription className="flex items-center gap-2 text-lg text-primary font-semibold">
            <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="size-5" />
            </div>
            <span>Resolved</span>
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
            {summary.resolved}
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm px-4">
          <Badge variant="outline">
            Resolution rate{" "}
            {Math.round((summary.resolved / Math.max(summary.total, 1)) * 100)}%
          </Badge>
        </CardFooter>
      </Card>

      <Card className="@container/card gap-2 py-4">
        <CardHeader className="px-4">
          <CardDescription className="flex items-center gap-2 text-lg text-primary font-semibold">
            <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center">
              <Clock className="size-5" />
            </div>
            <span>Critical Issues</span>
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
            {summary.critical}
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm px-4">
          <Badge variant="outline">
            {summary.critical > 0 ? "Urgent attention required" : "All clear"}
          </Badge>
        </CardFooter>
      </Card>
    </div>
  )
}

// "use client"

// import { useState, useEffect } from "react";
// import { Badge } from "@workspace/ui/components/badge";
// import {
//   Card,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@workspace/ui/components/card";
// import { CheckCircle2, AlertCircle, Ticket, Clock } from "lucide-react";
// import { summarizeTickets, SupportTicket, getRecentTickets } from "./data";
// import { Dictionary as DictionaryType } from "@/i18n/get-dictionary";

// interface SupportOverviewCardsProps {
//   dict: DictionaryType;
// }

// export function SupportOverviewCards({ dict }: SupportOverviewCardsProps) {
//   const [tickets, setTickets] = useState<SupportTicket[] | null>(null);

//   // simulate API call
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setTickets(getRecentTickets(12)); // hard-coded for now
//     }, 1200); // simulate loading delay
//     return () => clearTimeout(timer);
//   }, []);

//   const summary = tickets ? summarizeTickets(tickets) : null;
//   const langPrefix = dict.pages.support.overiewCard;

//   const cards = [
//     {
//       label: "All Tickets",
//       icon: <Ticket className="size-5" />,
//       value: summary?.total,
//       badge: langPrefix + " All time",
//     },
//     {
//       label: "Open Tickets",
//       icon: <AlertCircle className="size-5" />,
//       value: summary?.open,
//       badge: "Needs attention",
//     },
//     {
//       label: "Resolved",
//       icon: <CheckCircle2 className="size-5" />,
//       value: summary ? summary.resolved : null,
//       badge: summary
//         ? `Resolution rate ${Math.round(
//           (summary.resolved / Math.max(summary.total, 1)) * 100
//         )}%`
//         : null,
//     },
//     {
//       label: "Critical Issues",
//       icon: <Clock className="size-5" />,
//       value: summary?.critical,
//       badge: summary?.critical
//         ? "Urgent attention required"
//         : "All clear",
//     },
//   ];

//   return (
//     // <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
//     <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">

//       {cards.map((card, idx) => (
//         <Card key={idx} className="@container/card gap-2 py-4">
//           <CardHeader className="px-4">
//             <CardDescription className="flex items-center gap-2 text-lg text-primary font-semibold">
//               <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center">
//                 {card.icon}
//               </div>
//               <span>{card.label}</span>
//             </CardDescription>

//             {tickets ? (
//               <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
//                 {card.value}
//               </CardTitle>
//             ) : (
//               // Skeleton placeholder
//               <div className="h-8 w-16 mt-2 bg-gray-200 rounded animate-pulse"></div>
//             )}
//           </CardHeader>

//           <CardFooter className="flex-col items-start gap-1.5 text-sm px-4">
//             {tickets ? (
//               <Badge variant="outline">{card.badge}</Badge>
//             ) : (
//               <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
//             )}
//           </CardFooter>
//         </Card>
//       ))}
//     </div>
//   );
// }
