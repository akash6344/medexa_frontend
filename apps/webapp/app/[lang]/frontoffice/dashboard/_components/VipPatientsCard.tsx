// app/doctor-dashboard/components/VipPatientsCard.tsx
"use client";

import { useEffect, useState } from "react";
import { getVipPatients } from "./api";
import { DashboardSectionCard } from "./ui/DashboardSectionCard";
import { VipPatientItem } from "./VIP/VipPatientItem";
import { SkeletonBlock } from "./ui/SkeletonBlock";
import Link from "next/link";
import { VipCrownBadge } from "@/components/common/pasient-card/vip-crown-badge";
import { SectionTitle } from "./ui/SectionTitle";
import { VipPatientSkeleton } from "./VIP/VipPatientSkeleton";
import { buildUrl, DoctorTabs, ROUTES } from "@/lib/routes";
import { ViewAllLink } from "./ui/ViewAllLink";

export default function VipPatientsCard() {
    const [loading, setLoading] = useState(true);
    const [items, setItems] = useState<any[]>([]);

    useEffect(() => {
        getVipPatients().then((d) => {
            setItems(d);
            setLoading(false);
        });
    }, []);

    return (
        <DashboardSectionCard>
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                    <VipCrownBadge size={14} />   {/* HEADER crown */}
                    <SectionTitle as="h4">VIP Patients</SectionTitle>
                </div>


                {/* <Link href="/doctor-dashboard/vip-patients" className="text-sm text-[#0B84FF]">
                    View All
                </Link> */}
                <ViewAllLink href={buildUrl(ROUTES.FRONTOFFICE_VIEW_ALL, { tab: DoctorTabs[2]?.key })} />

            </div>

            {/* List */}
            <div className="space-y-2">
                {loading
                    ? [...Array(3)].map((_, i) => <VipPatientSkeleton key={i} />)
                    : items.map((p) => <VipPatientItem key={p.id} p={p} />)}
            </div>
        </DashboardSectionCard>
    );
}

