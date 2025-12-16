"use client";

import { useEffect, useState } from "react";
import { getAppointments } from "./api";
import { AppointmentTableRow } from "./Appointment/AppointmentTableRow";
import { AppointmentTableSkeleton } from "./Appointment/AppointmentTableSkeleton";
import { DynamicTabs } from "./ui/DynamicTabs";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@workspace/ui/components/table";
import { DashboardSectionCard } from "./ui/DashboardSectionCard";
import { ViewAllLink } from "./ui/ViewAllLink";
import { buildUrl, DOCTOR_DEFAULT_TAB, DoctorHomeTabKeys, DoctorHomeTabs, ROUTES } from "@/lib/routes";

export default function AppointmentTable() {
    const [loading, setLoading] = useState(true);
    const [rows, setRows] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState(DOCTOR_DEFAULT_TAB);

    useEffect(() => {
        getAppointments().then((d) => {
            setRows(d);
            setLoading(false);
        });
    }, []);

    if (loading) return <AppointmentTableSkeleton />;

    // dynamic filtering
    const filteredRows =
        activeTab === DOCTOR_DEFAULT_TAB
            ? rows
            : activeTab === DoctorHomeTabKeys[1]
                ? rows.filter((r) => r.type.toLowerCase().includes(DoctorHomeTabKeys[1]))
                : rows.filter((r) => r.type.toLowerCase().includes(DoctorHomeTabKeys[2]));

    return (
        // <div className="bg-white p-4 rounded-xl shadow-sm border ">
        <DashboardSectionCard className="mt-6">

            {/* Header Tabs */}
            <div className="flex justify-between items-center mb-4">
                <DynamicTabs
                    // tabs={[
                    //     { key: "all", label: "All Appointments" },
                    //     { key: "vip", label: "VIP Patients" },
                    //     { key: "follow", label: "Follow Up Patients" },
                    // ]}
                    tabs={DoctorHomeTabs}
                    defaultTab={DOCTOR_DEFAULT_TAB}
                    onChange={(key) => setActiveTab(key)}
                />

                {/* <div className="text-sm text-[#0B84FF] cursor-pointer">
                    View All
                </div> */}
                {/* <ViewAllLink href="/doctor-dashboard/emergency-patients" /> */}
                <ViewAllLink href={buildUrl(ROUTES.FRONTOFFICE_VIEW_ALL, { tab: activeTab })} />

            </div>

            {/* Table */}
            <Table>
                <TableHeader>
                    <TableRow className="text-gray-500">
                        <TableHead>Token</TableHead>
                        <TableHead>Patient</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Diagnosis</TableHead>
                        <TableHead>Types</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {filteredRows.map((r, idx) => (
                        <AppointmentTableRow key={r.id} r={r} idx={idx} />
                    ))}
                </TableBody>
            </Table>
        </DashboardSectionCard>
    );
}

