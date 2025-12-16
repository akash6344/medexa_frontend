// app/doctor-dashboard/components/PatientTypesCard.tsx
"use client";
import { useEffect, useState } from "react";
import { getPatientTypes } from "./api";
import { SkeletonBlock } from "./ui/SkeletonBlock";
import { SectionTitle } from "./ui/SectionTitle";
import { DashboardSectionCard } from "./ui/DashboardSectionCard";

export default function PatientTypesCard() {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        getPatientTypes().then((d) => { setData(d); setLoading(false); });
    }, []);

    if (loading) return <SkeletonBlock rows={4} />;

    return (
        // <div className="bg-white p-4 rounded-xl shadow-sm border">
        //   <div className="text-sm font-semibold mb-3"></div>
        <DashboardSectionCard className="space-y-3">
            <SectionTitle as="h3">Patient Types </SectionTitle>
            <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                    <div>New Patients</div>
                    <div className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#EAF3FF] text-[#1167D5] font-semibold">{data.newCount}</div>
                </div>

                <div className="flex items-center justify-between">
                    <div>Follow-ups</div>
                    <div className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#F3E6FF] text-[#7B3BE6] font-semibold">{data.followUpCount}</div>
                </div>
            </div>
        </DashboardSectionCard>
    );
}

