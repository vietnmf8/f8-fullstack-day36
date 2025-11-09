import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage, Button } from "@/components/ui";

function NewPostInput({ className }) {
  const currentUser = {
    name: "User",
    avatarUrl: "https://avatar.iran.liara.run/public/girl",
  };
  return (
    <div
      className={cn(
        "hidden items-center gap-3 p-4 sm:flex", // Hiện từ sm:
        className,
      )}
    >
      {/* Avatar người dùng */}
      <Avatar className="size-10">
        <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
        <AvatarFallback>{currentUser.name.substring(0, 2)}</AvatarFallback>
      </Avatar>

      <span className="text-muted-foreground flex-1">Hôm nay bạn thế nào?</span>

      <Button variant="outline">Đăng</Button>
    </div>
  );
}

export default NewPostInput;
