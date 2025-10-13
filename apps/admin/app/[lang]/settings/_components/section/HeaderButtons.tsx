"use client";

import { RotateCcw, SaveIcon, Loader2 } from "lucide-react";
import { Button } from "@workspace/ui/components/button";

interface HeaderButtonsProps {
  onReset: () => void;
  onSave: () => Promise<void> | void;
  isSaving: boolean;
}

export default function HeaderButtons({
  onReset,
  onSave,
  isSaving,
}: HeaderButtonsProps) {
  return (
    <div className="flex gap-3">
      {/* Reset Button */}
      <Button
        variant="outline"
        className="flex items-center gap-2 transition-transform duration-300 hover:scale-105 cursor-pointer"
        onClick={onReset}
        disabled={isSaving} // prevent reset while saving
      >
        <RotateCcw className="h-4 w-4 transition-transform duration-500 hover:animate-spin" />
        Reset
      </Button>

      {/* Save Button */}
      <Button
        className="flex items-center gap-2 transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        onClick={onSave}
        disabled={isSaving}
      >
        {isSaving ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <SaveIcon className="h-4 w-4" />
        )}
        {isSaving ? "Saving..." : "Save Changes"}
      </Button>
    </div>
  );
}
