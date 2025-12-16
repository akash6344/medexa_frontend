"use client"

import { useState, useEffect, useRef } from "react"
import SearchInput from "@/components/common/search-input"
import { Button } from "@workspace/ui/components/button"
import { UserPlus, List, Loader2 } from "lucide-react"
import { PatientDetailsCard } from "./PatientDetailsCard"
import { useRouter, useParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import {
  createPatientsApiClient,
  type Patient as ApiPatient,
} from "@/lib/api/patients"
import {
  Command,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@workspace/ui/components/command"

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

interface PatientSearchPanelProps {
  selectedPatient: Patient | null
  onPatientSelect: (patient: Patient | null) => void
}

// Transform API patient to display format
function transformApiPatientToDisplay(apiPatient: ApiPatient): Patient {
  const fullName = `${apiPatient.first_name} ${apiPatient.last_name}`.trim()

  // Format address
  const addressParts = [
    apiPatient.permanent_address,
    apiPatient.city,
    apiPatient.country?.name_en,
  ].filter(Boolean)
  const formattedAddress = addressParts.join(", ")

  return {
    id: apiPatient.id,
    name: fullName,
    patientId: `PAT-${apiPatient.id}`,
    cprNid: apiPatient.civil_id || "",
    dateOfBirth: apiPatient.dob || "",
    gender: apiPatient.gender || "",
    bloodGroup: apiPatient.blood_group || "",
    maritalStatus: "N/A", // API doesn't provide this field
    nationality: apiPatient.country?.name_en || "",
    phone: apiPatient.mobile_number || "",
    email: apiPatient.email || "",
    address: formattedAddress,
    avatar: apiPatient.photo_url,
  }
}

export function PatientSearchPanel({
  selectedPatient,
  onPatientSelect,
}: PatientSearchPanelProps) {
  const router = useRouter()
  const params = useParams<{ lang?: string }>()
  const lang = params?.lang || "en"
  const [searchQuery, setSearchQuery] = useState("")
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("")
  const [showResults, setShowResults] = useState(false)
  const searchContainerRef = useRef<HTMLDivElement>(null)
  const patientApi = createPatientsApiClient({})

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery)
    }, 500)
    return () => clearTimeout(timer)
  }, [searchQuery])

  // Search patients using API
  const { data: searchResults, isLoading: isSearching } = useQuery({
    queryKey: ["patient-search-appointment", debouncedSearchQuery],
    queryFn: async () => {
      if (!debouncedSearchQuery || debouncedSearchQuery.length < 2) return null
      const response = await patientApi.getPatients({
        search: debouncedSearchQuery,
        limit: 10,
        status: "active",
      })
      return response.data
    },
    enabled: debouncedSearchQuery.length >= 2,
  })

  // Auto-select when only one result found
  useEffect(() => {
    if (searchResults?.data) {
      if (searchResults.data.length === 1) {
        const transformed = transformApiPatientToDisplay(searchResults.data[0])
        onPatientSelect(transformed)
        setShowResults(false)
      } else if (searchResults.data.length > 1) {
        // Multiple results - don't auto-select
        onPatientSelect(null)
        setShowResults(true)
      } else {
        // No results
        onPatientSelect(null)
        setShowResults(false)
      }
    } else if (!debouncedSearchQuery || debouncedSearchQuery.length < 2) {
      onPatientSelect(null)
      setShowResults(false)
    }
  }, [searchResults, debouncedSearchQuery, onPatientSelect])

  // Close results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setShowResults(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleAddPatient = () => {
    router.push(`/${lang}/patient/add-patient`)
  }

  const handleViewPatientList = () => {
    router.push(`/${lang}/patient`)
  }

  const handleSelectPatient = (apiPatient: ApiPatient) => {
    const transformed = transformApiPatientToDisplay(apiPatient)
    onPatientSelect(transformed)
    setShowResults(false)
    setSearchQuery("")
  }

  const transformedResults =
    searchResults?.data?.map(transformApiPatientToDisplay) || []

  return (
    <div className="space-y-4">
      {/* Search Section */}
      <div className="bg-white p-5 rounded-xl shadow-sm space-y-4">
        <div className="relative" ref={searchContainerRef}>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Search Patient
          </h2>
          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search Patient"
                width="100%"
              />

              {/* Search Results Dropdown */}
              {showResults && searchQuery.length >= 2 && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-hidden">
                  <Command>
                    <CommandList>
                      {isSearching ? (
                        <div className="flex items-center justify-center p-4">
                          <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                          <span className="ml-2 text-sm text-gray-500">
                            Searching...
                          </span>
                        </div>
                      ) : transformedResults.length === 0 ? (
                        <CommandEmpty>
                          <div className="p-4 text-center text-sm text-gray-500">
                            No patients found
                          </div>
                        </CommandEmpty>
                      ) : (
                        <CommandGroup>
                          {transformedResults.map((patient) => (
                            <CommandItem
                              key={patient.id}
                              onSelect={() => {
                                const apiPatient = searchResults?.data?.find(
                                  (p) => p.id === patient.id
                                )
                                if (apiPatient) {
                                  handleSelectPatient(apiPatient)
                                }
                              }}
                              className="cursor-pointer hover:bg-blue-50 px-3 py-2"
                            >
                              <div className="flex flex-col">
                                <span className="font-medium text-gray-800">
                                  {patient.name}
                                </span>
                                <span className="text-sm text-gray-500">
                                  {patient.patientId} •{" "}
                                  {patient.cprNid || "N/A"}
                                </span>
                              </div>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      )}
                    </CommandList>
                  </Command>
                </div>
              )}
            </div>
            <Button
              onClick={handleAddPatient}
              className="h-10 w-10 p-0 bg-green-600 hover:bg-green-700 rounded-lg"
            >
              <UserPlus className="h-5 w-5 text-white" />
            </Button>
            <Button
              onClick={handleViewPatientList}
              className="h-10 w-10 p-0 bg-blue-600 hover:bg-blue-700 rounded-lg"
            >
              <List className="h-5 w-5 text-white" />
            </Button>
          </div>
        </div>
      </div>

      {/* Patient Details Card */}
      {selectedPatient && <PatientDetailsCard patient={selectedPatient} />}
    </div>
  )
}
