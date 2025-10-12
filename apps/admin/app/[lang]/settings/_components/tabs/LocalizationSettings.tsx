// // export function LocalizationSettings() {
// // return(
// //     <>
// //     </>
// // )}

// import { Card } from "@workspace/ui/components/card";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@workspace/ui/components/select";
// import { Switch } from "@workspace/ui/components/switch";

// export function LocalizationSettings() {
//   return (
//     // The main container that mimics the white block in the image
//     <Card className="p-6">
//       <h2 className="text-lg font-semibold mb-6">Language Settings</h2>

//       {/* Default Language Section */}
//       <div className="space-y-2 mb-8">
//         <label htmlFor="default-language" className="text-sm font-medium leading-none">
//           Default Language
//         </label>

//         {/* Select Component for the Dropdown */}
//         <Select defaultValue="english">
//           <SelectTrigger id="default-language" className="w-[280px]">
//             <SelectValue placeholder="Select a language" />
//           </SelectTrigger>
//           <SelectContent>
//             {/* Example SelectItem for 'English' */}
//             <SelectItem value="english">English</SelectItem>
//             {/* You can add more languages here */}
//             <SelectItem value="spanish">Spanish</SelectItem>
//             <SelectItem value="french">French</SelectItem>
//           </SelectContent>
//         </Select>
//       </div>

//       {/* Separator line (optional, but helps with visual grouping) */}
//       <div className="border-t border-gray-200 pt-6">

//         {/* Enable Arabic Support Section */}
//         <div className="flex items-center justify-between space-x-2">
//           <div className="flex flex-col space-y-1">
//             <label 
//               htmlFor="arabic-support" 
//               className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
//             >
//               Enable Arabic Support
//             </label>
//             <p className="text-sm text-muted-foreground">
//               Allow users to switch to Arabic interface
//             </p>
//           </div>

//           {/* Switch Component for the Toggle */}
//           <Switch 
//             id="arabic-support" 
//             defaultChecked={false} // Adjust as needed
//             // Add an 'onCheckedChange' handler to manage state
//           />
//         </div>
//       </div>
//     </Card>
//   );
// }


import { Card } from "@workspace/ui/components/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@workspace/ui/components/select";
import { Switch } from "@workspace/ui/components/switch";

export function LocalizationSettings() {
    return (
        // The main container that mimics the white card in the image
        <Card className="p-6">
            {/* "Language Settings" text from the top of the container (if included) */}
            <h2 className="text-base font-medium mb-6 text-gray-700">Language Settings</h2>

            {/* Default Language Section */}
            <div className="space-y-2 mb-1">
                <label htmlFor="default-language" className="text-sm font-medium leading-none">
                    Default Language
                </label>

                {/* Select Component for the Dropdown */}
                <Select defaultValue="english">
                    <SelectTrigger id="default-language" className="w-full">
                        <SelectValue placeholder="Select a language" />
                    </SelectTrigger>
                    <SelectContent className="">
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="spanish">Spanish</SelectItem>
                        {/* ... other languages */}
                    </SelectContent>
                </Select>
            </div>

            {/* Horizontal divider line is implied or can be added with a border-t/b on a div */}
            <div className="border-t border-gray-100 pt-6 mt-1">

                {/* Enable Arabic Support Section */}
                <div className="flex items-center justify-between space-x-2">
                    <div className="flex flex-col space-y-1">
                        <label
                            htmlFor="arabic-support"
                            className="text-sm font-semibold leading-none" // Font weight adjusted to match image
                        >
                            Enable Arabic Support
                        </label>
                        <p className="text-sm text-muted-foreground">
                            Allow users to switch to Arabic interface
                        </p>
                    </div>

                    {/* Switch Component for the Toggle */}
                    <Switch
                        id="arabic-support"
                        defaultChecked={false} // Toggle is off in the image
                        // Add state management handler here
                        className="bg-gray-800 checked:bg-white checked:text-gray-800 "
                    />
                </div>
            </div>
        </Card>
    );
}