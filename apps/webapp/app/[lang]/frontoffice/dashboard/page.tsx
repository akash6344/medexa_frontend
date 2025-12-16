import TodayOverviewCard from "./_components/TodayOverviewCard";
import PatientTypesCard from "./_components/PatientTypesCard";
import WorkloadStatsCard from "./_components/WorkloadStatsCard";
import AlertsCard from "./_components/AlertsCard";
import EmergencyPatients from "./_components/EmergencyPatients";
import VipPatientsCard from "./_components/VipPatientsCard";
import FollowUpPatientsCard from "./_components/FollowUpPatientsCard";
import AppointmentTable from "./_components/AppointmentTable";

export default function FrontOfficeDashboardPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#F3F9FF] to-[#E3F6FE] p-6 flex justify-center">
      {/* Main Grid Container */}
      <div className="w-full max-w-[1600px] grid grid-cols-12 gap-6 items-start">
        
        {/* --- LEFT COLUMN (Main Content) - Spans 9 cols --- */}
        <div className="col-span-12 lg:col-span-9 space-y-6">
          
          {/* Top Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TodayOverviewCard />
            <PatientTypesCard />
            <WorkloadStatsCard />
          </div>

          {/* Emergency Patients Section */}
          <div className="w-full">
            <EmergencyPatients />
          </div>

          {/* Appointments Table Section */}
          <div className="w-full">
            <AppointmentTable />
          </div>
        </div>

        {/* --- RIGHT COLUMN (Sidebar) - Spans 3 cols --- */}
        <div className="col-span-12 lg:col-span-3 space-y-4">
          <AlertsCard />
          <VipPatientsCard />
          <FollowUpPatientsCard />
        </div>

      </div>
    </div>
  );
}
