"use client";

import { useForm } from "@workspace/ui/hooks/use-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
} from "@workspace/ui/components/form";
import { z } from "@workspace/ui/lib/zod";
import { zodResolver } from "@workspace/ui/lib/zod";
import { AppDialog } from "@/components/common/app-dialog";
import { CancelButton } from "@/components/common/cancel-button";
import { ActionButton } from "@/components/common/action-button";
import { AppSelect } from "@/components/common/app-select";
import { AppDatePicker } from "@/components/common/app-date-picker";

const filterSchema = z.object({
  date: z.date().optional(),
  department: z.string().min(1, "Department is required"),
  doctor: z.string().min(1, "Doctor is required"),
  status: z.string().optional(),
  bookingType: z.string().optional(),
  priority: z.string().optional(),
});

type FilterForm = z.infer<typeof filterSchema>;

interface FilterDialogProps {
  open: boolean;
  onClose: () => void;
  onApply: (values: FilterForm) => void;
  isLoading?: boolean;
}

export function FilterDialog({
  open,
  onClose,
  onApply,
  isLoading = false,
}: FilterDialogProps) {
  const form = useForm<FilterForm>({
    resolver: zodResolver(filterSchema),
    defaultValues: {
      date: undefined,
      department: "",
      doctor: "",
      status: "",
      bookingType: "",
      priority: "",
    },
  });

  const handleApply = (values: FilterForm) => {
    onApply(values);
    onClose();
  };

  // Mock options - replace with actual API data
  const departmentOptions = [
    { label: "Cardiology", value: "cardiology" },
    { label: "Neurology", value: "neurology" },
    { label: "Orthopedics", value: "orthopedics" },
    { label: "Pediatrics", value: "pediatrics" },
  ];

  const doctorOptions = [
    { label: "Dr. Michael Chen", value: "dr-michael-chen" },
    { label: "Dr. Kiran Madha", value: "dr-kiran-madha" },
    { label: "Dr. Sarah Johnson", value: "dr-sarah-johnson" },
  ];

  const statusOptions = [
    { label: "Booked", value: "booked" },
    { label: "Confirmed", value: "confirmed" },
    { label: "Arrived / Checked-In", value: "arrived" },
    { label: "Cancelled", value: "cancelled" },
    { label: "No Show", value: "no-show" },
  ];

  const bookingTypeOptions = [
    { label: "Standard", value: "standard" },
    { label: "Walk-In", value: "walk-in" },
    { label: "Emergency", value: "emergency" },
    { label: "Teleconsultation", value: "teleconsultation" },
  ];

  const priorityOptions = [
    { label: "Low", value: "low" },
    { label: "Medium", value: "medium" },
    { label: "High", value: "high" },
    { label: "Urgent", value: "urgent" },
  ];

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title="Filter"
      maxWidth="md:max-w-md"
    >
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleApply)}
          className="space-y-4 text-sm"
        >
          {/* Date */}
          <FormField
            control={form.control}
            name="date"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>Date</FormLabel>
                <FormControl>
                  <AppDatePicker
                    value={field.value || null}
                    onChange={(date) => field.onChange(date || undefined)}
                    placeholder="DD/MM/YYYY"
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Department * */}
          <FormField
            control={form.control}
            name="department"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>
                  Department <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <AppSelect
                    placeholder="Select Department"
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error}
                    options={departmentOptions}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Doctor * */}
          <FormField
            control={form.control}
            name="doctor"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>
                  Doctor <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <AppSelect
                    placeholder="Select Doctor"
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error}
                    options={doctorOptions}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Status */}
          <FormField
            control={form.control}
            name="status"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <FormControl>
                  <AppSelect
                    placeholder="Select Status"
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error}
                    options={statusOptions}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Booking Type */}
          <FormField
            control={form.control}
            name="bookingType"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>Booking Type</FormLabel>
                <FormControl>
                  <AppSelect
                    placeholder="Select Booking Type"
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error}
                    options={bookingTypeOptions}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Priority */}
          <FormField
            control={form.control}
            name="priority"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>Priority</FormLabel>
                <FormControl>
                  <AppSelect
                    placeholder="Select Priority"
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error}
                    options={priorityOptions}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <CancelButton onClick={onClose} />
            <ActionButton loading={isLoading} label="APPLY FILTER" />
          </div>
        </form>
      </Form>
    </AppDialog>
  );
}

