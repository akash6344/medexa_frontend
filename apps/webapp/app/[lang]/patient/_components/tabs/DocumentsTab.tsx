"use client";

import { CardBlock } from "@/components/common/pasient-card/card-block";
import { Button } from "@workspace/ui/components/button";
import { Plus, Camera } from "lucide-react";

interface DocumentsTabProps {
  patientId: string;
}

interface Document {
  title: string;
  preview: string;
  uploadedDate: string;
}

export function DocumentsTab({ patientId }: DocumentsTabProps) {
  // Mock data
  const documents: Document[] = [
    {
      title: "Insurance Card",
      preview: "Insurance card preview",
      uploadedDate: "2025-01-10",
    },
    {
      title: "Lab Report - CBC",
      preview: "Lab report preview",
      uploadedDate: "2025-01-08",
    },
    {
      title: "Passport Copy",
      preview: "Passport preview",
      uploadedDate: "2025-01-05",
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Documents</h2>
        <Button className="bg-green-600 text-white hover:bg-green-700 flex items-center gap-2">
          Upload Document <Plus className="w-4 h-4" />
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {documents.map((doc, index) => (
          <CardBlock key={index} className="p-4">
            <h3 className="text-sm font-medium text-gray-800 mb-3">
              {doc.title}
            </h3>
            <div className="bg-gray-100 rounded-md h-32 mb-3 flex items-center justify-center">
              <p className="text-xs text-gray-500">{doc.preview}</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-500">
                Uploaded : {doc.uploadedDate}
              </p>
              <Button
                variant="outline"
                className="text-blue-600 border-blue-600 hover:bg-blue-50 flex items-center gap-1"
              >
                <Camera className="w-3 h-3" />
                View
              </Button>
            </div>
          </CardBlock>
        ))}
      </div>
    </div>
  );
}

