// app/doctor-dashboard/_components/AlertsCard.tsx
"use client";

import { useEffect, useState } from "react";
import { getAlerts } from "./api";
import { DashboardSectionCard } from "./ui/DashboardSectionCard";
import { AlertItem } from "./Alerts/AlertItem";
import { SkeletonBlock } from "./ui/SkeletonBlock";
import { AlertCircle } from "lucide-react";

export default function AlertsCard() {
  const [loading, setLoading] = useState(true);
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    getAlerts().then((d) => {
      setAlerts(d);
      setLoading(false);
    });
  }, []);

  if (loading)
    return (
    //   <DashboardSectionCard>
        <SkeletonBlock rows={4} />
    //   </DashboardSectionCard>
    );

  return (
    <DashboardSectionCard className="pb-4">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <AlertCircle
          size={16}
          strokeWidth={2.5}
          className="text-gray-600"
        />
        <div className="text-sm font-semibold">Alerts</div>
      </div>

      {/* Alerts list */}
      <div className="space-y-3">
        {alerts.map((a) => (
          <AlertItem
            key={a.id}
            type={a.type}
            title={a.title}
            subtitle={a.subtitle}
          />
        ))}
      </div>
    </DashboardSectionCard>
  );
}

