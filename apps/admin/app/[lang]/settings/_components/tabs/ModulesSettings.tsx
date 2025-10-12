// "use client";

// import { Card } from "@workspace/ui/components/card";
// import { Switch } from "@workspace/ui/components/switch";

// export function ModulesSettings() {
//   const modules = [
//     "OPD",
//     "IPD",
//     "Emergency",
//     "Lab",
//     "Pharmacy",
//     "Radiology",
//     "Surgery",
//     "Billing",
//   ];

//   return (
//     <Card className="p-5">
//       <h2 className="font-semibold text-lg mb-4">Platform Information</h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {modules.map((module) => (
//           <div
//             key={module}
//             className="flex justify-between items-center border rounded-lg px-4 py-3 bg-gray-50 hover:bg-gray-100 transition"
//           >
//             <div>
//               <p className="font-semibold text-gray-800">{module}</p>
//               <p className="text-sm text-gray-500">Module enabled</p>
//             </div>
//             <Switch defaultChecked />
//           </div>
//         ))}
//       </div>
//     </Card>
//   );
// }

"use client";

import { Card } from "@workspace/ui/components/card";
import { Switch } from "@workspace/ui/components/switch";
import { useState } from "react";

export function ModulesSettings() {
    const modules = [
        "OPD",
        "IPD",
        "Emergency",
        "Lab",
        "Pharmacy",
        "Radiology",
        "Surgery",
        "Billing",
    ];


    // Type the enabledModules state properly
    type ModuleType = typeof modules[number]; // "OPD" | "IPD" | ...
    const [enabledModules, setEnabledModules] = useState<Record<ModuleType, boolean>>(
        modules.reduce((acc, m) => ({ ...acc, [m]: true }), {} as Record<ModuleType, boolean>)
    );

    const handleToggle = (module: ModuleType, value: boolean) => {
        setEnabledModules((prev) => ({ ...prev, [module]: value }));
    };
    console.log(enabledModules)
    return (
        <Card className="p-5 bg-white">
            <h2 className="font-semibold text-lg mb-4">Platform Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modules.map((module) => (
                    <div
                        key={module}
                        className="
              flex justify-between items-center border rounded-lg px-4 py-3 
              bg-white hover:bg-gray-100 transition transform hover:scale-102 duration-300
            "
                    >
                        <div>
                            <p className="font-semibold text-gray-800">{module}</p>
                            <p className="text-sm text-gray-500">Module enabled</p>
                        </div>
                        <Switch
                            checked={enabledModules[module]}
                            onCheckedChange={(val: boolean) => handleToggle(module, val)}
                            // className="bg-gray-800 checked:bg-white checked:text-gray-800"
                        />

                    </div>
                ))}
            </div>
        </Card>
    );
}
