
import { Card } from "@workspace/ui/components/card";
import { Switch } from "@workspace/ui/components/switch";
import * as React from "react"; // Required for useState if you want to track the switch state

// Define the structure for a notification channel
interface NotificationChannelProps {
  title: string;
  description: string;
  defaultChecked: boolean;
  highlighted?: boolean; // For the "Push Notifications" visual style
}

// Helper component for a single notification item
const NotificationChannel = ({
  title,
  description,
  defaultChecked,
  highlighted = false,
}: NotificationChannelProps) => {
  // You would typically manage the state in the parent component or with form libraries
  const [isChecked, setIsChecked] = React.useState(defaultChecked);

  return (
    <div
      className={`
        p-4 border rounded-xl flex items-center justify-between transition-colors
        ${highlighted ? 'bg-gray-100 dark:bg-gray-800' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}
      `}
    >
      <div className="flex flex-col space-y-1">
        {/* Title */}
        <label
          htmlFor={`${title.toLowerCase().replace(/\s/g, '-')}-switch`}
          className="text-base font-medium leading-none cursor-pointer"
        >
          {title}
        </label>

        {/* Description */}
        <p className="text-sm text-muted-foreground">
          {description}
        </p>
      </div>

      {/* Switch Component for the Toggle */}
      <Switch
        id={`${title.toLowerCase().replace(/\s/g, '-')}-switch`}
        checked={isChecked}
        onCheckedChange={setIsChecked}
        // className="bg-gray-800 checked:bg-white checked:text-gray-800"
      />
    </div>
  );
};


// Main component for the Notification Channels List
export function NotificationSettings() {
  return (
    // The main container that mimics the white card in the image
    // <Card className="p-6">

    //   <h1 className="text-lg font-semibold mb-4">Notification Channels</h1>
    <Card className="p-5 bg-white">
      <h2 className="font-semibold text-lg mb-4">Notification Channels</h2>

      <div className=" space-y-4"> {/* Use negative margin and padding on the cards to extend to the edge */}
        <NotificationChannel
          title="Email Notifications"
          description="Send notifications via email"
          defaultChecked={false} // Toggle is off
        />

        <NotificationChannel
          title="SMS Notifications"
          description="Send notifications via SMS"
          defaultChecked={true} // Toggle is on
        />

        <NotificationChannel
          title="Push Notifications"
          description="Send browser push notifications"
          defaultChecked={true} // Toggle is on
          // highlighted={true} // Apply the distinct background style
        />
      </div>
    </Card>
  );
}