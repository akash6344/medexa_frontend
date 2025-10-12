"use client";

import { Card } from "@workspace/ui/components/card";
import { Input } from "@workspace/ui/components/input";
import { Label } from "@workspace/ui/components/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@workspace/ui/components/select";

export function GeneralSettings() {
  return (
    <Card className="p-5">
      <h2 className="font-semibold text-lg mb-4">Platform Information</h2>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Platform Name (English)</Label>
          <Input defaultValue="Qatar Hospital SaaS" />
        </div>

        <div className="space-y-2">
          <Label>Platform Name (Arabic)</Label>
          <Input dir="rtl" placeholder="أدخل الاسم العربي" />
        </div>

        <div className="space-y-2">
          <Label>Default Timezone</Label>
          <Select defaultValue="Asia/Qatar (GMT+3)" >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select timezone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Asia/Qatar (GMT+3)">Asia/Qatar (GMT+3)</SelectItem>
              <SelectItem value="Asia/Dubai (GMT+4)">Asia/Dubai (GMT+4)</SelectItem>
              <SelectItem value="Asia/Kolkata (GMT+5:30)">Asia/Kolkata (GMT+5:30)</SelectItem>
              <SelectItem value="Europe/London (GMT+0)">Europe/London (GMT+0)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
