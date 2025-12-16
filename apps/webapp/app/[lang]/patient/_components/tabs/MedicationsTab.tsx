"use client";

import { CardBlock } from "@/components/common/pasient-card/card-block";
import { Calendar } from "lucide-react";

interface MedicationsTabProps {
  patientId: string;
}

interface Medication {
  medicine: string;
  dose: string;
  frequency: string;
  duration: string;
  notes: string;
}

interface MedicationGroup {
  doctor: string;
  date: string;
  medications: Medication[];
}

export function MedicationsTab({ patientId }: MedicationsTabProps) {
  // Mock data
  const medicationGroups: MedicationGroup[] = [
    {
      doctor: "Dr. Mohammed Hassan",
      date: "2025-11-25",
      medications: [
        {
          medicine: "Amlodipine Oral",
          dose: "5mg",
          frequency: "Once daily",
          duration: "90 days",
          notes: "Take in the morning",
        },
        {
          medicine: "Amlodipine Oral",
          dose: "5mg",
          frequency: "Once daily",
          duration: "90 days",
          notes: "Take in the morning",
        },
        {
          medicine: "Amlodipine Oral",
          dose: "5mg",
          frequency: "Once daily",
          duration: "90 days",
          notes: "Take in the morning",
        },
      ],
    },
    {
      doctor: "Dr. Mohammed Hassan",
      date: "2025-11-25",
      medications: [
        {
          medicine: "Amlodipine Oral",
          dose: "5mg",
          frequency: "Once daily",
          duration: "90 days",
          notes: "Take in the morning",
        },
      ],
    },
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Medications</h2>
      <div className="space-y-6">
        {medicationGroups.map((group, groupIndex) => (
          <CardBlock key={groupIndex} className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {group.doctor}
                </p>
                <p className="text-xs text-gray-500">{group.date}</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 px-3 text-xs font-medium text-gray-700">
                      Medicine
                    </th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-gray-700">
                      Dose
                    </th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-gray-700">
                      Frequency
                    </th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-gray-700">
                      Duration
                    </th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-gray-700">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {group.medications.map((med, medIndex) => (
                    <tr
                      key={medIndex}
                      className="border-b border-gray-100 last:border-0"
                    >
                      <td className="py-2 px-3 text-sm text-gray-800">
                        {med.medicine}
                      </td>
                      <td className="py-2 px-3 text-sm text-gray-800">
                        {med.dose}
                      </td>
                      <td className="py-2 px-3 text-sm text-gray-800">
                        {med.frequency}
                      </td>
                      <td className="py-2 px-3 text-sm text-gray-800">
                        {med.duration}
                      </td>
                      <td className="py-2 px-3 text-sm text-gray-800">
                        {med.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBlock>
        ))}
      </div>
    </div>
  );
}

