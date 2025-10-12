// export function DataBackupSettings() {
// return(
//     <>
//     </>
// )}


import { Card } from "@workspace/ui/components/card";
import { Switch } from "@workspace/ui/components/switch";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@workspace/ui/components/select";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { ChevronUp, ChevronDown, Database } from 'lucide-react';
import * as React from "react";
import { Label } from "@workspace/ui/components/label";

// Reuse the helper component to mimic the input field with up/down arrows
const NumberInputWithControls = ({ label, unit, defaultValue }: { label: string, unit: string, defaultValue: number }) => {
    const [value, setValue] = React.useState(defaultValue);

    return (
        <div className="space-y-2 mb-6">
            <label className="text-sm font-medium leading-none">
                {label} ({unit})
            </label>
            <div className="relative w-full ">
                <Input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(Number(e.target.value))}
                    className=""
                />
                {/* <div className="absolute inset-y-0 right-0 flex flex-col border-l">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-1/2 w-8 p-0 rounded-none border-b"
            onClick={increment}
          >
            <ChevronUp className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-1/2 w-8 p-0 rounded-none"
            onClick={decrement}
          >
            <ChevronDown className="h-4 w-4" />
          </Button>
        </div> */}
            </div>
        </div>
    );
};


// Main component for the Backup Configuration Page
export function DataBackupSettings() {
      const [autoBackup, setAutoBackup] = React.useState(false);

    return (
        // The main container that mimics the white card in the image
        <Card className="p-6">

            <h1 className="text-lg font-semibold mb-6">Backup Configuration</h1>

            {/* Automatic Backups Section (Toggle) */}
            <div className="border rounded-xl px-6 py-4">
                <div className="flex items-center justify-between space-x-2">
                    <div className="flex flex-col space-y-1">
                        <label
                            htmlFor="auto-backup-switch"
                            className="text-base font-semibold leading-none"
                        >
                            Automatic Backups
                        </label>
                        <p className="text-sm text-muted-foreground">
                            Enable scheduled automatic backups
                        </p>
                    </div>

                    {/* <Switch
                        id="auto-backup-switch"
                        defaultChecked={false} // Toggle is on in the image
                        // Add state management handler here
                        className="bg-gray-800 checked:bg-white checked:text-gray-800"
                    /> */}
                     <Switch
            id="auto-backup-switch"
            checked={autoBackup}             // controlled state
            onCheckedChange={setAutoBackup} // update state on toggle
            className="peer data-[state=checked]:bg-black data-[state=unchecked]:bg-gray-300"
          />
                </div>
            </div>

            <div className="">
                {/* Backup Frequency Section (Select/Dropdown) */}
                <div className="space-y-2 mb-6">
                    <label htmlFor="backup-frequency" className="text-sm font-medium leading-none">
                        Backup Frequency
                    </label>
                    <Select defaultValue="daily">
                        <SelectTrigger id="backup-frequency" className="w-full">
                            <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Data Retention Period */}
                <div className="space-y-2">
                    <Label>Data Retention Period</Label>
                    <Input
                        type="number"
                        defaultValue={365}
                        // value={value}
                        // onChange={(e) => setValue(Number(e.target.value))}
                        className=""
                    />
                </div>
                {/* Download Full Backup Button */}
                <div className="border-t border-gray-100 pt-6 mt-6">
                    <Button
                        className="w-full flex items-center justify-center gap-2 
               bg-white border border-gray-300 text-black 
               cursor-pointer
               hover:bg-gray-200 transition-colors duration-200"
                    >
                        <Database className="h-4 w-4" />
                        Download Full Backup
                    </Button>
                </div>

            </div>
        </Card>
    );
}