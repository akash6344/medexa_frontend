"use client"

import { forwardRef } from "react"
import { cn } from "@workspace/ui/lib/utils"

interface FormRadioProps extends Omit<React.ComponentProps<"input">, "type"> {
  label: string
  value: string
  checked?: boolean
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
  required?: boolean
}

export const FormRadio = forwardRef<HTMLInputElement, FormRadioProps>(
  ({ label, value, checked, onChange, error, required, className, id, ...props }, ref) => {
    const radioId = id || `radio-${value}`

    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <input
            type="radio"
            id={radioId}
            ref={ref}
            value={value}
            checked={checked}
            onChange={onChange}
            className={cn(
              "w-5 h-5 cursor-pointer appearance-none rounded-full border-2 transition-all",
              "border-gray-300 bg-white",
              "checked:border-green-500 checked:bg-white",
              "focus:ring-2 focus:ring-green-500 focus:ring-offset-2",
              "disabled:cursor-not-allowed disabled:opacity-50",
              className
            )}
            style={{
              backgroundImage: checked
                ? "radial-gradient(circle, #22c55e 40%, transparent 40%)"
                : "none",
            }}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${radioId}-error` : undefined}
            {...props}
          />
          <label
            htmlFor={radioId}
            className="text-sm font-medium cursor-pointer select-none"
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        </div>
        {error && (
          <p id={`${radioId}-error`} className="text-sm text-red-500">
            {error}
          </p>
        )}
      </div>
    )
  }
)

FormRadio.displayName = "FormRadio"

