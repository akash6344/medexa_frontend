"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@workspace/ui/components/dropdown-menu";
import { AppointmentTableSkeleton } from "@/app/[lang]/doctor/dashboard/_components/Appointment/AppointmentTableSkeleton";
import { UserAvatar } from "@/components/common/pasient-card/user-avatar";
import { StatusPill } from "@/components/common/pasient-card/status-pill";
import { Phone, MoreVertical } from "lucide-react";
import { Button } from "@workspace/ui/components/button";

interface AppointmentListViewProps {
  items: any[];
  loading: boolean;
}

export default function AppointmentListView({
  items,
  loading,
}: AppointmentListViewProps) {

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <AppointmentTableSkeleton />
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center text-gray-500">
        No appointments found.
      </div>
    );
  }


  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="text-gray-500">
            <TableHead>Patient</TableHead>
            <TableHead>Consultant Doctor</TableHead>
            <TableHead>Appointments Date</TableHead>
            <TableHead>Booked Slot</TableHead>
            <TableHead>Service Type</TableHead>
            <TableHead>Visit Type</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {items.map((item: any, idx: number) => (
            <TableRow
              key={item.id}
              className={`hover:bg-gray-50 ${
                idx % 2 === 0 ? "bg-[#F6FBFF]" : "bg-white"
              }`}
            >
              {/* Patient */}
              <TableCell className="py-4">
                <div className="flex items-center gap-3">
                  <UserAvatar src={item.avatar} size={36} />
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-xs text-gray-400">
                      MRN {item.mrn} | APP-{item.id}
                    </div>
                  </div>
                </div>
              </TableCell>

              {/* Consultant Doctor */}
              <TableCell>
                <div className="text-sm">
                  <div className="font-medium">Dr. Kiran Madha</div>
                  <div className="text-xs text-gray-400">Cardialgy</div>
                </div>
              </TableCell>

              {/* Appointments Date */}
              <TableCell>
                <div className="text-sm">20-11-2025</div>
              </TableCell>

              {/* Booked Slot */}
              <TableCell>
                <div className="text-sm">{item.time}</div>
              </TableCell>

              {/* Service Type */}
              <TableCell>
                <div className="text-sm">Doctor Consultation</div>
              </TableCell>

              {/* Visit Type */}
              <TableCell>
                <span
                  className={`text-sm font-medium ${
                    item.type?.toLowerCase().includes("walk")
                      ? "text-red-600"
                      : item.type?.toLowerCase().includes("emergency") ||
                        item.type?.toLowerCase().includes("er")
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                >
                  {item.type?.toLowerCase().includes("walk")
                    ? "Walk-in"
                    : item.type?.toLowerCase().includes("emergency") ||
                      item.type?.toLowerCase().includes("er")
                    ? "ER"
                    : "Appointment"}
                </span>
              </TableCell>

              {/* Payment */}
              <TableCell>
                <span className="text-sm text-red-600 font-medium">Pending</span>
              </TableCell>

              {/* Status */}
              <TableCell>
                <StatusPill status={item.status} />
              </TableCell>

              {/* Contact */}
              <TableCell>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle phone call
                  }}
                >
                  <Phone className="h-4 w-4" />
                </Button>
              </TableCell>

              {/* Action */}
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit</DropdownMenuItem>
                    <DropdownMenuItem>Cancel</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

