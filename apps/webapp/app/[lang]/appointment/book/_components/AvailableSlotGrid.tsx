"use client"

import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import type { Slot } from "@/lib/api/slots"

interface AvailableSlotGridProps {
  slots: Slot[]
  selectedSlot: string | null
  onSlotSelect: (slot: string) => void
  isLoading?: boolean
  error?: string | null
}

// Generate mock time slots
const generateTimeSlots = (): string[] => {
  const slots: string[] = []
  const startHour = 8
  const endHour = 18
  const slotDuration = 20 // minutes

  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += slotDuration) {
      const startTime = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
      const endMinute = minute + slotDuration
      const endHourAdjusted = endMinute >= 60 ? hour + 1 : hour
      const endMinuteAdjusted = endMinute >= 60 ? endMinute - 60 : endMinute
      const endTime = `${endHourAdjusted.toString().padStart(2, "0")}:${endMinuteAdjusted.toString().padStart(2, "0")}`
      slots.push(`${startTime}-${endTime}`)
    }
  }

  return slots.slice(0, 15) // Return first 15 slots
}

// Parse API slot format (ISO datetime strings) to display format (HH:mm-HH:mm)
const parseSlotTime = (slot: Slot): string => {
  try {
    const startDate = new Date(slot.startTime)
    const endDate = new Date(slot.endTime)
    
    const startTime = `${startDate.getHours().toString().padStart(2, "0")}:${startDate.getMinutes().toString().padStart(2, "0")}`
    const endTime = `${endDate.getHours().toString().padStart(2, "0")}:${endDate.getMinutes().toString().padStart(2, "0")}`
    
    return `${startTime}-${endTime}`
  } catch (error) {
    console.error("Error parsing slot time:", error)
    return ""
  }
}

export function AvailableSlotGrid({
  slots,
  selectedSlot,
  onSlotSelect,
  isLoading = false,
  error = null,
}: AvailableSlotGridProps) {
  // Parse API slots to display format
  const parsedSlots = slots.map((slot) => ({
    id: slot.id,
    display: parseSlotTime(slot),
    slot: slot,
  })).filter((item) => item.display) // Filter out invalid slots

  const defaultSlots = generateTimeSlots()
  const displaySlots = parsedSlots.length > 0 
    ? parsedSlots.map((item) => item.display)
    : defaultSlots

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-800">Available Slot</h3>
      
      {isLoading && (
        <div className="text-sm text-gray-500 py-2">Loading slots...</div>
      )}
      
      {error && !isLoading && (
        <div className="text-sm text-red-500 py-2">{error}</div>
      )}
      
      {!isLoading && !error && displaySlots.length === 0 && (
        <div className="text-sm text-gray-500 py-2">No available slots</div>
      )}
      
      {displaySlots.length > 0 && (
        <div className="grid grid-cols-5 gap-2">
          {displaySlots.map((slotDisplay, index) => {
            // Use the parsed slot ID if available, otherwise use index
            const slotId = parsedSlots.length > 0 && parsedSlots[index] 
              ? parsedSlots[index].id 
              : `slot-${index}`
            return (
              <Button
                key={slotId}
                variant={selectedSlot === slotDisplay ? "default" : "outline"}
                onClick={() => onSlotSelect(slotDisplay)}
                disabled={isLoading}
                className={cn(
                  "h-10 text-xs font-medium rounded-lg transition-all",
                  selectedSlot === slotDisplay
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-[#ECF3FF] text-gray-700 border-blue-200 hover:bg-blue-50"
                )}
              >
                {slotDisplay}
              </Button>
            )
          })}
        </div>
      )}
    </div>
  )
}

