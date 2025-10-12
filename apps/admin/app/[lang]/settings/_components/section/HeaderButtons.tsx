"use client";

import { useState } from "react";
import { Loader2, RotateCcw, SaveIcon } from "lucide-react";
import { Button } from "@workspace/ui/components/button";

export default function HeaderButtons() {
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        // Simulate API call
        setTimeout(() => {
            setIsSaving(false);
        }, 2000);
    };

    return (
        <div className="flex gap-3">
            {/* Reset Button */}
            <Button
                variant="outline"
                className="flex items-center gap-2 transition-transform duration-300 hover:scale-105"
            >
                <RotateCcw className="h-4 w-4 transition-transform duration-500 hover:rotate-[360deg]" />
                Reset
            </Button>

            {/* Save Button */}
            <Button
                className="flex items-center gap-2 transition-transform duration-300 hover:scale-105 active:scale-95"
                onClick={handleSave}
                disabled={isSaving}
            >
                {isSaving ?
                    <Loader2
                        className={`h-4 w-4 transition-transform`}

                    />
                    :
                    <SaveIcon className={`h-4 w-4 `} />
                }
                {isSaving ? "Saving..." : "Save Changes"}
            </Button>
        </div>
    );
}
