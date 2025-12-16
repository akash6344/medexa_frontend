"use client";

import { CardBlock } from "@/components/common/pasient-card/card-block";
import { Button } from "@workspace/ui/components/button";
import { Plus, CreditCard } from "lucide-react";

interface BillingTabProps {
  patientId: string;
}

interface Invoice {
  invoiceNumber: string;
  date: string;
  status: "Paid" | "Partial";
  totalAmount: string;
  paid: string;
  outstanding: string;
}

export function BillingTab({ patientId }: BillingTabProps) {
  // Mock data
  const invoices: Invoice[] = [
    {
      invoiceNumber: "INV-2025-001100",
      date: "2025-10-15",
      status: "Paid",
      totalAmount: "AED 450.00",
      paid: "AED 450.00",
      outstanding: "AED 0.00",
    },
    {
      invoiceNumber: "INV-2025-001100",
      date: "2025-10-15",
      status: "Partial",
      totalAmount: "AED 450.00",
      paid: "AED 360.00",
      outstanding: "AED 90.00",
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Billing / Invoices</h2>
        <Button className="bg-green-600 text-white hover:bg-green-700 flex items-center gap-2">
          Open Billing Screen <Plus className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-4">
        {invoices.map((invoice, index) => (
          <CardBlock key={index} className="p-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {invoice.invoiceNumber}
                </p>
                <p className="text-xs text-gray-500 mt-1">{invoice.date}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  invoice.status === "Paid"
                    ? "bg-green-100 text-green-700"
                    : "bg-orange-100 text-orange-700"
                }`}
              >
                {invoice.status}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Total Amount</p>
                <p className="text-sm font-medium text-gray-800">
                  {invoice.totalAmount}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Paid</p>
                <p className="text-sm font-medium text-gray-800">
                  {invoice.paid}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Outstanding</p>
                <p className="text-sm font-medium text-gray-800">
                  {invoice.outstanding}
                </p>
              </div>
            </div>
            {invoice.status === "Partial" && (
              <Button className="bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2 w-full">
                <CreditCard className="w-4 h-4" />
                Process Payment
              </Button>
            )}
          </CardBlock>
        ))}
      </div>
    </div>
  );
}

