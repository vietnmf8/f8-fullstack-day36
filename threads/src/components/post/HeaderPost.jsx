import React from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui";
import { MoreHorizontal } from "lucide-react";
import { getProfilePath } from "@/configs/pathHelpers.js";

function HeaderPost({ author, time }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Link
          to={getProfilePath(author.username)}
          className="font-semibold hover:underline"
        >
          {author.name}
        </Link>
        <span className="text-muted-foreground text-sm">{time}</span>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="text-muted-foreground size-5"
      >
        <MoreHorizontal />
      </Button>
    </div>
  );
}

export default HeaderPost;
