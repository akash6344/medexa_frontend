// app/doctor-dashboard/components/TodayOverviewCard.tsx
"use client";
import { useEffect, useState } from "react";
import { getTodayOverview } from "./api";
import { SkeletonBlock } from "./ui/SkeletonBlock";
import { DashboardSectionCard } from "./ui/DashboardSectionCard";
import { SectionTitle } from "./ui/SectionTitle";

export default function TodayOverviewCard() {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        getTodayOverview().then((d) => { setData(d); setLoading(false); });
    }, []);

    if (loading) return <SkeletonBlock rows={4} />;

    return (
        <DashboardSectionCard className="space-y-3">
            <SectionTitle as="h3">Today's Overview</SectionTitle>
            <div className="text-sm space-y-2">
                <div className="flex justify-between"><span>Total Appointments</span><span className="font-semibold">{data.total}</span></div>
                <div className="flex justify-between"><span>Completed</span><span className="font-semibold text-[#2CB470]">{data.completed}</span></div>
                <div className="flex justify-between"><span>Pending</span><span className="font-semibold text-[#F08F2B]">{data.pending}</span></div>
            </div>
        </DashboardSectionCard>
    );
}

