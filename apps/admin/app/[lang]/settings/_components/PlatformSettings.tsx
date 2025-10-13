// "use client";

// import React, { useState } from "react";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@workspace/ui/components/tabs";
// import { Button } from "@workspace/ui/components/button";
// import {
//   Settings,
//   Boxes,
//   Users,
//   Globe,
//   Bell,
//   Shield,
//   Database,
//   Rotate3D,
//   RotateCcw,
//   SaveIcon,
// } from "lucide-react";

// import { GeneralSettings } from "./tabs/GeneralSettings";
// import { ModulesSettings } from "./tabs/ModulesSettings";
// import { UserManagementSettings } from "./tabs/UserManagementSettings";
// import { LocalizationSettings } from "./tabs/LocalizationSettings";
// import { NotificationSettings } from "./tabs/NotificationSettings";
// import { SecuritySettings } from "./tabs/SecuritySettings";
// import { DataBackupSettings } from "./tabs/DataBackupSettings";

// export default function PlatformSettings() {
//   const [activeTab, setActiveTab] = useState("general");

//   const tabs = [
//     { value: "general", label: "General", icon: <Settings size={16} /> },
//     { value: "modules", label: "Modules", icon: <Boxes size={16} /> },
//     { value: "user-management", label: "User Management", icon: <Users size={16} /> },
//     { value: "localization", label: "Localization", icon: <Globe size={16} /> },
//     { value: "notifications", label: "Notifications", icon: <Bell size={16} /> },
//     { value: "security", label: "Security", icon: <Shield size={16} /> },
//     { value: "data-backup", label: "Data & Backup", icon: <Database size={16} /> },
//   ];

//   return (
//     <div className="w-full p-6 space-y-4">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-semibold">Platform Settings</h1>
//         <div className="flex gap-3">
//           <Button variant="outline"> <RotateCcw className="h3 w-3"/> Reset</Button>
//           <Button> <SaveIcon className="h-3 w-3" /> Save Changes</Button>
//         </div>
//       </div>

//       <p className="text-gray-600">
//         Configure system-wide settings and preferences
//       </p>

//       {/* Tabs */}
//       <Tabs value={activeTab} onValueChange={setActiveTab} >
//         <TabsList className="h-auto p-1 relative flex flex-wrap gap-2 border-b bg-gray-100 rounded-xl overflow-hidden w-full">

//           {/* Sliding background (pure CSS) */}
//           {/* <div
//             className={`absolute top-[2px] h-[35px] bg-white transition-all duration-300 ease-in-out rounded-full`}
//             style={{
//               width: `${100 / tabs.length}%`,
//               left: `${tabs.findIndex(t => t.value === activeTab) * (100 / tabs.length)}%`,
//             }}
//           /> */}

//           {tabs.map((tab) => (
//             <TabsTrigger
//               key={tab.value}
//               value={tab.value}
//               onClick={() => setActiveTab(tab.value)}
//               className={`cursor-pointer relative flex items-center justify-center gap-2 px-2 py-1 text-sm font-medium transition-all duration-300 ease-in-out rounded-2xl
//                  ${activeTab === tab.value
//                   ? "text-gray-900 bg-white scale-110"
//                   : "text-gray-700 hover:text-gray-900 "
//                 }
//               `}

//             >
//               {tab.icon}
//               {tab.label}
//             </TabsTrigger>
//           ))}
//         </TabsList>

//         {/* Tab Contents */}
//         <TabsContent value="general">
//           <GeneralSettings />
//         </TabsContent>
//         <TabsContent value="modules">
//           <ModulesSettings />
//         </TabsContent>
//         <TabsContent value="user-management">
//           <UserManagementSettings />
//         </TabsContent>
//         <TabsContent value="localization">
//           <LocalizationSettings />
//         </TabsContent>
//         <TabsContent value="notifications">
//           <NotificationSettings />
//         </TabsContent>
//         <TabsContent value="security">
//           <SecuritySettings />
//         </TabsContent>
//         <TabsContent value="data-backup">
//           <DataBackupSettings />
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@workspace/ui/components/tabs";
import { Button } from "@workspace/ui/components/button";
import { Settings, Boxes, Users, Globe, Bell, Shield, Database, RotateCcw, SaveIcon } from "lucide-react";

import { GeneralSettings } from "./tabs/GeneralSettings";
import { ModulesSettings } from "./tabs/ModulesSettings";
import { UserManagementSettings } from "./tabs/UserManagementSettings";
import { LocalizationSettings } from "./tabs/LocalizationSettings";
import { NotificationSettings } from "./tabs/NotificationSettings";
import { SecuritySettings } from "./tabs/SecuritySettings";
import { DataBackupSettings } from "./tabs/DataBackupSettings";
import HeaderButtons from "./section/HeaderButtons";
import { Header } from "@/components/header";

export default function PlatformSettings() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const defaultTab = searchParams.get("tab") || "general";

  const [activeTab, setActiveTab] = useState(defaultTab);

  useEffect(() => {
    // Update query when tab changes
    router.replace(`?tab=${activeTab}`, { scroll: false });
  }, [activeTab, router]);

  const tabs = [
    { value: "general", label: "General", icon: <Settings size={16} /> },
    { value: "modules", label: "Modules", icon: <Boxes size={16} /> },
    { value: "user-management", label: "User Management", icon: <Users size={16} /> },
    { value: "localization", label: "Localization", icon: <Globe size={16} /> },
    { value: "notifications", label: "Notifications", icon: <Bell size={16} /> },
    { value: "security", label: "Security", icon: <Shield size={16} /> },
    { value: "data-backup", label: "Data & Backup", icon: <Database size={16} /> },
  ];


  const [isSaving, setIsSaving] = useState(false);

  const handleReset = () => {
    // Reset all settings to default
    console.log("Reset settings to default");
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Call your API here
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Saved successfully");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="min-h-svh w-full">
      <Header />
      <div className="w-full p-6 space-y-4">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">Platform Settings</h1>
          <HeaderButtons
            onReset={handleReset}
            onSave={handleSave}
            isSaving={isSaving}
          />
        </div>

        <p className="text-gray-600">Configure system-wide settings and preferences</p>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList
            className="w-full gap-2"
          // className="h-auto p-1 relative flex flex-wrap gap-2 border-b bg-gray-100 rounded-xl overflow-hidden w-full"
          >
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className="cursor-pointer"
              // className={`cursor-pointer relative flex items-center justify-center gap-2 px-2 py-1 text-sm font-medium transition-all duration-300 ease-in-out rounded-2xl
              //   ${activeTab === tab.value
              //     ? "text-gray-900 bg-white scale-110"
              //     : "text-gray-700 hover:text-gray-900 hover:scale-105"
              //   }`}
              >
                {tab.icon}
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="general"><GeneralSettings /></TabsContent>
          <TabsContent value="modules"><ModulesSettings /></TabsContent>
          <TabsContent value="user-management"><UserManagementSettings /></TabsContent>
          <TabsContent value="localization"><LocalizationSettings /></TabsContent>
          <TabsContent value="notifications"><NotificationSettings /></TabsContent>
          <TabsContent value="security"><SecuritySettings /></TabsContent>
          <TabsContent value="data-backup"><DataBackupSettings /></TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
