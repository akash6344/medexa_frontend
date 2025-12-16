"use client"

import { useParams, useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { PatientDetailsView } from "../_components/PatientDetailsView"
import { useQuery } from "@tanstack/react-query"
import {
  createPatientsApiClient,
  type Patient as ApiPatient,
} from "@/lib/api/patients"
import { toast } from "@workspace/ui/lib/sonner"

interface PatientDetail {
  id: string
  name: string
  patientId: string
  mrn: string
  cprNid: string
  dateOfBirth: string
  age: string
  gender: "Male" | "Female"
  bloodGroup: string
  maritalStatus: string
  nationality: string
  phone: string
  email: string
  address: string
  category: "VIP" | "Normal"
  status: "Active" | "Inactive"
  avatar?: string
}

// Helper function to calculate age from date of birth
function calculateAge(dob: string): string {
  const birthDate = new Date(dob)
  const today = new Date()
  let years = today.getFullYear() - birthDate.getFullYear()
  let months = today.getMonth() - birthDate.getMonth()
  let days = today.getDate() - birthDate.getDate()

  if (days < 0) {
    months--
    const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0)
    days += lastMonth.getDate()
  }

  if (months < 0) {
    years--
    months += 12
  }

  return `${years} Year${years !== 1 ? "s" : ""}, ${months} Month${months !== 1 ? "s" : ""}, ${days} Day${days !== 1 ? "s" : ""}`
}

// Transform API patient to PatientDetail format
function transformPatient(apiPatient: ApiPatient): PatientDetail {
  const fullName = `${apiPatient.first_name} ${apiPatient.last_name}`.trim()
  const age = calculateAge(apiPatient.dob)
  const address = [
    apiPatient.permanent_address,
    apiPatient.city,
    apiPatient.country?.name_en,
  ]
    .filter(Boolean)
    .join(", ")

  return {
    id: apiPatient.id,
    name: fullName,
    patientId: apiPatient.id,
    mrn: apiPatient.id, // Using ID as MRN, can be updated if API provides MRN
    cprNid: apiPatient.civil_id || "",
    dateOfBirth: apiPatient.dob,
    age,
    gender: apiPatient.gender as "Male" | "Female",
    bloodGroup: apiPatient.blood_group || "",
    maritalStatus: "", // Not available in API
    nationality: apiPatient.country?.name_en || "",
    phone: apiPatient.mobile_number || "",
    email: apiPatient.email || "",
    address,
    category: (apiPatient.category === "VIP" ? "VIP" : "Normal") as
      | "VIP"
      | "Normal",
    status: apiPatient.status === "active" ? "Active" : "Inactive",
    avatar: apiPatient.photo_url || undefined,
  }
}

export default function PatientDetailPage() {
  const { id, lang } = useParams<{ id: string; lang?: string }>()
  const router = useRouter()
  const patientApi = createPatientsApiClient({})

  const { data, isLoading, error } = useQuery({
    queryKey: ["patient", id],
    queryFn: async () => {
      if (!id) throw new Error("Patient ID is required")
      const response = await patientApi.getPatientById(id)
      return response.data
    },
    enabled: !!id,
  })

  if (isLoading) {
    return (
      <main className="min-h-screen w-full bg-gradient-to-br from-[#ECF3FF] to-[#D9FFFF]">
        <Header />
        <div className="p-5">
          <div className="bg-white p-5 rounded shadow">
            <div className="animate-pulse h-6 w-40 bg-gray-200 rounded mb-4" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-10 bg-gray-200 rounded" />
              ))}
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (error || !data?.data) {
    if (error) {
      toast.error("Failed to load patient details")
    }
    return (
      <main className="min-h-screen w-full bg-gradient-to-br from-[#ECF3FF] to-[#D9FFFF]">
        <Header />
        <div className="p-5">
          <div className="bg-white p-5 rounded shadow text-center">
            <p className="text-gray-600 mb-3">Patient not found</p>
            <button
              onClick={() => router.push(`/${lang || "en"}/patient`)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Back to Patients
            </button>
          </div>
        </div>
      </main>
    )
  }

  const patient = transformPatient(data.data)

  return <PatientDetailsView patient={patient} onBack={() => router.back()} />
}
