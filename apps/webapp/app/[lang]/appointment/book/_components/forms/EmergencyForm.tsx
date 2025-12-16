"use client"

import { useState, useEffect, useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import { FormSelect } from "@/components/ui/form-select"
import { FormInput } from "@/components/ui/form-input"
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import { Textarea } from "@workspace/ui/components/textarea"
import { createDepartmentApiClient } from "@/lib/api/administration/department"
import { getAuthToken } from "@/app/utils/onboarding"
import { getIdToken } from "@/app/utils/auth"

export function EmergencyForm() {
  const [patientType, setPatientType] = useState<"adult" | "child">("adult")
  const [formData, setFormData] = useState({
    department: "",
    fullName: "",
    gender: "",
    age: "",
    civilId: "",
    phone: "",
    modeOfArrival: "",
    erTeam: "Dr. Nithin Prasad, Nurse Ananya Rao",
    erRoom: "ER Bed 1",
    reasonForVisit: "",
    parentGuardianMRN: "",
    weight: "",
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

  const genders = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "other", label: "Other" },
  ]

  const modesOfArrival = [
    { value: "ambulance", label: "Ambulance" },
    { value: "walk-in", label: "Walk-in" },
    { value: "private-vehicle", label: "Private Vehicle" },
  ]

  const erTeams = [
    { value: "team-1", label: "Dr. Nithin Prasad, Nurse Ananya Rao" },
    { value: "team-2", label: "Dr. Sarah Johnson, Nurse Maria Garcia" },
  ]

  const erRooms = [
    { value: "bed-1", label: "ER Bed 1" },
    { value: "bed-2", label: "ER Bed 2" },
    { value: "bed-3", label: "ER Bed 3" },
  ]

  return (
    <div className="space-y-6">
      {/* Patient Type Toggle */}
      <div className="space-y-2">
        <label className="text-sm font-medium">
          Patient Type <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-3">
          <Button
            type="button"
            variant={patientType === "adult" ? "default" : "outline"}
            onClick={() => setPatientType("adult")}
            className={cn(
              "flex-1 h-10 rounded-lg font-medium transition-all",
              patientType === "adult"
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
            )}
          >
            Adult Emergency
          </Button>
          <Button
            type="button"
            variant={patientType === "child" ? "default" : "outline"}
            onClick={() => setPatientType("child")}
            className={cn(
              "flex-1 h-10 rounded-lg font-medium transition-all",
              patientType === "child"
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
            )}
          >
            Child Emergency
          </Button>
        </div>
      </div>

      {/* Patient Personal Details */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left Column */}
          <div className="space-y-4">
            <FormSelect
              label="Department"
              required
              value={formData.department}
              onValueChange={(value) =>
                setFormData({ ...formData, department: value })
              }
              placeholder={
                isLoadingDepartments
                  ? "Loading departments..."
                  : "Select Department"
              }
              options={departmentOptions}
              disabled={isLoadingDepartments}
            />
            <FormInput
              label="Full Name"
              required
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              placeholder="Enter Full Name *"
            />
            <FormInput
              label="Age"
              required
              value={formData.age}
              onChange={(e) =>
                setFormData({ ...formData, age: e.target.value })
              }
              placeholder="Enter Age *"
            />
            <FormInput
              label="Phone number"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder="Enter Phone number"
            />
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <FormSelect
              label="Gender"
              required
              value={formData.gender}
              onValueChange={(value) =>
                setFormData({ ...formData, gender: value })
              }
              placeholder="Select Gender"
              options={genders}
            />
            <FormInput
              label="Civil ID"
              value={formData.civilId}
              onChange={(e) =>
                setFormData({ ...formData, civilId: e.target.value })
              }
              placeholder="Enter Civil ID"
            />
            <FormSelect
              label="Mode of Arrival"
              required
              value={formData.modeOfArrival}
              onValueChange={(value) =>
                setFormData({ ...formData, modeOfArrival: value })
              }
              placeholder="Select Mode of Arrival"
              options={modesOfArrival}
            />
          </div>
        </div>
      </div>

      {/* ER Assignment */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormSelect
            label="Assign ER Team"
            value={formData.erTeam}
            onValueChange={(value) =>
              setFormData({ ...formData, erTeam: value })
            }
            options={erTeams}
          />
          <FormSelect
            label="ER Room"
            value={formData.erRoom}
            onValueChange={(value) =>
              setFormData({ ...formData, erRoom: value })
            }
            options={erRooms}
          />
        </div>
      </div>

      {/* Pediatric Emergency Details */}
      {patientType === "child" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">P</span>
            </div>
            <h3 className="text-sm font-semibold text-red-600">
              Pediatric Emergency Details
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput
              label="Parent/Guardian MRN (if registered)"
              value={formData.parentGuardianMRN}
              onChange={(e) =>
                setFormData({ ...formData, parentGuardianMRN: e.target.value })
              }
              placeholder="Enter Parent/Guardian"
              className="!border-red-300 focus-visible:!border-red-400 focus-visible:!ring-red-400/50"
            />
            <FormInput
              label="Weight (kg) - for medication dosing"
              value={formData.weight}
              onChange={(e) =>
                setFormData({ ...formData, weight: e.target.value })
              }
              placeholder="Enter Weight (kg)"
              className="!border-red-300 focus-visible:!border-red-400 focus-visible:!ring-red-400/50"
            />
          </div>
        </div>
      )}

      {/* Reason for ER Visit */}
      <div className="space-y-2">
        <label className="text-sm font-medium">
          Reason for ER Visit <span className="text-red-500">*</span>
        </label>
        <Textarea
          value={formData.reasonForVisit}
          onChange={(e) =>
            setFormData({ ...formData, reasonForVisit: e.target.value })
          }
          className="min-h-[100px] resize-none"
          placeholder="Enter reason for ER visit..."
        />
      </div>
    </div>
  )
}
