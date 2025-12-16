"use client"

import { useState, useEffect } from "react"
import { AppDialog } from "@/components/common/app-dialog"
import { FormInput } from "@/components/ui/form-input"
import { FormSelect } from "@/components/ui/form-select"
import Button from "@/components/ui/button"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { createPatientsApiClient, Patient } from "@/lib/api/patients"
import { toast } from "@workspace/ui/lib/sonner"
import { UserAvatar } from "@/components/common/pasient-card/user-avatar"
import { Send } from "lucide-react"

interface LinkFamilyDialogProps {
  open: boolean
  onClose: () => void
  patientId: string
}

const relationshipTypes = [
  { value: "father", label: "Father" },
  { value: "mother", label: "Mother" },
  { value: "spouse", label: "Spouse" },
  { value: "child", label: "Child" },
  { value: "sibling", label: "Sibling" },
  { value: "guardian", label: "Guardian" },
]

export function LinkFamilyDialog({
  open,
  onClose,
  patientId,
}: LinkFamilyDialogProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [relationshipType, setRelationshipType] = useState("")
  const queryClient = useQueryClient()
  const patientApi = createPatientsApiClient({})

  // Search for patients
  const { data: searchResults, isLoading: isSearching } = useQuery({
    queryKey: ["patient-search", searchQuery],
    queryFn: async () => {
      if (!searchQuery || searchQuery.length < 2) return null
      const response = await patientApi.getPatients({
        search: searchQuery,
        limit: 10,
        status: "active",
      })
      return response.data
    },
    enabled: searchQuery.length >= 2,
  })

  // When search results change, auto-select if only one result
  useEffect(() => {
    if (searchResults?.data && searchResults.data.length === 1) {
      setSelectedPatient(searchResults.data[0] ?? null)
    } else if (searchResults?.data && searchResults.data.length > 1) {
      // Multiple results - user needs to select
      setSelectedPatient(null)
    } else if (!searchQuery || searchQuery.length < 2) {
      setSelectedPatient(null)
    }
  }, [searchResults, searchQuery])

  // Link family member mutation
  const linkFamilyMutation = useMutation({
    mutationFn: async (payload: {
      family_member_id: string
      relationship_type: string
    }) => {
      const response = await patientApi.linkFamilyMember(patientId, payload)
      return response.data
    },
    onSuccess: () => {
      toast.success("Family member linked successfully")
      queryClient.invalidateQueries({ queryKey: ["patients"] })
      handleClose()
    },
    onError: (err: any) => {
      toast.error(
        err?.response?.data?.message || "Failed to link family member"
      )
    },
  })

  const handleClose = () => {
    setSearchQuery("")
    setSelectedPatient(null)
    setRelationshipType("")
    onClose()
  }

  const handleLinkFamily = () => {
    if (!selectedPatient) {
      toast.error("Please select a patient")
      return
    }
    if (!relationshipType) {
      toast.error("Please select a relationship type")
      return
    }
    linkFamilyMutation.mutate({
      family_member_id: selectedPatient.id,
      relationship_type: relationshipType,
    })
  }

  const getInitials = (firstName: string, lastName: string) => {
    const first = firstName?.[0] || ""
    const last = lastName?.[0] || ""
    return `${first}${last}`.toUpperCase()
  }

  const formatAddress = (patient: Patient) => {
    const parts = [
      patient.permanent_address,
      patient.city,
      patient.country?.name_en,
    ].filter(Boolean)
    return parts.join(", ")
  }

  return (
    <AppDialog
      open={open}
      onClose={handleClose}
      title="Link Family"
      maxWidth="md:max-w-2xl"
    >
      <div className="space-y-6">
        {/* Hint Text */}
        <p className="text-sm text-gray-600">
          Search Family Member NID/MRN Hospital ID
        </p>

        {/* Search Input */}
        <div className="space-y-2">
          <FormInput
            label="Search Patient"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Patient"
          />
          {isSearching && <p className="text-sm text-gray-500">Searching...</p>}
          {searchResults?.data &&
            searchResults.data.length === 0 &&
            searchQuery.length >= 2 && (
              <p className="text-sm text-red-500">No patients found</p>
            )}
          {searchResults?.data && searchResults.data.length > 1 && (
            <p className="text-sm text-yellow-600">
              Multiple patients found. Please refine your search.
            </p>
          )}
        </div>

        {/* Patient Details Card */}
        {selectedPatient && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
            <div className="flex items-start gap-4">
              <UserAvatar
                src={selectedPatient.photo_url || ""}
                alt={`${selectedPatient.first_name} ${selectedPatient.last_name}`}
                size={60}
                fallback={getInitials(
                  selectedPatient.first_name,
                  selectedPatient.last_name
                )}
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">
                  {selectedPatient.first_name} {selectedPatient.last_name}
                </h3>
                <p className="text-sm text-gray-500">
                  PAT-{selectedPatient.id}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">CPR/NID:</span>{" "}
                <span className="font-medium text-gray-800">
                  {selectedPatient.civil_id || "N/A"}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Date Of Birth:</span>{" "}
                <span className="font-medium text-gray-800">
                  {selectedPatient.dob || "N/A"}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Gender:</span>{" "}
                <span className="font-medium text-gray-800">
                  {selectedPatient.gender || "N/A"}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Blood Group:</span>{" "}
                <span className="font-medium text-gray-800">
                  {selectedPatient.blood_group || "N/A"}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Marital Status:</span>{" "}
                <span className="font-medium text-gray-800">N/A</span>
              </div>
              <div>
                <span className="text-gray-600">Nationality:</span>{" "}
                <span className="font-medium text-gray-800">
                  {selectedPatient.country?.name_en || "N/A"}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Phone:</span>{" "}
                <span className="font-medium text-gray-800">
                  {selectedPatient.mobile_number || "N/A"}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Email:</span>{" "}
                <span className="font-medium text-gray-800">
                  {selectedPatient.email || "N/A"}
                </span>
              </div>
              <div className="md:col-span-2">
                <span className="text-gray-600">Address:</span>{" "}
                <span className="font-medium text-gray-800">
                  {formatAddress(selectedPatient) || "N/A"}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Relationship Type */}
        {selectedPatient && (
          <div className="space-y-2">
            <FormSelect
              label="Relationship Type"
              value={relationshipType}
              onValueChange={setRelationshipType}
              placeholder="Select Relationship Type"
              options={relationshipTypes}
            />
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            className="text-blue-600 border-blue-500 hover:bg-blue-50"
          >
            CANCEL
          </Button>
          <Button
            type="button"
            onClick={handleLinkFamily}
            disabled={
              !selectedPatient ||
              !relationshipType ||
              linkFamilyMutation.isPending
            }
            className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            {linkFamilyMutation.isPending ? "Linking..." : "LINK FAMILY"}
          </Button>
        </div>
      </div>
    </AppDialog>
  )
}
