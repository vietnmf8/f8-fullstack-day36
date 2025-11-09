import { MainHeader } from "@/components/header";
import { Search } from "lucide-react";

function SearchPage() {
  return (
    <div className="container flex min-h-screen max-w-2xl flex-col px-0">
      <MainHeader title="Tìm kiếm" />

      <div className="sm:bg-card min-h-screen flex-1 p-2 sm:rounded-t-2xl sm:border">
        <div className="relative m-2">
          <Search className="text-muted-foreground absolute top-1/2 left-3 size-5 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Tìm kiếm"
            className="bg-muted border-input text-foreground focus-visible:ring-ring h-10 w-full rounded-md border pr-4 pl-10 text-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          />
        </div>

        <div className="text-muted-foreground mt-7 text-center">
          Bắt đầu tìm kiếm người dùng...
        </div>
      </div>
    </div>
  );
}

export default SearchPage;
