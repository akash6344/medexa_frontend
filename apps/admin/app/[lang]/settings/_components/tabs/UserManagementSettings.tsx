
import { Button } from "@workspace/ui/components/button";
import { Card } from "@workspace/ui/components/card";

// Define the structure for a role object (for easy mapping)
interface Role {
    name: string;
    users: number;
    color: string; // To represent the colored dot
}

// Data matching the image
const rolesData: Role[] = [
    { name: "Super Admin", users: 2, color: "bg-red-500" },
    { name: "Hospital Admin", users: 42, color: "bg-blue-500" },
    { name: "Department Head", users: 156, color: "bg-green-500" },
    { name: "Staff", users: 1240, color: "bg-yellow-500" },
];

// Helper component for a single role item
const RoleCard = ({ name, users, color }: Role) => (
    // Using Card component for the border and shadow effect
    // {/* <Card className="p-4 flex flex-row items-center justify-between hover:bg-gray-50 transition-transform cursor-pointer mb-3 hover:scale-y-105"> */}
    <Card className="p-4 flex flex-row items-center justify-between cursor-pointer mb-3 transform transition-all duration-200 hover:bg-gray-50 hover:translate-x-2">
        <div className="flex items-start flex-col">
            <div className="flex items-center space-x-2">
                {/* Colored Dot */}
                <div className={`w-2 h-2 rounded-full ${color}`} />

                {/* Role Name */}
                <span className="text-base font-semibold">{name}</span>
            </div>

            {/* Active Users Count */}
            <p className="text-sm text-gray-500 ml-4 mt-0.5">
                {users} active users
            </p>
        </div>

        {/* Configure Button */}
        <Button variant="outline">Configure</Button>
    </Card>
);


// Main component for the User Roles List
export function UserManagementSettings() {
    return (
        // <div className="space-y-4">
        //   <h1 className="text-xl font-semibold mb-4">User Roles & Permissions</h1>
        <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold mb-6">Language Settings</h2>

            <div className="p-0"> {/* Main container for the roles list */}
                {rolesData.map((role) => (
                    <RoleCard
                        key={role.name}
                        name={role.name}
                        users={role.users}
                        color={role.color}
                    />
                ))}
            </div>
        </Card>
    );
}