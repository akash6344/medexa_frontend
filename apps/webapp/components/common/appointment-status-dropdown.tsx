"use client";

import { AppSelect } from "./app-select";

interface AppointmentStatusDropdownProps {
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

const statusOptions = [
  { label: "All Status", value: "all" },
  { label: "Booked", value: "booked" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Arrived / Checked-In", value: "arrived" },
  { label: "Cancelled", value: "cancelled" },
  { label: "No Show", value: "no-show" },
];

export function AppointmentStatusDropdown({
  value = "all",
  onChange,
  className,
}: AppointmentStatusDropdownProps) {
  return (
    <AppSelect
      placeholder="Select Status"
      value={value}
      onChange={onChange || (() => {})}
      options={statusOptions}
      triggerClassName={className}
    />
  );
}






