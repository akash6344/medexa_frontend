"use client";

import { CardBlock } from "@/components/common/pasient-card/card-block";
import { Button } from "@workspace/ui/components/button";
import { Calendar, Eye } from "lucide-react";

interface RadiologyTabProps {
  patientId: string;
}

interface RadiologyReport {
  reportName: string;
  date: string;
  status: string;
  resultSummary: string;
}

export function RadiologyTab({ patientId }: RadiologyTabProps) {
  // Mock data
  const radiologyReports: RadiologyReport[] = [
    {
      reportName: "Chest X-Ray PA",
      date: "2025-11-19",
      status: "Final",
      resultSummary: "Abnormal - High LDL",
    },
    {
      reportName: "MRI Brain",
      date: "2025-11-18",
      status: "Final",
      resultSummary: "Normal",
    },
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Radiology Reports
      </h2>
      <div className="space-y-4">
        {radiologyReports.map((report, index) => (
          <CardBlock key={index} className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {report.reportName}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Date</p>
                <p className="text-sm font-medium text-gray-800">
                  {report.date}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Status</p>
                <p className="text-sm font-medium text-gray-800">
                  {report.status}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Result Summary</p>
                <p className="text-sm font-medium text-gray-800">
                  {report.resultSummary}
                </p>
              </div>
              <div className="md:col-span-4 flex justify-end">
                <Button className="bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  View Report
                </Button>
              </div>
            </div>
          </CardBlock>
        ))}
      </div>
    </div>
  );
}

