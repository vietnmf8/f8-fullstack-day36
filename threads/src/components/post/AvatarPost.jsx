import { Avatar, AvatarFallback, AvatarImage, Button } from "@/components/ui";
import PlusNavIcon from "@/icons/plusNav.svg?react";

function AvatarPost({ author }) {
  return (
    <div className="relative">
      <Avatar className="size-10">
        <AvatarImage src={author.avatarUrl} alt={author.name} />
        <AvatarFallback>{author.name.substring(0, 2)}</AvatarFallback>
      </Avatar>

      <Button
        className="border-background bg-foreground absolute top-6 left-6 size-5 rounded-full border-2"
        size="icon"
        aria-label="Submit"
      >
        <PlusNavIcon className="stroke-background size-3" />
      </Button>
    </div>
  );
}

export default AvatarPost;
