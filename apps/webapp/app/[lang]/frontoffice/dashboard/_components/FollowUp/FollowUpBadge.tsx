"use client";

import { History } from "lucide-react";

export function FollowUpBadge() {
  return (
    <div
      className="
        h-6 w-6 rounded-full 
        bg-[#FFF4D9] 
        text-[#F4A100] 
        flex items-center justify-center
      "
    >
      <History size={14} strokeWidth={2.4} />
      
    </div>
  );
}

