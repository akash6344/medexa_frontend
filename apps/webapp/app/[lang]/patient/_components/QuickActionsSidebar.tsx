"use client";

import { CardBlock } from "@/components/common/pasient-card/card-block";
import { Button } from "@workspace/ui/components/button";
import {
  UserPlus,
  Calendar,
  FileText,
  Printer,
  Pencil,
  Users,
  Clock,
  Info,
  Link as LinkIcon,
} from "lucide-react";

interface QuickActionsSidebarProps {
  patientId: string;
}

export function QuickActionsSidebar({
  patientId,
}: QuickActionsSidebarProps) {
  // Mock data
  const activeProblems = [
    "Hypertension - Well controlled",
    "Dyslipidemia - On treatment",
    "Allergic Rhinitis - Seasonal",
  ];

  const allergies = [
    "Penicillin - Rash",
    "Sulfa Drugs - Stevens-Johnson",
    "Latex - Contact dermatitis",
  ];

  const ongoingMedications = [
    { name: "Amlodipine", dosage: "5mg once daily" },
    { name: "Atorvastatin", dosage: "20mg at bedtime" },
    { name: "Aspirin", dosage: "75mg once daily" },
  ];

  const quickActions = [
    { label: "Create New Visit", icon: UserPlus },
    { label: "Add Appointment", icon: Calendar },
    { label: "Open Billing", icon: FileText },
    { label: "Print ID Card", icon: Printer },
    { label: "Edit Details", icon: Pencil },
    { label: "Family Link", icon: Users },
  ];

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <CardBlock className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-800">Quick Actions</h3>
        </div>
        <div className="space-y-2">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Button
                key={index}
                variant="outline"
                className="w-full justify-start text-blue-600 border-blue-600 hover:bg-blue-50 flex items-center gap-2"
              >
                <Icon className="w-4 h-4" />
                {action.label}
              </Button>
            );
          })}
        </div>
      </CardBlock>

      {/* Active Problems */}
      <CardBlock className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <Info className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-800">Active Problems</h3>
        </div>
        <div className="space-y-2">
          {activeProblems.map((problem, index) => (
            <div
              key={index}
              className="p-2 bg-yellow-50 border border-yellow-200 rounded-md"
            >
              <p className="text-sm text-gray-800">{problem}</p>
            </div>
          ))}
        </div>
      </CardBlock>

      {/* Allergies */}
      <CardBlock className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <Info className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-800">Allergies</h3>
        </div>
        <div className="space-y-2">
          {allergies.map((allergy, index) => (
            <div
              key={index}
              className="p-2 bg-pink-50 border border-pink-200 rounded-md"
            >
              <p className="text-sm text-gray-800">{allergy}</p>
            </div>
          ))}
        </div>
      </CardBlock>

      {/* Ongoing Medications */}
      <CardBlock className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <LinkIcon className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-800">
            Ongoing Medications
          </h3>
        </div>
        <div className="space-y-3">
          {ongoingMedications.map((medication, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-md">
              <p className="text-sm font-medium text-gray-800">
                {medication.name}
              </p>
              <p className="text-xs text-gray-600">{medication.dosage}</p>
            </div>
          ))}
        </div>
      </CardBlock>
    </div>
  );
}

