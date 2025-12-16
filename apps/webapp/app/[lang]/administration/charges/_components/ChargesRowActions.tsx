// /app/.../_components/ChargesRowActions.tsx
import { RowActionMenu } from "@/components/common/row-action-menu";
import { Pencil, Eye, Trash2 } from "lucide-react";
import { ReactNode } from "react";

interface RowAction {
  label: string;
  onClick?: () => void;
  icon?: ReactNode;
  variant?: "default" | "danger" | "success" | "info";
  disabled?: boolean;
}

export function ChargesRowActions({ onEdit, onView, onDelete, onPermission, userPermissions, mode }: any) {
  const rowActions: RowAction[] = [];

  // Always show Edit button
  rowActions.push({
    label: "Edit",
    icon: <Pencil className="w-4 h-4" />,
    onClick: onEdit,
    variant: "success",
  });

  // Always show View button for service tab
  if (mode === "service" && onView) {
    rowActions.push({
      label: "View",
      icon: <Eye className="w-4 h-4" />,
      onClick: onView,
      variant: "info",
    });
  }

  // Always show Delete button
  rowActions.push({
    label: "Delete",
    icon: <Trash2 className="w-4 h-4" />,
    onClick: onDelete,
    variant: "danger",
  });

  return <RowActionMenu actions={rowActions} />;
}

export default ChargesRowActions;
