import { Link } from "react-router";
import { getPostDetailPath } from "@/configs/pathHelpers.js";
import { AvatarPost, HeaderPost, PostContent, Stats } from "@/components/post";

function PostCard({ post }) {
  const { author, time, content, stats, contentType, id } = post;

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 border-b p-4">
      {/* Avatar */}
      <AvatarPost author={author} />

      <div>
        <HeaderPost author={author} time={time} />
        <Link to={getPostDetailPath(author.username, id)}>
          <div className="py-1">
            <PostContent content={content} contentType={contentType} />
          </div>
          <Stats stats={stats} />
        </Link>
      </div>
    </div>
  );
}

export default PostCard;
