"use client";

import { CardBlock } from "@/components/common/pasient-card/card-block";
import { Button } from "@workspace/ui/components/button";
import { AlertTriangle, Plus } from "lucide-react";

interface AllergiesTabProps {
  patientId: string;
}

interface Allergy {
  name: string;
  severity: "Moderate" | "Severe";
  reaction: string;
  dateRecorded: string;
}

export function AllergiesTab({ patientId }: AllergiesTabProps) {
  // Mock data
  const allergies: Allergy[] = [
    {
      name: "Penicillin",
      severity: "Moderate",
      reaction: "Rash, Itching",
      dateRecorded: "2025-01-15",
    },
    {
      name: "Penicillin",
      severity: "Severe",
      reaction: "Rash, Itching",
      dateRecorded: "2025-01-15",
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Allergies & Problems
        </h2>
        <Button className="bg-red-600 text-white hover:bg-red-700 flex items-center gap-2">
          Add Allergy <Plus className="w-4 h-4" />
        </Button>
      </div>
      <div className="space-y-4">
        {allergies.map((allergy, index) => (
          <CardBlock
            key={index}
            className="p-4 bg-pink-50 border-pink-200"
          >
            <div className="flex items-start gap-3 mb-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-medium text-gray-800">
                    {allergy.name}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      allergy.severity === "Severe"
                        ? "bg-red-100 text-red-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {allergy.severity}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Reaction</p>
                    <p className="text-sm font-medium text-gray-800">
                      {allergy.reaction}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Date Recorded</p>
                    <p className="text-sm font-medium text-gray-800">
                      {allergy.dateRecorded}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardBlock>
        ))}
      </div>
    </div>
  );
}

