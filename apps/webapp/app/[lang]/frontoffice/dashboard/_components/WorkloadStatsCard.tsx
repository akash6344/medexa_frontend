// app/doctor-dashboard/components/WorkloadStatsCard.tsx
"use client";
import { useEffect, useState } from "react";
import { getWorkloadStats } from "./api";
import { SkeletonBlock } from "./ui/SkeletonBlock";
import { SectionTitle } from "./ui/SectionTitle";
import { DashboardSectionCard } from "./ui/DashboardSectionCard";

export default function WorkloadStatsCard() {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        getWorkloadStats().then((d) => { setData(d); setLoading(false); });
    }, []);

    if (loading) return <SkeletonBlock rows={4} />;

    return (
        // <div className="bg-white p-4 rounded-xl shadow-sm border">
        //   <div className="text-sm font-semibold mb-3"></div>
        <DashboardSectionCard className="space-y-3">
            <SectionTitle as="h3">Workload Stats </SectionTitle>
            <div className="space-y-3 text-sm">
                <div className="flex justify-between"><div>Pending Results</div><div className="font-semibold border rounded px-2 py-1 text-xs">{data.pendingResults}</div></div>
                <div className="flex justify-between"><div>Prescriptions Issued</div><div className="font-semibold border rounded px-2 py-1 text-xs">{data.prescriptionsIssued}</div></div>
            </div>
        </DashboardSectionCard>
    );
}

