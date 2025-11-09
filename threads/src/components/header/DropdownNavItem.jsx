import { NavLink } from "react-router";
import { DropdownMenuItem } from "@/components/ui";
import { Check } from "lucide-react";

function DropdownNavItem({ to, children, icon: Icon }) {
  return (
    <NavLink to={to} end={to === "/"}>
      {({ isActive }) => (
        <DropdownMenuItem className="flex items-center gap-3 p-3 text-base">
          <span className="flex-1">{children}</span>
          {isActive ? (
            <Check className="size-4" />
          ) : (
            Icon && <Icon className="text-muted-foreground size-4" />
          )}
        </DropdownMenuItem>
      )}
    </NavLink>
  );
}

export default DropdownNavItem;
