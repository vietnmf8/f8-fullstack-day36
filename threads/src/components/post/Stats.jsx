import HeartIcon from "@/icons/heart.svg?react";
import MessageIcon from "@/icons/message.svg?react";
import RepostIcon from "@/icons/repost.svg?react";
import SendIcon from "@/icons/send.svg?react";

function Stats({ stats }) {
  return (
    <div className="text-muted-foreground flex items-center gap-4 pt-1 text-sm">
      <span className="flex items-center gap-1 text-xs">
        <HeartIcon className="size-5" />
        {stats.likes}
      </span>

      <span className="flex items-center gap-1 text-xs">
        <MessageIcon className="size-5" />
        {stats.replies}
      </span>

      <span className="flex items-center gap-1 text-xs">
        <RepostIcon className="size-5" />
        {stats.reposts}
      </span>

      <span className="flex items-center gap-1 text-xs">
        <SendIcon className="size-5" />
        {stats.shares}
      </span>
    </div>
  );
}

export default Stats;
