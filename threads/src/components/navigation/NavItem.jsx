import { cn } from "@/lib/utils";
import { NavLink } from "react-router";
import { buttonVariants } from "@/components/ui";

// eslint-disable-next-line no-unused-vars
function NavItem({ path, icon: Icon, isEnd = false }) {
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

export default NavItem;
