"use client"

import { useState, useEffect, useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import { FormSelect } from "@/components/ui/form-select"
import { FormDate } from "@/components/ui/form-date"
import { FormInput } from "@/components/ui/form-input"
import { AvailableSlotGrid } from "../AvailableSlotGrid"
import { createSlotsApiClient } from "@/lib/api/slots"
import { createDepartmentApiClient } from "@/lib/api/administration/department"
import { getAuthToken } from "@/app/utils/onboarding"
import { getIdToken } from "@/app/utils/auth"
import { mapVisitPurposeToSlotVisitType } from "../../page"
import type { Slot } from "@/lib/api/slots"

interface TeleconsultationFormProps {
  selectedSlot: string | null
  onSlotSelect: (slot: string) => void
}

export function TeleconsultationForm({
  selectedSlot,
  onSlotSelect,
}: TeleconsultationFormProps) {
  const [formData, setFormData] = useState({
    department: "",
    doctor: "",
    communicationMode: "",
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

  const shifts = [
    { value: "Morning", label: "Morning" },
    { value: "Evening", label: "Evening" },
  ]

  const [slots, setSlots] = useState<Slot[]>([])
  const [isLoadingSlots, setIsLoadingSlots] = useState(false)
  const [slotsError, setSlotsError] = useState<string | null>(null)

  const slotsApiClient = createSlotsApiClient({})

  useEffect(() => {
    const fetchSlots = async () => {
      // Only fetch if all required fields are filled
      if (!formData.doctor || !formData.date || !formData.shift) {
        setSlots([])
        return
      }

      setIsLoadingSlots(true)
      setSlotsError(null)

      try {
        const slotVisitType = mapVisitPurposeToSlotVisitType("teleconsultation")
        if (!slotVisitType) {
          setSlots([])
          setIsLoadingSlots(false)
          return
        }

        // Format date to ISO string (YYYY-MM-DD)
        const dateObj = new Date(formData.date)
        const isoDate = dateObj.toISOString().split("T")[0]

        const response = await slotsApiClient.getSlots({
          doctorId: formData.doctor,
          startDate: isoDate,
          endDate: isoDate,
          slotVisitType,
          shift: formData.shift as "Morning" | "Evening",
          limit: 100,
        })

        setSlots(response.data.data)
      } catch (error) {
        console.error("Error fetching slots:", error)
        setSlotsError("Failed to load available slots")
        setSlots([])
      } finally {
        setIsLoadingSlots(false)
      }
    }

    fetchSlots()
  }, [formData.doctor, formData.date, formData.shift])

  const doctors = [
    { value: "doctor-1", label: "Dr. Rohan Mehta" },
    { value: "doctor-2", label: "Dr. Sarah Johnson" },
    { value: "doctor-3", label: "Dr. Maria Garcia" },
  ]

  const communicationModes = [
    { value: "video", label: "Video Call" },
    { value: "audio", label: "Audio Call" },
    { value: "chat", label: "Chat" },
  ]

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
        <FormSelect
          label="Doctor"
          required
          value={formData.doctor}
          onValueChange={(value) => setFormData({ ...formData, doctor: value })}
          placeholder="Select Procedure Type"
          options={doctors}
        />
        <FormSelect
          label="Communication Mode"
          value={formData.communicationMode}
          onValueChange={(value) =>
            setFormData({ ...formData, communicationMode: value })
          }
          placeholder="Select Communication Mode"
          options={communicationModes}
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

      {/* Available Slots */}
      <AvailableSlotGrid
        slots={slots}
        selectedSlot={selectedSlot}
        onSlotSelect={onSlotSelect}
        isLoading={isLoadingSlots}
        error={slotsError}
      />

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
