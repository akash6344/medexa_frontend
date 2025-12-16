"use client";

import { CardBlock } from "@/components/common/pasient-card/card-block";
import { Button } from "@workspace/ui/components/button";
import { Plus } from "lucide-react";

interface VisitsTabProps {
  patientId: string;
}

interface Visit {
  visitType: string;
  date: string;
  doctor: string;
  diagnosis: string;
  status: "Active" | "Completed";
}

export function VisitsTab({ patientId }: VisitsTabProps) {
  // Mock data
  const visits: Visit[] = [
    {
      visitType: "OPD Visit",
      date: "2025-11-19",
      doctor: "Dr. Mohammed Hassan",
      diagnosis: "Hypertension",
      status: "Active",
    },
    {
      visitType: "OPD Visit",
      date: "2025-11-19",
      doctor: "Dr. Mohammed Hassan",
      diagnosis: "Hypertension",
      status: "Completed",
    },
    {
      visitType: "IPD",
      date: "2025-11-19",
      doctor: "Dr. Mohammed Hassan",
      diagnosis: "Hypertension",
      status: "Completed",
    },
    {
      visitType: "OPD Visit",
      date: "2025-11-19",
      doctor: "Dr. Mohammed Hassan",
      diagnosis: "Hypertension",
      status: "Completed",
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Visits / Encounters</h2>
        <Button className="bg-green-600 text-white hover:bg-green-700 flex items-center gap-2">
          New Visits <Plus className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-4">
        {visits.map((visit, index) => (
          <CardBlock key={index} className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
              <div>
                <p className="text-xs text-gray-500 mb-1">Visit Type</p>
                <p className="text-sm font-medium text-gray-800">
                  {visit.visitType}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Date</p>
                <p className="text-sm font-medium text-gray-800">
                  {visit.date}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Doctor</p>
                <p className="text-sm font-medium text-gray-800">
                  {visit.doctor}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Diagnosis</p>
                <p className="text-sm font-medium text-gray-800">
                  {visit.diagnosis}
                </p>
              </div>
              <div className="flex justify-end">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    visit.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {visit.status}
                </span>
              </div>
            </div>
          </CardBlock>
        ))}
      </div>
    </div>
  );
}

