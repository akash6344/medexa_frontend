// _components/tabs/SecuritySettings.tsx 
import { Card } from "@workspace/ui/components/card";
import { Input } from "@workspace/ui/components/input";
import { Switch } from "@workspace/ui/components/switch";
import * as React from "react";
import { Label } from "@workspace/ui/components/label";

// Main component for the Security Settings Page
export function SecuritySettings() {
  return (
    // The main container that mimics the white card in the image
    <Card className="p-6">

      <h1 className="text-lg font-semibold mb-1">Security Settings</h1>
      {/* Session Timeout */}
      <div className="space-y-2">
        <Label> Session Timeout (minutes)</Label>
        <Input
          type="number"
          defaultValue={30}
          // value={value}
          // onChange={(e) => setValue(Number(e.target.value))}
          className=""
        />
      </div>

      {/* Password Expiry - Using the custom component to match the image style */}

      <div className="space-y-2">
        <Label>Password Expiry (days)</Label>
        <Input
          type="number"
          defaultValue={90}
          // value={value}
          // onChange={(e) => setValue(Number(e.target.value))}
          className=""
        />
      </div>

      {/* Separator line (optional, but helps with visual grouping) */}
      <div className="border-t border-gray-100 pt-6 mt-2">

        {/* Require Multi-Factor Authentication Section */}
        <div className="flex items-center justify-between space-x-2 border rounded-xl p-4">
          <div className="flex flex-col space-y-1">
            <label
              htmlFor="mfa-switch"
              className="text-base font-semibold leading-none" // Font weight adjusted
            >
              Require Multi-Factor Authentication
            </label>
            <p className="text-sm text-muted-foreground">
              Enforce MFA for all users
            </p>
          </div>

          {/* Switch Component for the Toggle */}
          <Switch
            id="mfa-switch"
            defaultChecked={false} // Toggle is off in the image
            // Add state management handler here
            // className="bg-gray-800 checked:bg-white checked:text-gray-800"
          />
        </div>
      </div>
    </Card>
  );
}