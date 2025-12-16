"use client"

import { useState, useEffect, useMemo } from "react"
import { Header } from "@/components/header"
import { PageHeader } from "@/components/common/page-header"

import { DataTable } from "@/components/common/data-table"
import SearchInput from "@/components/common/search-input"
import NewButton from "@/components/common/new-button"
import { DynamicTabs } from "@/components/common/dynamic-tabs-props"
import { Button } from "@workspace/ui/components/button"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"
import { SlidersHorizontal, ChevronsUpDown, MoreVertical } from "lucide-react"
import { useRouter, useParams } from "next/navigation"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import {
  createPatientsApiClient,
  type Patient as ApiPatient,
} from "@/lib/api/patients"

interface Patient {
  id: string
  name: string
  patientId: string
  dateOfBirth: string
  age: string
  phone: string
  email: string
  gender: "Male" | "Female"
  category: "VIP" | "Normal"
  status: "Active" | "Inactive"
}

// Helper function to calculate age from date of birth
function calculateAge(dob: string): string {
  if (!dob) return "N/A"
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

// Transform API patient to display format
function transformApiPatientToDisplay(apiPatient: ApiPatient): Patient {
  const fullName = `${apiPatient.first_name} ${apiPatient.last_name}`.trim()
  const age = calculateAge(apiPatient.dob)

  return {
    id: apiPatient.id,
    name: fullName,
    patientId: apiPatient.id, // Using ID as patientId, can be updated if API provides patientId
    dateOfBirth: apiPatient.dob,
    age,
    phone: apiPatient.mobile_number || "",
    email: apiPatient.email || "",
    gender: (apiPatient.gender === "Male" || apiPatient.gender === "Female"
      ? apiPatient.gender
      : "Male") as "Male" | "Female",
    category: (apiPatient.category === "VIP" ? "VIP" : "Normal") as
      | "VIP"
      | "Normal",
    status: apiPatient.status === "active" ? "Active" : "Inactive",
  }
}

export default function ManagePatientsPage() {
  const router = useRouter()
  const params = useParams<{ lang?: string }>()
  const lang = params?.lang || "en"
  const queryClient = useQueryClient()
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [activeTab, setActiveTab] = useState("registered")
  const [page, setPage] = useState(1)
  const [limit] = useState(50)

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1) // Reset to first page when search changes
    }, 500)

    return () => clearTimeout(timer)
  }, [search])

  // Create API client
  const patientApi = createPatientsApiClient({})

  // Fetch patients from API
  const { data, isLoading, error } = useQuery({
    queryKey: ["patients", activeTab, debouncedSearch, page, limit],
    queryFn: async () => {
      const params: {
        page?: number
        limit?: number
        status?: string
        search?: string
      } = {
        page,
        limit,
      }

      // Set status based on tab
      if (activeTab === "registered") {
        params.status = "active"
      } else if (activeTab === "incomplete") {
        // For incomplete, we might need to fetch all and filter client-side
        // or the API might support a specific status/flag
        // For now, fetching all patients
      }

      // Add search if provided
      if (debouncedSearch) {
        params.search = debouncedSearch
      }

      const response = await patientApi.getPatients(params)
      return response.data
    },
  })

  // Transform API patients to display format
  const patients = useMemo(() => {
    if (!data?.data) return []
    return data.data.map(transformApiPatientToDisplay)
  }, [data])

  // Filter incomplete patients (patients with missing required fields)
  const filteredPatients = useMemo(() => {
    if (activeTab === "incomplete") {
      return patients.filter((patient) => {
        // Consider a patient incomplete if they're missing critical fields
        return (
          !patient.name ||
          !patient.dateOfBirth ||
          !patient.phone ||
          !patient.email
        )
      })
    }
    return patients
  }, [patients, activeTab])

  const loading = isLoading

  // Get initials for avatar fallback
  const getInitials = (name: string) => {
    const parts = name.split(" ").filter(Boolean)
    if (parts.length >= 2) {
      const first = parts[0]?.[0] || ""
      const last = parts[parts.length - 1]?.[0] || ""
      return `${first}${last}`.toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }

  const tabs = [
    { key: "registered", label: "Registered Patient" },
    { key: "incomplete", label: "Incomplete" },
  ]

  const quickActions = [
    { label: "Import Excel", onClick: () => console.log("Import Excel") },
    { label: "Export Excel", onClick: () => console.log("Export Excel") },
    {
      label: "Bulk Add Patient",
      onClick: () => console.log("Bulk Add Patient"),
    },
  ]

  const columns = [
    {
      key: "patient",
      label: "Patient",
      render: (row: Patient) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={undefined} alt={row.name} />
            <AvatarFallback className="bg-blue-100 text-blue-700 text-sm font-medium">
              {getInitials(row.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium text-gray-800">{row.name}</span>
            <span className="text-sm text-gray-500">{row.patientId}</span>
          </div>
        </div>
      ),
      className: "min-w-[200px]",
    },
    {
      key: "dob",
      label: "Dob",
      render: (row: Patient) => (
        <span className="text-gray-700">{row.age}</span>
      ),
    },
    {
      key: "phone",
      label: "Phone",
      render: (row: Patient) => (
        <span className="text-gray-700">{row.phone}</span>
      ),
    },
    {
      key: "email",
      label: "Email",
      render: (row: Patient) => (
        <span className="text-gray-700">{row.email}</span>
      ),
    },
    {
      key: "gender",
      label: "Gender",
      render: (row: Patient) => (
        <span className="text-gray-700">{row.gender}</span>
      ),
    },
    {
      key: "category",
      label: "Category",
      render: (row: Patient) => (
        <span className="text-gray-700">{row.category}</span>
      ),
    },
    {
      key: "action",
      label: "Action",
      render: (row: Patient) => (
        <div className="flex items-center gap-2">
          <span className="text-green-600 font-medium">{row.status}</span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-gray-100 text-gray-600"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => router.push(`/${lang}/patient/${row.id}`)}
              >
                View
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => router.push(`/${lang}/patient/${row.id}/edit`)}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={async () => {
                  if (
                    confirm("Are you sure you want to delete this patient?")
                  ) {
                    try {
                      await patientApi.deletePatient(row.id)
                      // Invalidate and refetch patients after deletion
                      queryClient.invalidateQueries({ queryKey: ["patients"] })
                    } catch (error) {
                      console.error("Failed to delete patient:", error)
                      alert("Failed to delete patient. Please try again.")
                    }
                  }
                }}
                className="text-red-600"
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
      className: "text-center w-[120px]",
    },
  ]

  return (
    <main className="min-h-svh w-full">
      <Header />
      <div className="p-2 py-6 space-y-8 bg-gradient-to-br from-[#ECF3FF] to-[#D9FFFF] min-h-screen">
        <PageHeader title="Manage Patients" />

        <div className="bg-white p-5 rounded-md shadow-sm space-y-4">
          {/* Tabs & Actions */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Tabs */}
            <div className="flex-shrink-0">
              <DynamicTabs
                tabs={tabs}
                defaultTab="registered"
                onChange={(tabKey) => setActiveTab(tabKey)}
              />
            </div>

            {/* Right aligned actions */}
            <div className="flex items-center gap-3 flex-wrap justify-end">
              <Button
                onClick={() => console.log("Filter")}
                variant="outline"
                className="flex items-center gap-2 border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <SlidersHorizontal className="w-5 h-5" />
                <span>Filter</span>
              </Button>
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search"
              />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="rounded-full bg-white border border-blue-200 text-gray-600 font-medium px-4 py-2 flex items-center gap-1 hover:bg-blue-50 hover:border-blue-300 transition-all"
                  >
                    Quick
                    <ChevronsUpDown className="w-4 h-4 text-[#0056D2]" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="mt-2 min-w-[180px] rounded-md border border-[#CFE7FF] bg-gradient-to-b from-[#ECFBFF] to-[#E8F6FF] shadow-sm p-1 space-y-1"
                >
                  {quickActions.map((item, index) => (
                    <DropdownMenuItem
                      key={index}
                      onClick={item.onClick}
                      className="text-sm font-medium text-gray-700 rounded-md px-3 py-2 bg-white data-[highlighted]:bg-[#28B469] data-[highlighted]:text-white transition-colors"
                    >
                      {item.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <NewButton
                handleClick={() => router.push(`/${lang}/patient/add-patient`)}
                name="New Patient"
              />
            </div>
          </div>

          {/* Table */}
          <div className="mt-2">
            <DataTable
              columns={columns}
              data={filteredPatients}
              loading={loading}
              error={
                error ? "Failed to load patients. Please try again." : null
              }
              striped
            />
          </div>
        </div>
      </div>
    </main>
  )
}
