import { Play } from "lucide-react";
import { Button } from "@/components/ui";
import WaveIcon from "@/icons/wave.svg?react";

function PostContent({ content, contentType }) {
  switch (contentType) {
    case "image":
      return (
        <img
          src={content}
          alt="Post content"
          className="mt-2 rounded-lg object-cover"
        />
      );

    case "audio":
      return (
        <div className="mt-2 flex w-fit max-w-full items-center gap-2 rounded-lg border p-3">
          <Button variant="outline" size="icon" className="rounded-full">
            <Play />
          </Button>

          <WaveIcon className="fill-foreground/40" />
        </div>
      );

    default:
      return <p>{content}</p>;
  }
}

export default PostContent;
