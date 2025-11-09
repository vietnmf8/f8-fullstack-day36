import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui";
import { NavLink } from "react-router";

// eslint-disable-next-line no-unused-vars
function SidebarNavItem({ path, icon: Icon, isEnd = false }) {
  return (
    <NavLink
      to={path}
      end={isEnd}
      className={({ isActive }) =>
        cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          isActive ? "stroke-foreground" : "stroke-muted-foreground fill-none",
        )
      }
    >
      <Icon className="size-5" />
    </NavLink>
  );
}

export default SidebarNavItem;
