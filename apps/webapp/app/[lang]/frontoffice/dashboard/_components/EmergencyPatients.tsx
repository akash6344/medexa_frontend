// app/doctor-dashboard/components/EmergencyPatients.tsx
"use client";

import { useEffect, useState } from "react";
import { getEmergencyPatients } from "./api";
import { EmergencyPatientSkeleton } from "./EmergencyPatient/EmergencyPatientSkeleton";
import { EmergencyPatientCard } from "./EmergencyPatient/EmergencyPatientCard";
import { DashboardSectionCard } from "./ui/DashboardSectionCard";
import Link from "next/link";
import { SectionTitle } from "./ui/SectionTitle";
import { ViewAllLink } from "./ui/ViewAllLink";
import { buildUrl, ROUTES } from "@/lib/routes";

export default function EmergencyPatients() {
    const [loading, setLoading] = useState(true);
    const [items, setItems] = useState<any[]>([]);

    useEffect(() => {
        getEmergencyPatients().then((d) => {
            setItems(d);
            setLoading(false);
        });
    }, []);

    return (
        <DashboardSectionCard>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                {/* <div className="text-base font-semibold">Emergency Patients</div> */}
                <SectionTitle as="h3">Emergency Patients</SectionTitle>

                {/* View All route */}
                {/* <Link
                    href="/doctor-dashboard/emergency-patients"
                    className="text-sm text-[#0B84FF] font-medium"
                >
                    View All
                </Link> */}
                {/* <ViewAllLink href={ROUTES.DOCTOR_VIEW_ALL + "?tab=emergency"} /> */}
                <ViewAllLink href={buildUrl(ROUTES.FRONTOFFICE_VIEW_ALL, { tab: "emergency" })} />

            </div>

            {/* List */}
            <div className="flex gap-4 overflow-x-auto pb-2">
                {loading
                    ? [...Array(3)].map((_, i) => <EmergencyPatientSkeleton key={i} />)
                    : items.map((p) => <EmergencyPatientCard key={p.id} p={p} />)}
            </div>
        </DashboardSectionCard>
    );
}

