"use client";

import * as React from "react";
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import { Button } from "@workspace/ui/components/button";
import { cn } from "@workspace/ui/lib/utils";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@workspace/ui/components/dropdown-menu";
import { AppDateRangePicker } from "./app-date-range-picker";
import type { DateRange } from "react-day-picker";

type AppointmentDateOption = "today" | "tomorrow" | "custom";

interface AppointmentDateDropdownProps {
  value?: AppointmentDateOption;
  dateRange?: DateRange | null;
  onChange?: (option: AppointmentDateOption) => void;
  onDateRangeChange?: (range: DateRange | null) => void;
  className?: string;
}

const options: { value: AppointmentDateOption; label: string }[] = [
  { value: "today", label: "Today Appointments" },
  { value: "tomorrow", label: "Tomorrow" },
  { value: "custom", label: "Custom Date" },
];

export function AppointmentDateDropdown({
  value = "today",
  dateRange,
  onChange,
  onDateRangeChange,
  className,
}: AppointmentDateDropdownProps) {
  const [open, setOpen] = React.useState(false);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  const handleSelect = (option: AppointmentDateOption) => {
    onChange?.(option);
    if (option !== "custom") {
      setOpen(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-full justify-between border-gray-300 hover:border-gray-400 text-left font-normal",
              value === "custom" && "bg-green-500 text-white border-green-500 hover:bg-green-600"
            )}
          >
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              <span>{selectedOption.label}</span>
            </div>
            <ChevronDown className="h-4 w-4 opacity-50" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-[200px]">
          {options.map((option) => (
            <DropdownMenuItem
              key={option.value}
              onClick={() => handleSelect(option.value)}
              className={cn(
                "cursor-pointer",
                value === option.value && "bg-green-500 text-white"
              )}
            >
              <div className="flex items-center gap-2 w-full">
                {option.value === "custom" && (
                  <CalendarIcon className="h-4 w-4" />
                )}
                <span>{option.label}</span>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Show date range picker when Custom Date is selected */}
      {value === "custom" && (
        <AppDateRangePicker
          value={dateRange || null}
          onChange={onDateRangeChange}
          placeholder="Select date range"
        />
      )}
    </div>
  );
}






