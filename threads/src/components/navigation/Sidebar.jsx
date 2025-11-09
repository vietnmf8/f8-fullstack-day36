import paths from "@/configs/path.js";
import { getProfilePath } from "@/configs/pathHelpers.js";
import ThreadsIcon from "@/icons/threads.svg?react";
import HomeIcon from "@/icons/homeNav.svg?react";
import SearchNavIcon from "@/icons/searchNav.svg?react";
import HeartNavIcon from "@/icons/heartNav.svg?react";
import UserNavIcon from "@/icons/userNav.svg?react";
import PlusNavIcon from "@/icons/plusNav.svg?react";
import ArrowLeftIcon from "@/icons/arrowLeft.svg?react";
import { Link, NavLink } from "react-router";
import { cn } from "@/lib/utils";
import SidebarNavItem from "./SidebarNavItem.jsx";
import {
  Button,
  buttonVariants,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";
import { Menu } from "lucide-react";

function Sidebar({ className }) {
  const currentUsername = "Bret";

  return (
    <nav
      className={cn(
        "bg-background fixed z-40 hidden min-h-screen w-20 flex-col items-center justify-between  py-4 sm:flex",
        className,
      )}
    >
      {/* Logo */}
      <div>
        <Link to={paths.home}>
          <ThreadsIcon className="fill-foreground size-8" />
        </Link>
      </div>

      {/* NavLink */}
      <div className="flex flex-col items-center gap-4">
        {/* Home */}
        <SidebarNavItem path={paths.home} icon={HomeIcon} isEnd={true} />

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
              "bg-foreground/10 h-12 w-15",
              isActive ? "stroke-foreground/50" : "stroke-muted-foreground/50",
            )
          }
        >
          <PlusNavIcon className="size-6" />
        </NavLink>

        {/* Heart */}
        <SidebarNavItem path={paths.activity} icon={HeartNavIcon} />

        {/* User - Link động đến profile */}
        <NavLink
          to={getProfilePath(currentUsername)}
          className={({ isActive }) =>
            cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              isActive ? "stroke-foreground" : "stroke-muted-foreground fill-none",
            )
          }
        >
          <UserNavIcon className="size-5" />
        </NavLink>
      </div>

      {/* Setting */}
      <div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="size-5" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="start"
            className="bg-popover w-60 rounded-2xl border-none p-2 font-semibold"
          >
            {/* Nhóm 1: Cài đặt */}
            <DropdownMenuItem className="flex p-3 text-base">
              Giao diện
              <ArrowLeftIcon className="ml-auto rotate-180" />
            </DropdownMenuItem>
            <DropdownMenuItem className="p-3 text-base">
              Thông tin chi tiết
            </DropdownMenuItem>
            <DropdownMenuItem className="p-3 text-base">
              Cài đặt
            </DropdownMenuItem>
            <DropdownMenuSeparator className="opacity-30" />

            {/* Nhóm 2: Hoạt động */}
            <DropdownMenuItem className="flex p-3 text-base">
              Bảng feed
              <ArrowLeftIcon className="ml-auto rotate-180" />
            </DropdownMenuItem>
            <DropdownMenuItem className="p-3 text-base">
              Đã lưu
            </DropdownMenuItem>
            <DropdownMenuItem className="p-3 text-base">
              Đã thích
            </DropdownMenuItem>
            <DropdownMenuSeparator className="opacity-30" />

            {/* Nhóm 3: Khác */}
            <DropdownMenuItem className="p-3 text-base">
              Báo cáo sự cố
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive p-3 text-base">
              Đăng xuất
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}

export default Sidebar;