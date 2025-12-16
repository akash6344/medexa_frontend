"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { PageHeader } from "@/components/common/page-header"
import { PatientSearchPanel } from "./_components/PatientSearchPanel"
import { VisitTypeSelector } from "./_components/VisitTypeSelector"
import { ProcedureAppointmentForm } from "./_components/forms/ProcedureAppointmentForm"
import { TeleconsultationForm } from "./_components/forms/TeleconsultationForm"
import { EmergencyForm } from "./_components/forms/EmergencyForm"
import { StandardAppointmentForm } from "./_components/forms/StandardAppointmentForm"
import { PricingSummary } from "./_components/PricingSummary"
import { CancelButton } from "@/components/common/cancel-button"
import Button from "@/components/ui/button"
import { FormRadio } from "@/components/ui/form-radio"
import { useRouter, useParams } from "next/navigation"
import type { SlotVisitType } from "@/lib/api/slots"

export type PatientVisitType = "appointment" | "walkin"
export type VisitPurpose =
  | "doctor-consultation"
  | "follow-up"
  | "procedure"
  | "teleconsultation"
  | "emergency"
  | "multi-doctor-appointment"

/**
 * Maps UI visit purpose types to API slotVisitType format
 */
export function mapVisitPurposeToSlotVisitType(
  visitPurpose: VisitPurpose | null
): SlotVisitType | undefined {
  if (!visitPurpose) return undefined

  const mapping: Record<VisitPurpose, SlotVisitType> = {
    "doctor-consultation": "doctor_consultation",
    "follow-up": "follow_up",
    procedure: "procedure_appointment",
    teleconsultation: "teleconsultation",
    emergency: "doctor_consultation", // Emergency uses doctor_consultation type
    "multi-doctor-appointment": "multi_doctor_appointment",
  }

  return mapping[visitPurpose]
}

interface Patient {
  id: string
  name: string
  patientId: string
  cprNid: string
  dateOfBirth: string
  gender: string
  bloodGroup: string
  maritalStatus: string
  nationality: string
  phone: string
  email: string
  address: string
  avatar?: string
}

interface LastVisit {
  referringDoctor: string
  lastVisitDate: string
  lastDiagnosis: string
  lastPrescription: string
}

export default function BookAppointmentPage() {
  const router = useRouter()
  const params = useParams<{ lang?: string }>()
  const lang = params?.lang || "en"

  const [patientType, setPatientType] = useState<"existing" | "unknown">("existing")
  const [patientVisitType, setPatientVisitType] = useState<PatientVisitType | null>("appointment")
  const [visitPurpose, setVisitPurpose] = useState<VisitPurpose | null>("doctor-consultation")
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleBookAppointment = async () => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    // TODO: Handle success/error
    router.push(`/${lang}/appointment`)
  }

  const handleCancel = () => {
    router.back()
  }

  const renderForm = () => {
    // Show form based on visit purpose
    if (!visitPurpose) {
      return null
    }

    switch (visitPurpose) {
      case "emergency":
        return <EmergencyForm />
      case "doctor-consultation":
      case "follow-up":
        return (
          <StandardAppointmentForm
            selectedSlot={selectedSlot}
            onSlotSelect={setSelectedSlot}
            visitPurpose={visitPurpose}
          />
        )
      case "procedure":
        return (
          <ProcedureAppointmentForm
            selectedSlot={selectedSlot}
            onSlotSelect={setSelectedSlot}
          />
        )
      case "teleconsultation":
        return (
          <TeleconsultationForm
            selectedSlot={selectedSlot}
            onSlotSelect={setSelectedSlot}
          />
        )
      default:
        return null
    }
  }

  const getPricingData = () => {
    // Pricing based on visit purpose
    if (!visitPurpose) {
      return { items: [], total: "0 AED" }
    }

    switch (visitPurpose) {
      case "emergency":
        return {
          items: [
            { label: "Emergency Fee", amount: "120 AED" },
            { label: "Registration Charge", amount: "120 AED" },
          ],
          total: "240 AED",
        }
      case "doctor-consultation":
        return {
          items: [
            { label: "Doctor Charge", amount: "120 AED" },
            { label: "IF new + File Registration Charge", amount: "120 AED" },
          ],
          total: "240 AED",
        }
      case "follow-up":
        return {
          items: [
            { label: "Follow-Up Consultation Charge", amount: "120 AED" },
            { label: "IF new + File Registration Charge", amount: "120 AED" },
          ],
          total: "240 AED",
        }
      case "procedure":
        return {
          items: [
            { label: "MRI Brain", amount: "120 AED" },
            { label: "Contrast Charge", amount: "120 AED" },
          ],
          total: "240 AED",
        }
      case "teleconsultation":
        return {
          items: [
            { label: "Teleconsultation Fee", amount: "120 AED" },
            { label: "Registration Charge", amount: "120 AED" },
          ],
          total: "240 AED",
        }
      default:
        return { items: [], total: "0 AED" }
    }
  }

  return (
    <main className="min-h-svh w-full">
      <Header />
      <div className="p-2 py-6 space-y-6 bg-gradient-to-br from-[#ECF3FF] to-[#D9FFFF] min-h-screen">
        <PageHeader title="Book New Appointment" />

        {/* Patient Type Radio Buttons */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center gap-6">
            <FormRadio
              label="Existing Patient"
              value="existing"
              checked={patientType === "existing"}
              onChange={(e) => {
                if (e.target.checked) {
                  setPatientType("existing")
                  setSelectedPatient(null)
                }
              }}
            />
            <FormRadio
              label="Unknown Patient"
              value="unknown"
              checked={patientType === "unknown"}
              onChange={(e) => {
                if (e.target.checked) {
                  setPatientType("unknown")
                  setSelectedPatient(null)
                }
              }}
            />
          </div>
        </div>

        <div className={`grid grid-cols-1 ${patientType === "existing" ? "lg:grid-cols-3" : "lg:grid-cols-1"} gap-6`}>
          {/* Left Panel - Patient Search (only shown for existing patients) */}
          {patientType === "existing" && (
            <div className="lg:col-span-1 space-y-4">
              <PatientSearchPanel
                selectedPatient={selectedPatient}
                onPatientSelect={setSelectedPatient}
              />
            </div>
          )}

          {/* Right Panel - Appointment Form */}
          <div className={`${patientType === "existing" ? "lg:col-span-2" : "lg:col-span-1"} space-y-6`}>
            <div className="bg-white p-6 rounded-xl shadow-sm space-y-6">
              {/* Visit Type Selector */}
              <VisitTypeSelector
                patientVisitType={patientVisitType}
                visitPurpose={visitPurpose}
                onPatientVisitTypeChange={setPatientVisitType}
                onVisitPurposeChange={setVisitPurpose}
              />

              {/* Dynamic Form Based on Visit Type */}
              {renderForm()}

              {/* Pricing Summary */}
              <PricingSummary data={getPricingData()} />

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                <CancelButton onClick={handleCancel} label="CANCEL" />
                <Button
                  onClick={handleBookAppointment}
                  disabled={
                    isSubmitting ||
                    (patientType === "existing" && !selectedPatient) ||
                    !visitPurpose
                  }
                >
                  {isSubmitting ? "BOOKING..." : "BOOK APPOINTMENT"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

