"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Button } from "@workspace/ui/components/button";
import { ArrowLeft, MoreVertical } from "lucide-react";
import { UserAvatar } from "@/components/common/pasient-card/user-avatar";
import { CardBlock } from "@/components/common/pasient-card/card-block";
import TabSwitcher from "@/components/common/tab-switcher-menu";
import { QuickActionsSidebar } from "./QuickActionsSidebar";
import { OverviewTab } from "./tabs/OverviewTab";
import { VisitsTab } from "./tabs/VisitsTab";
import { BillingTab } from "./tabs/BillingTab";
import { LabResultsTab } from "./tabs/LabResultsTab";
import { RadiologyTab } from "./tabs/RadiologyTab";
import { MedicationsTab } from "./tabs/MedicationsTab";
import { AllergiesTab } from "./tabs/AllergiesTab";
import { DocumentsTab } from "./tabs/DocumentsTab";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Phone, Mail, MapPin } from "lucide-react";

interface PatientDetail {
  id: string;
  name: string;
  patientId: string;
  mrn: string;
  cprNid: string;
  dateOfBirth: string;
  age: string;
  gender: "Male" | "Female";
  bloodGroup: string;
  maritalStatus: string;
  nationality: string;
  phone: string;
  email: string;
  address: string;
  category: "VIP" | "Normal";
  status: "Active" | "Inactive";
  avatar?: string;
}

interface PatientDetailsViewProps {
  patient: PatientDetail;
  onBack: () => void;
}

const tabs = [
  { label: "Overview", value: "overview" },
  { label: "Visits / Encounters", value: "visits" },
  { label: "Billing / Invoices", value: "billing" },
  { label: "Lab Results", value: "lab-results" },
  { label: "Radiology Reports", value: "radiology" },
  { label: "Medications", value: "medications" },
  { label: "Allergies & Problems", value: "allergies" },
  { label: "Documents", value: "documents" },
];

export function PatientDetailsView({
  patient,
  onBack,
}: PatientDetailsViewProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const getInitials = (name: string) => {
    const parts = name.split(" ").filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0]?.[0] || ""}${parts[parts.length - 1]?.[0] || ""}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab patientId={patient.id} />;
      case "visits":
        return <VisitsTab patientId={patient.id} />;
      case "billing":
        return <BillingTab patientId={patient.id} />;
      case "lab-results":
        return <LabResultsTab patientId={patient.id} />;
      case "radiology":
        return <RadiologyTab patientId={patient.id} />;
      case "medications":
        return <MedicationsTab patientId={patient.id} />;
      case "allergies":
        return <AllergiesTab patientId={patient.id} />;
      case "documents":
        return <DocumentsTab patientId={patient.id} />;
      default:
        return <OverviewTab patientId={patient.id} />;
    }
  };

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-[#ECF3FF] to-[#D9FFFF]">
      <Header />
      <div className="p-5 space-y-6">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            className="flex items-center gap-2 bg-[#EAF3FF] text-[#1B4DB1] font-medium px-3 py-1 rounded-md hover:bg-[#d9e8ff]"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4" />
            Patient Details
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-[#0094FF] text-white rounded-full px-6 py-1.5 hover:bg-[#007BE0] flex items-center gap-2">
                Action
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-32 rounded-md border border-gray-200 shadow-md">
              <DropdownMenuItem
                className="bg-green-500 text-white text-sm font-medium cursor-pointer hover:bg-green-600"
                onClick={() => console.log("Edit clicked")}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-sm cursor-pointer hover:bg-gray-100"
                onClick={() => console.log("Delete clicked")}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Patient Info Card */}
        <CardBlock className="p-5">
          <div className="flex items-start gap-4 mb-4">
            <UserAvatar
              src={patient.avatar || ""}
              alt={patient.name}
              size={80}
              fallback={getInitials(patient.name)}
            />
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-800">
                {patient.name}
              </h2>
              <p className="text-sm text-gray-500">MRN -{patient.mrn}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-600">CPR/NID:</span>{" "}
              <span className="font-medium text-gray-800">{patient.cprNid}</span>
            </div>
            <div>
              <span className="text-gray-600">Date Of Birth:</span>{" "}
              <span className="font-medium text-gray-800">
                {patient.dateOfBirth}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Gender:</span>{" "}
              <span className="font-medium text-gray-800">{patient.gender}</span>
            </div>
            <div>
              <span className="text-gray-600">Blood Group:</span>{" "}
              <span className="font-medium text-gray-800">
                {patient.bloodGroup}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Marital Status:</span>{" "}
              <span className="font-medium text-gray-800">
                {patient.maritalStatus}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Nationality:</span>{" "}
              <span className="font-medium text-gray-800">
                {patient.nationality}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">Phone:</span>{" "}
              <span className="font-medium text-gray-800">{patient.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">Email:</span>{" "}
              <span className="font-medium text-gray-800">{patient.email}</span>
            </div>
            <div className="md:col-span-2 lg:col-span-4 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
              <span className="text-gray-600">Address:</span>{" "}
              <span className="font-medium text-gray-800">{patient.address}</span>
            </div>
          </div>
        </CardBlock>

        {/* Tabs */}
        <div className="mb-4">
          <TabSwitcher
            active={activeTab}
            items={tabs}
            onChange={setActiveTab}
          />
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">{renderTabContent()}</div>

          {/* Right Column - Quick Actions Sidebar */}
          <div className="lg:col-span-1">
            <QuickActionsSidebar patientId={patient.id} />
          </div>
        </div>
      </div>
    </main>
  );
}

