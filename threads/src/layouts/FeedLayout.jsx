import { NewPostInput } from "@/components/common";
import { MainHeader } from "@/components/header";
import { Separator } from "@/components/ui/separator";
import paths from "@/configs/path";
import { useLocation } from "react-router";

function FeedLayout({ children }) {
  const location = useLocation();
  let title = "Dành cho bạn";
  if (location.pathname === paths.following) title = "Đang theo dõi";
  if (location.pathname === paths.ghost_posts) title = "Ghost posts";
  return (
    <div className="container flex min-h-screen max-w-2xl flex-col px-0">
      <MainHeader title={title} showDropDown={true} />
      <div className="sm:bg-card min-h-screen flex-1 p-2 sm:rounded-t-2xl sm:border">
        <NewPostInput />
        <Separator className="hidden sm:block" />
        {children}
      </div>
    </div>
  );
}

export default FeedLayout;
