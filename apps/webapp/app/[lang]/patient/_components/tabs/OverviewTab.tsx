"use client";

import { CardBlock } from "@/components/common/pasient-card/card-block";
import { Button } from "@workspace/ui/components/button";
import {
  Calendar,
  FileText,
  Tag,
  Stethoscope,
  Building,
  Bed,
  Clock,
  FileCheck,
  CreditCard,
} from "lucide-react";

interface OverviewTabProps {
  patientId: string;
}

export function OverviewTab({ patientId }: OverviewTabProps) {
  // Mock data - in real app, this would come from API
  const currentVisit = {
    visitDate: "Nov 14, 2024 10:30 AM",
    visitType: "OPD Visit",
    token: "C-001",
    status: "In Consultation",
    doctor: "Dr. Mohammed Hassan",
    department: "Cardiology",
    wardRoomBed: "ICU Ward_1-01_B-01",
    visitingPurpose: "Stomach pain,",
  };

  const upcomingAppointments = [
    {
      date: "2025-11-25",
      time: "10:00 AM",
      doctor: "Dr. Fatima Al-Zaabi",
      type: "Follow-Up",
    },
    {
      date: "2025-11-25",
      time: "10:00 AM",
      doctor: "Dr. Fatima Al-Zaabi",
      type: "Follow-Up",
    },
  ];

  const recentDiagnoses = [
    {
      diagnosis: "Hypertension, Essential",
      code: "I10",
      doctor: "Dr. Mohammed Hassan",
    },
    {
      diagnosis: "Type 2 Diabetes Mellitus",
      code: "E11.9",
      doctor: "Dr. Fatima Al-Zaabi",
    },
  ];

  const activeOrders = [
    {
      type: "Laboratory",
      name: "Lipid Profile",
      date: "2025-11-20",
      status: "Pending",
    },
    {
      type: "Laboratory",
      name: "Lipid Profile",
      date: "2025-11-20",
      status: "Scheduled",
    },
  ];

  const insuranceCoverage = {
    status: "Active",
    coverage: "80% Coverage",
    validUntil: "Dec 31, 2025",
    statusBadge: "Pending",
    outstandingBalance: "AED 90.00",
  };

  return (
    <div className="space-y-6">
      {/* Visits / Encounters Section */}
      <CardBlock className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Visits / Encounters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-xs text-gray-500">Visit Date & Time</p>
              <p className="text-sm font-medium text-gray-800">
                {currentVisit.visitDate}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-xs text-gray-500">Visit Type</p>
              <p className="text-sm font-medium text-gray-800">
                {currentVisit.visitType}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Tag className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-xs text-gray-500">Token / Status</p>
              <p className="text-sm font-medium text-gray-800">
                {currentVisit.token} {currentVisit.status}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-xs text-gray-500">Doctor</p>
              <p className="text-sm font-medium text-gray-800">
                {currentVisit.doctor}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Building className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-xs text-gray-500">Department</p>
              <p className="text-sm font-medium text-gray-800">
                {currentVisit.department} {currentVisit.status}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Bed className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-xs text-gray-500">Ward/room/bed</p>
              <p className="text-sm font-medium text-gray-800">
                {currentVisit.wardRoomBed}
              </p>
            </div>
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Visiting Purpose
          </label>
          <input
            type="text"
            value={currentVisit.visitingPurpose}
            readOnly
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-800"
          />
        </div>
        <Button className="bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Open Clinical Record (CMR)
        </Button>
      </CardBlock>

      {/* Upcoming Appointments */}
      <CardBlock className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Upcoming Appointments
        </h3>
        <div className="space-y-3">
          {upcomingAppointments.map((appointment, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-gray-800">
                    {appointment.date} at {appointment.time}
                  </span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">
                    {appointment.type}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{appointment.doctor}</p>
              </div>
              <Button
                variant="outline"
                className="text-blue-600 border-blue-600 hover:bg-blue-50"
              >
                View
              </Button>
            </div>
          ))}
        </div>
      </CardBlock>

      {/* Recent Diagnoses */}
      <CardBlock className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Recent Diagnoses
        </h3>
        <div className="space-y-3">
          {recentDiagnoses.map((diagnosis, index) => (
            <div
              key={index}
              className="flex items-start justify-between p-3 border-b border-gray-200 last:border-0"
            >
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {diagnosis.diagnosis} ({diagnosis.code})
                </p>
                <p className="text-xs text-gray-500">by {diagnosis.doctor}</p>
              </div>
            </div>
          ))}
        </div>
      </CardBlock>

      {/* Active Orders */}
      <CardBlock className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Active Orders
        </h3>
        <div className="space-y-3">
          {activeOrders.map((order, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
            >
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {order.type}: {order.name}
                </p>
                <p className="text-xs text-gray-500">{order.date}</p>
              </div>
              <span
                className={`px-2 py-1 text-xs rounded-full ${
                  order.status === "Pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {order.status}
              </span>
            </div>
          ))}
        </div>
      </CardBlock>

      {/* Insurance Coverage Status */}
      <CardBlock className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Insurance Coverage Status
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">
                {insuranceCoverage.status} {insuranceCoverage.coverage}
              </p>
              <p className="text-xs text-gray-500">
                Valid until: {insuranceCoverage.validUntil}
              </p>
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
              {insuranceCoverage.statusBadge}
            </span>
          </div>
          <div className="pt-3 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Outstanding Balance</p>
            <p className="text-lg font-semibold text-gray-800">
              {insuranceCoverage.outstandingBalance}
            </p>
          </div>
          <Button className="bg-orange-500 text-white hover:bg-orange-600 w-full">
            View Bills
          </Button>
        </div>
      </CardBlock>
    </div>
  );
}

