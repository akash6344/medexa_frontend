"use client";

import * as React from "react";
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import { Button } from "@workspace/ui/components/button";
import { cn } from "@workspace/ui/lib/utils";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@workspace/ui/components/popover";
import { Calendar } from "@workspace/ui/components/calendar";
import { format } from "@workspace/ui/hooks/use-date-fns";
import type { DateRange } from "react-day-picker";

interface AppDateRangePickerProps {
  value?: DateRange | null;
  onChange?: (range: DateRange | null) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

const quickOptions = [
  { label: "Today", getRange: () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return { from: today, to: today };
  }},
  { label: "Yesterday", getRange: () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);
    return { from: yesterday, to: yesterday };
  }},
  { label: "Last week", getRange: () => {
    const today = new Date();
    const lastWeek = new Date(today);
    lastWeek.setDate(today.getDate() - 7);
    lastWeek.setHours(0, 0, 0, 0);
    today.setHours(23, 59, 59, 999);
    return { from: lastWeek, to: today };
  }},
  { label: "Last month", getRange: () => {
    const today = new Date();
    const lastMonth = new Date(today);
    lastMonth.setMonth(today.getMonth() - 1);
    lastMonth.setHours(0, 0, 0, 0);
    today.setHours(23, 59, 59, 999);
    return { from: lastMonth, to: today };
  }},
  { label: "Last quarter", getRange: () => {
    const today = new Date();
    const lastQuarter = new Date(today);
    lastQuarter.setMonth(today.getMonth() - 3);
    lastQuarter.setHours(0, 0, 0, 0);
    today.setHours(23, 59, 59, 999);
    return { from: lastQuarter, to: today };
  }},
];

export function AppDateRangePicker({
  value,
  onChange,
  placeholder = "Select date range",
  disabled,
  className,
}: AppDateRangePickerProps) {
  const [open, setOpen] = React.useState(false);

  const formatRange = (range: DateRange | null | undefined): string => {
    if (!range?.from) return placeholder;
    if (!range.to) {
      return format(range.from, "dd MMM yy");
    }
    return `${format(range.from, "dd MMM yy")} - ${format(range.to, "dd MMM yy")}`;
  };

  const handleQuickSelect = (getRange: () => DateRange) => {
    const range = getRange();
    onChange?.(range);
  };

  const handleReset = () => {
    onChange?.(null);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn(
            "w-full justify-between border-gray-300 hover:border-gray-400 text-left font-normal",
            !value?.from && "text-muted-foreground",
            className
          )}
        >
          <span>{formatRange(value)}</span>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="p-0 bg-white rounded-md shadow-md border border-gray-100 w-auto"
      >
        <div className="flex">
          {/* Quick Selection Sidebar */}
          <div className="border-r border-gray-200 p-4 flex flex-col gap-2 min-w-[140px]">
            {quickOptions.map((option) => (
              <button
                key={option.label}
                onClick={() => handleQuickSelect(option.getRange)}
                className="text-left text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-2 py-1 rounded transition-colors"
              >
                {option.label}
              </button>
            ))}
            <button
              onClick={handleReset}
              className="text-left text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-2 py-1 rounded transition-colors mt-2"
            >
              Reset
            </button>
          </div>

          {/* Calendar View */}
          <div className="p-4">
            <Calendar
              mode="range"
              selected={value || undefined}
              onSelect={(range) => {
                onChange?.(range || null);
                if (range?.from && range?.to) {
                  setOpen(false);
                }
              }}
              numberOfMonths={1}
              initialFocus
            />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

