"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import { 
  Calendar as CalendarIcon, 
  Building2, 
  Stethoscope, 
  Search,
  Grid3x3,
  List,
  ChevronDown,
  Plus,
  Zap,
  Diamond,
  UserRound,
} from "lucide-react";
import { Button } from "@workspace/ui/components/button";
import { Header } from "@/components/header";
import { PageHeader } from "@/components/common/page-header";
import { AppointmentDateDropdown } from "@/components/common/appointment-date-dropdown";
import { AppointmentStatusDropdown } from "@/components/common/appointment-status-dropdown";
import { AppSelect } from "@/components/common/app-select";
import SearchInput from "@/components/common/search-input";
import FilterButton from "@/components/common/filter-button";
import { FilterDialog } from "./_components/FilterDialog";
import AppointmentGrid from "@/app/[lang]/doctor/dashboard/view-all/_components/AppointmentGrid";
import AppointmentListView from "./_components/AppointmentListView";
import { getAppointments } from "@/app/[lang]/doctor/dashboard/view-all/_components/api";
import type { DateRange } from "react-day-picker";

type AppointmentDateOption = "today" | "tomorrow" | "custom";
type ViewMode = "grid" | "list";

export default function AppointmentPage() {
  const router = useRouter();
  const params = useParams<{ lang?: string }>();
  const lang = params?.lang || "en";
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<any[]>([]);
  
  // Filter states
  const [appointmentDate, setAppointmentDate] = useState<AppointmentDateOption>("today");
  const [dateRange, setDateRange] = useState<DateRange | null>(null);
  const [department, setDepartment] = useState<string>("all");
  const [doctor, setDoctor] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  
  // Filter dialog state
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<Record<string, any>>({});

  // Fetch appointments
  useEffect(() => {
    setLoading(true);
    getAppointments().then((data) => {
      setAppointments(data);
      setLoading(false);
    });
  }, []);

  // Mock options - replace with actual API data
  const departmentOptions = [
    { label: "All Department", value: "all" },
    { label: "Cardiology", value: "cardiology" },
    { label: "Neurology", value: "neurology" },
    { label: "Orthopedics", value: "orthopedics" },
    { label: "Pediatrics", value: "pediatrics" },
  ];

  const doctorOptions = [
    { label: "All Doctor", value: "all" },
    { label: "Dr. Michael Chen", value: "dr-michael-chen" },
    { label: "Dr. Kiran Madha", value: "dr-kiran-madha" },
    { label: "Dr. Sarah Johnson", value: "dr-sarah-johnson" },
  ];

  // Filter appointments based on all filters
  const filteredAppointments = useMemo(() => {
    let filtered = [...appointments];

    // Filter by appointment date
    if (appointmentDate === "today") {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      // Filter logic for today's appointments would go here
    } else if (appointmentDate === "tomorrow") {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      // Filter logic for tomorrow's appointments would go here
    } else if (appointmentDate === "custom" && dateRange?.from && dateRange?.to) {
      // Filter logic for custom date range would go here
    }

    // Filter by department
    if (department !== "all") {
      // filtered = filtered.filter(apt => apt.department === department);
    }

    // Filter by doctor
    if (doctor !== "all") {
      // filtered = filtered.filter(apt => apt.doctor === doctor);
    }

    // Filter by status
    if (status !== "all") {
      filtered = filtered.filter(apt => 
        apt.status?.toLowerCase().replace(/\s+/g, "-") === status
      );
    }

    // Filter by search query (CPR/NID or name)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(apt => 
        apt.name?.toLowerCase().includes(query) ||
        apt.mrn?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [appointments, appointmentDate, dateRange, department, doctor, status, searchQuery]);

  const handleApplyFilter = (filterValues: any) => {
    setAppliedFilters(filterValues);
    // Apply filter values to state
    if (filterValues.department) setDepartment(filterValues.department);
    if (filterValues.doctor) setDoctor(filterValues.doctor);
    if (filterValues.status) setStatus(filterValues.status);
    // Add other filter applications as needed
  };

  const handleClearFilters = () => {
    setAppliedFilters({});
    setDepartment("all");
    setDoctor("all");
    setStatus("all");
    setSearchQuery("");
    setDateRange(null);
    setAppointmentDate("today");
  };

  const filterCount = Object.values(appliedFilters).filter(Boolean).length;

  return (
    <main className="min-h-svh w-full">
      <Header />
      <div className="p-2 py-6 space-y-8 bg-gradient-to-br from-[#ECF3FF] to-[#D9FFFF] min-h-screen">
        <PageHeader title="Appointment" />
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Appointment Date Dropdown */}
            <div className="w-full sm:w-auto">
              <AppointmentDateDropdown
                value={appointmentDate}
                dateRange={dateRange}
                onChange={setAppointmentDate}
                onDateRangeChange={setDateRange}
              />
            </div>

            {/* Department Dropdown */}
            <div className="w-full sm:w-[180px]">
              <AppSelect
                placeholder="All Department"
                value={department}
                onChange={setDepartment}
                options={departmentOptions}
                triggerClassName="flex items-center gap-2"
              />
            </div>

            {/* Doctor Dropdown */}
            <div className="w-full sm:w-[180px]">
              <AppSelect
                placeholder="All Doctor"
                value={doctor}
                onChange={setDoctor}
                options={doctorOptions}
                triggerClassName="flex items-center gap-2"
              />
            </div>

            {/* Status Dropdown */}
            <div className="w-full sm:w-[180px]">
              <AppointmentStatusDropdown
                value={status}
                onChange={setStatus}
              />
            </div>

            {/* Search Input */}
            <div className="w-full sm:w-[200px]">
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="CPR/NID"
                width="100%"
              />
            </div>

            {/* Filter Button */}
            <div className="w-full sm:w-auto">
              <FilterButton
                count={filterCount}
                onClick={() => setFilterDialogOpen(true)}
                onClear={handleClearFilters}
                filters={appliedFilters}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                <Zap className="h-4 w-4" />
                Quick
                <ChevronDown className="h-4 w-4" />
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="bg-red-50 text-red-600 border-red-200 hover:bg-red-100 flex items-center gap-2"
              >
                <Diamond className="h-4 w-4" />
                ER
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100 flex items-center gap-2"
              >
                <UserRound className="h-4 w-4" />
                Walk-In
              </Button>
              
              <Button
                size="sm"
                className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2"
                onClick={() => router.push(`/${lang}/appointment/book`)}
              >
                <Plus className="h-4 w-4" />
                Add Appointment +
              </Button>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-3 ml-auto">
              <div className="flex items-center gap-1 border border-gray-300 rounded-md p-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="h-8 w-8 p-0"
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="h-8 w-8 p-0"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div>
          {viewMode === "list" ? (
            <AppointmentListView 
              items={filteredAppointments} 
              loading={loading} 
            />
          ) : (
            <AppointmentGrid 
              items={filteredAppointments} 
              loading={loading} 
            />
          )}
        </div>
      </div>

      {/* Filter Dialog */}
      <FilterDialog
        open={filterDialogOpen}
        onClose={() => setFilterDialogOpen(false)}
        onApply={handleApplyFilter}
        isLoading={false}
      />
    </main>
  );
}

