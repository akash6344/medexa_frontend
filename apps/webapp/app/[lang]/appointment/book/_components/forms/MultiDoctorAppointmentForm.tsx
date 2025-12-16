"use client"

import { useState, useEffect, useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import { FormSelect } from "@/components/ui/form-select"
import { FormDate } from "@/components/ui/form-date"
import { FormInput } from "@/components/ui/form-input"
import { DynamicSelect } from "@/components/common/dynamic-select"
import { createSlotsApiClient } from "@/lib/api/slots"
import { createDepartmentApiClient } from "@/lib/api/administration/department"
import { getAuthToken } from "@/app/utils/onboarding"
import { getIdToken } from "@/app/utils/auth"
import { mapVisitPurposeToSlotVisitType } from "../../page"
import type { Slot } from "@/lib/api/slots"
import { X } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

interface MultiDoctorAppointmentFormProps {
  selectedSlot: string | null
  onSlotSelect: (slot: string) => void
}

interface DoctorOption {
  value: string
  label: string
}

export function MultiDoctorAppointmentForm({
  selectedSlot,
  onSlotSelect,
}: MultiDoctorAppointmentFormProps) {
  const [formData, setFormData] = useState({
    department: "",
    doctors: [] as string[],
    date: "",
    shift: "",
    visitingPurpose: "",
  })

  // Auth token state
  const [authToken, setAuthToken] = useState("")

  // Load auth token on mount
  useEffect(() => {
    const loadToken = async () => {
      try {
        const token = await getAuthToken()
        await getIdToken()
        setAuthToken(token)
      } catch (error) {
        console.error("Failed to load auth token:", error)
      }
    }
    loadToken()
  }, [])

  // Create department API client
  const departmentClient = useMemo(() => {
    if (!authToken) return null
    return createDepartmentApiClient({ authToken })
  }, [authToken])

  // Fetch departments from API
  const { data: departmentsData, isLoading: isLoadingDepartments } = useQuery({
    queryKey: ["departments-dropdown"],
    queryFn: async () => {
      if (!departmentClient) throw new Error("API client not initialized")
      const response = await departmentClient.getDepartments({
        limit: 100,
        status: "active",
      })
      return response.data
    },
    enabled: !!departmentClient,
  })

  // Transform departments to dropdown options
  const departmentOptions = useMemo(() => {
    if (!departmentsData?.data) return []
    return departmentsData.data
      .filter((dept) => dept.status === "active")
      .map((dept) => ({
        value: dept.id,
        label: dept.department_name,
      }))
  }, [departmentsData])

  // Mock doctors list - replace with API call when available
  const doctorOptions: DoctorOption[] = [
    { value: "doctor-1", label: "Dr. Kiran Madhav" },
    { value: "doctor-2", label: "Dr. Milan Joshy" },
    { value: "doctor-3", label: "Dr. Famil T" },
    { value: "doctor-4", label: "Dr. Michael Chen" },
    { value: "doctor-5", label: "Dr. Rohan Mehta" },
    { value: "doctor-6", label: "Dr. Sarah Johnson" },
  ]

  const shifts = [
    { value: "Morning", label: "Morning" },
    { value: "Evening", label: "Evening" },
  ]

  // Get selected doctor labels
  const selectedDoctorLabels = useMemo(() => {
    return formData.doctors
      .map((id) => doctorOptions.find((doc) => doc.value === id)?.label)
      .filter(Boolean) as string[]
  }, [formData.doctors])

  // Fetch slots for all selected doctors
  const [slotsByDoctor, setSlotsByDoctor] = useState<Record<string, Slot[]>>({})
  const [isLoadingSlots, setIsLoadingSlots] = useState(false)
  const [slotsError, setSlotsError] = useState<string | null>(null)

  const slotsApiClient = createSlotsApiClient({})

  useEffect(() => {
    const fetchSlots = async () => {
      // Only fetch if all required fields are filled
      if (
        formData.doctors.length === 0 ||
        !formData.date ||
        !formData.shift
      ) {
        setSlotsByDoctor({})
        return
      }

      setIsLoadingSlots(true)
      setSlotsError(null)

      try {
        const slotVisitType = mapVisitPurposeToSlotVisitType("multi-doctor-appointment")
        if (!slotVisitType) {
          setSlotsByDoctor({})
          setIsLoadingSlots(false)
          return
        }

        // FormDate returns YYYY-MM-DD format string, use directly
        const isoDate = formData.date

        // Fetch slots for each doctor
        const slotsPromises = formData.doctors.map(async (doctorId) => {
          try {
            const response = await slotsApiClient.getSlots({
              doctorId,
              startDate: isoDate,
              endDate: isoDate,
              slotVisitType,
              shift: formData.shift as "Morning" | "Evening",
              limit: 100,
            })
            return { doctorId, slots: response.data.data }
          } catch (error) {
            console.error(`Error fetching slots for doctor ${doctorId}:`, error)
            return { doctorId, slots: [] }
          }
        })

        const results = await Promise.all(slotsPromises)
        const slotsMap: Record<string, Slot[]> = {}
        results.forEach(({ doctorId, slots }) => {
          slotsMap[doctorId] = slots
        })

        setSlotsByDoctor(slotsMap)
      } catch (error) {
        console.error("Error fetching slots:", error)
        setSlotsError("Failed to load available slots")
        setSlotsByDoctor({})
      } finally {
        setIsLoadingSlots(false)
      }
    }

    fetchSlots()
  }, [formData.doctors, formData.date, formData.shift])

  // Generate time slots for display
  const generateTimeSlots = (): string[] => {
    const slots: string[] = []
    const startHour = 0
    const endHour = 24
    const slotDuration = 20 // minutes

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += slotDuration) {
        const period = hour >= 12 ? "PM" : "AM"
        const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
        const timeStr = `${displayHour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")} ${period}`
        slots.push(timeStr)
      }
    }

    return slots.slice(0, 30) // Return first 30 slots
  }

  const timeSlots = generateTimeSlots()

  const handleRemoveDoctor = (doctorId: string) => {
    setFormData({
      ...formData,
      doctors: formData.doctors.filter((id) => id !== doctorId),
    })
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormSelect
          label="Department"
          required
          value={formData.department}
          onValueChange={(value) =>
            setFormData({ ...formData, department: value })
          }
          placeholder={
            isLoadingDepartments ? "Loading departments..." : "Select Department"
          }
          options={departmentOptions}
          disabled={isLoadingDepartments}
        />
        <DynamicSelect
          label="Doctor*"
          placeholder="Select Doctor"
          options={doctorOptions}
          value={formData.doctors}
          onChange={(value) =>
            setFormData({ ...formData, doctors: value as string[] })
          }
          multi={true}
          searchable={true}
        />
        <FormDate
          label="Date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          placeholder="Select Date"
        />
        <FormSelect
          label="Shift"
          value={formData.shift}
          onValueChange={(value) => setFormData({ ...formData, shift: value })}
          placeholder="Select Shift"
          options={shifts}
        />
      </div>

      {/* Selected Doctors Tags */}
      {selectedDoctorLabels.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedDoctorLabels.map((label, index) => {
            const doctorId = formData.doctors[index]
            return (
              <div
                key={doctorId}
                className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
              >
                <span>{label}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveDoctor(doctorId)}
                  className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )
          })}
        </div>
      )}

      {/* Multi-Doctor Schedule Grid */}
      {formData.doctors.length > 0 && formData.date && formData.shift && (
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-800">Available Slots</h3>
          
          {isLoadingSlots && (
            <div className="text-sm text-gray-500 py-4">Loading slots...</div>
          )}
          
          {slotsError && !isLoadingSlots && (
            <div className="text-sm text-red-500 py-4">{slotsError}</div>
          )}
          
          {!isLoadingSlots && !slotsError && (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              {/* Doctor Headers */}
              <div className="bg-[#0B84FF] text-white p-4 flex gap-4 overflow-x-auto">
                {formData.doctors.map((doctorId) => {
                  const doctor = doctorOptions.find((d) => d.value === doctorId)
                  return (
                    <div
                      key={doctorId}
                      className="min-w-[200px] font-semibold text-sm"
                    >
                      {doctor?.label || "Unknown Doctor"}
                    </div>
                  )
                })}
              </div>

              {/* Schedule Grid */}
              <div className="overflow-x-auto">
                <div className="flex gap-4 p-4">
                  {formData.doctors.map((doctorId) => {
                    const slots = slotsByDoctor[doctorId] || []
                    return (
                      <div
                        key={doctorId}
                        className="min-w-[200px] space-y-2"
                      >
                        {timeSlots.map((timeSlot, idx) => {
                          // Check if this time slot has an available slot
                          const hasSlot = slots.some((slot) => {
                            const slotTime = new Date(slot.startTime)
                            const slotHour = slotTime.getHours()
                            const slotMinute = slotTime.getMinutes()
                            const [hour, minute, period] = timeSlot.split(/[: ]/)
                            let expectedHour = parseInt(hour)
                            if (period === "PM" && expectedHour !== 12) {
                              expectedHour += 12
                            } else if (period === "AM" && expectedHour === 12) {
                              expectedHour = 0
                            }
                            return (
                              slotHour === expectedHour &&
                              slotMinute === parseInt(minute)
                            )
                          })

                          return (
                            <div
                              key={idx}
                              className={cn(
                                "p-3 rounded-lg border text-xs",
                                hasSlot
                                  ? "bg-[#ECF3FF] border-blue-200 cursor-pointer hover:bg-blue-100"
                                  : "bg-gray-50 border-gray-200"
                              )}
                              onClick={() => {
                                if (hasSlot) {
                                  onSlotSelect(`${doctorId}-${timeSlot}`)
                                }
                              }}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-medium">{timeSlot}</span>
                                {hasSlot && (
                                  <div className="flex gap-1">
                                    <button className="text-red-500 hover:text-red-700">
                                      <X className="h-3 w-3" />
                                    </button>
                                    <button className="text-blue-500 hover:text-blue-700">
                                      <span className="text-xs">+</span>
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Visiting Purpose */}
      <FormInput
        label="Visiting Purpose"
        value={formData.visitingPurpose}
        onChange={(e) =>
          setFormData({ ...formData, visitingPurpose: e.target.value })
        }
        placeholder="Enter visiting purpose"
      />
    </div>
  )
}

