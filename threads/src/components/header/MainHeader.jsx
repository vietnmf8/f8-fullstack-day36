import { cn } from "@/lib/utils";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";
import paths from "@/configs/path";
import { ChevronDown, Ghost, PlusCircle } from "lucide-react";
import DropdownNavItem from "./DropdownNavItem";

function MainHeader({ className, title, showDropDown = false }) {
  return (
    <header
      className={cn(
        "bg-background",
        "sticky top-0 z-30 hidden h-16 items-center justify-center px-4 sm:flex",
        className,
      )}
    >
      <div
        variant="ghost"
        className="text-foreground mr-5 text-base font-semibold"
      >
        {title}
      </div>

      {showDropDown && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon-xs"
              className="rounded-full p-1"
            >
              <ChevronDown />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="center"
            className="bg-popover w-80 rounded-2xl border-none p-2 font-semibold"
          >
            <div className="flex items-center p-2 text-lg">
              Bảng Feed
              <Button variant="ghost" size="icon" className="ml-auto">
                <PlusCircle className="text-muted-foreground size-5" />
              </Button>
            </div>

            <DropdownMenuSeparator className="opacity-30" />

            <DropdownNavItem to={paths.home}>Dành cho bạn</DropdownNavItem>
            <DropdownNavItem to={paths.following}>
              Đang theo dõi
            </DropdownNavItem>
            <DropdownNavItem to={paths.ghost_posts} icon={Ghost}>
              Ghost posts
            </DropdownNavItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </header>
  );
}

export default MainHeader;
