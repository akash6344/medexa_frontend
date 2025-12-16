"use client"

import { useRouter, useParams } from "next/navigation"
import { FormSelect } from "@/components/ui/form-select"
import { PatientVisitType, VisitPurpose } from "../page"

interface VisitTypeSelectorProps {
  patientVisitType: PatientVisitType | null
  visitPurpose: VisitPurpose | null
  onPatientVisitTypeChange: (value: PatientVisitType | null) => void
  onVisitPurposeChange: (value: VisitPurpose | null) => void
}

const patientVisitTypeOptions = [
  { value: "appointment", label: "Appointment" },
  { value: "walkin", label: "Walk In" },
]

const visitPurposeOptions = [
  { value: "doctor-consultation", label: "Doctor Consultation" },
  { value: "follow-up", label: "Follow Up Visit" },
  { value: "procedure", label: "Procedure Appointment" },
  { value: "teleconsultation", label: "Teleconsultation" },
  { value: "emergency", label: "◆ New Patient Emergency" },
  { value: "multi-doctor-appointment", label: "Multi Doctor Appointment" },
]

export function VisitTypeSelector({
  patientVisitType,
  visitPurpose,
  onPatientVisitTypeChange,
  onVisitPurposeChange,
}: VisitTypeSelectorProps) {
  const router = useRouter()
  const params = useParams<{ lang?: string }>()
  const lang = params?.lang || "en"

  const handlePatientVisitTypeChange = (value: string) => {
    if (value === "") {
      onPatientVisitTypeChange(null)
      // Clear visit purpose if emergency is not selected
      if (visitPurpose !== "emergency") {
        onVisitPurposeChange(null)
      }
    } else {
      onPatientVisitTypeChange(value as PatientVisitType)
      // Clear visit purpose if emergency was selected
      if (visitPurpose === "emergency") {
        onVisitPurposeChange(null)
      }
    }
  }

  const handleVisitPurposeChange = (value: string) => {
    if (value === "") {
      onVisitPurposeChange(null)
    } else {
      // Redirect to multi-doctor route if multi-doctor-appointment is selected
      if (value === "multi-doctor-appointment") {
        router.push(`/${lang}/appointment/multi-doctor`)
        return
      }
      onVisitPurposeChange(value as VisitPurpose)
      // Clear patient visit type if emergency is selected
      if (value === "emergency") {
        onPatientVisitTypeChange(null)
      }
    }
  }

  // Show Patient Visit Type dropdown only if emergency is not selected
  const showPatientVisitType = visitPurpose !== "emergency"

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {showPatientVisitType && (
        <FormSelect
          label="Patient Visit Type"
          value={patientVisitType || ""}
          onValueChange={handlePatientVisitTypeChange}
          placeholder="Select Patient Visit Type"
          options={patientVisitTypeOptions}
        />
      )}
      <FormSelect
        label="Visit Purpose/ Service Type"
        value={visitPurpose || ""}
        onValueChange={handleVisitPurposeChange}
        placeholder="Select Visit Purpose"
        options={visitPurposeOptions}
        disabled={showPatientVisitType && !patientVisitType}
      />
    </div>
  )
}

