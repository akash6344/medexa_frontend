// app/doctor-dashboard/view-all/page.tsx
"use client"

import { useEffect, useState, useMemo, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"

import { DynamicTabs } from "@/components/common/dynamic-tabs-props"
import { getAppointments } from "./_components/api"
import AppointmentGrid from "./_components/AppointmentGrid"
import { DOCTOR_DEFAULT_TAB, DoctorTabKeys, DoctorTabs } from "@/lib/routes"

// Extract list of allowed tab keys for validation
// const allowedTabKeys = DoctorTabs.map((t) => t.key);

function ViewAllAppointmentsPageContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  let initialTab = searchParams.get("tab") || "all"

  // ❗ Validate query param → Fix invalid tabs
  if (!DoctorTabKeys.includes(initialTab)) {
    router.replace(`?tab=${DOCTOR_DEFAULT_TAB}`)
    initialTab = DOCTOR_DEFAULT_TAB
  }

  const [activeTab, setActiveTab] = useState<string>(initialTab)
  const [loading, setLoading] = useState(true)
  const [rows, setRows] = useState<any[]>([])

  // Fetch once
  useEffect(() => {
    setLoading(true)
    getAppointments().then((d) => {
      setRows(d)
      setLoading(false)
    })
  }, [])

  // Handle tab change (with loading)
  const handleTabChange = (k: string) => {
    setLoading(true) // ← start loader immediately
    setActiveTab(k)
    router.replace(`?tab=${k}`)

    // Optional: small delay to show loading UX
    setTimeout(() => {
      setLoading(false)
    }, 300) // You can increase/decrease this
  }

  // Filtered list (memoized)
  const filtered = useMemo(() => {
    if (activeTab === DOCTOR_DEFAULT_TAB) return rows
    return rows.filter((r) =>
      r.type?.toLowerCase().includes(activeTab.toLowerCase())
    )
  }, [activeTab, rows])

  return (
    <div className="min-h-screen p-6">
      <div className="w-full mx-auto">
        {/* Tabs */}
        <div className="mb-6">
          <DynamicTabs
            tabs={DoctorTabs}
            defaultTab={initialTab}
            onChange={handleTabChange}
          />
        </div>

        {/* Grid with loading */}
        <AppointmentGrid items={filtered} loading={loading} />
      </div>
    </div>
  )
}

export default function ViewAllAppointmentsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ViewAllAppointmentsPageContent />
    </Suspense>
  )
}

