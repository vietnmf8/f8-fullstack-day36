import paths from "@/configs/path.js";
import { getProfilePath } from "@/configs/pathHelpers.js";
import NavItem from "./NavItem.jsx";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui";
import { NavLink } from "react-router";
import HeartNavIcon from "@/icons/heartNav.svg?react";
import UserNavIcon from "@/icons/userNav.svg?react";
import PlusNavIcon from "@/icons/plusNav.svg?react";
import HomeIcon from "@/icons/homeNav.svg?react";
import SearchNavIcon from "@/icons/searchNav.svg?react";

function FooterNav({ className }) {
  const currentUsername = "Bret";

  return (
    <nav
      className={cn("bg-popover fixed bottom-0 left-0 z-40 w-full", className)}
    >
      <div className="flex h-14 items-center justify-around px-2">
        {/* Home */}
        <NavItem path={paths.home} icon={HomeIcon} isEnd={true} />

        {/* Search */}
        <NavLink
          to={paths.search}
          className={({ isActive }) =>
            cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              isActive ? "fill-foreground" : "fill-muted-foreground",
            )
          }
        >
          <SearchNavIcon className="size-5" />
        </NavLink>

        {/* Add */}
        <NavLink
          to={paths.create}
          className={({ isActive }) =>
            cn(
              buttonVariants({
                variant: "outline",
                size: "icon",
              }),
              "bg-foreground/10 h-10 w-20",
              isActive ? "stroke-foreground/50" : "stroke-muted-foreground/50",
            )
          }
        >
          <PlusNavIcon className="size-6" />
        </NavLink>

        {/* Activity */}
        <NavItem path={paths.activity} icon={HeartNavIcon} />

        {/* User - Link động đến profile */}
        <NavLink
          to={getProfilePath(currentUsername)}
          className={({ isActive }) =>
            cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              isActive
                ? "stroke-foreground"
                : "stroke-muted-foreground fill-none",
            )
          }
        >
          <UserNavIcon className="size-5" />
        </NavLink>
      </div>
    </nav>
  );
}

export default FooterNav;
