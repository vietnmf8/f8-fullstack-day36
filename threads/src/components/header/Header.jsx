/* npm install vite-plugin-svgr */
import paths from "@/configs/path";
import ThreadsIcon from "@/icons/threads.svg?react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import ArrowLeftIcon from "@/icons/arrowLeft.svg?react";
import { cn } from "@/lib/utils";

function Header({ className }) {
  return (
    <header
      className={cn(
        "bg-background sticky top-0 z-40 grid w-full grid-cols-3 items-center p-4",
        className,
      )}
    >
      <div></div>

      {/* Logo */}
      <div className="flex justify-center">
        <Link to={paths.home}>
          <ThreadsIcon className="fill-foreground size-8" />
        </Link>
      </div>

      {/* Setting */}
      <div className="flex justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="size-5" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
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
    </header>
  );
}

export default Header;
