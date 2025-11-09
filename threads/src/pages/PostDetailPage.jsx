import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { MainHeader } from "@/components/header";
import { PostCard } from "@/components/post";
import { Separator } from "@/components/ui";

function PostDetailPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  const [postAuthor, setPostAuthor] = useState(null);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  /* ==========================================================
   * Side Effect: Gọi API
   * ==========================================================*/
  useEffect(() => {
    if (!id) return;
    setIsLoading(true);

    setPost(null);
    setPostAuthor(null);
    setComments([]);

    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(async (postRes) => {
        if (!postRes.ok) throw new Error("Failed to fetch post");
        const postData = await postRes.json();
        setPost(postData);

        return Promise.all([
          fetch(
            `https://jsonplaceholder.typicode.com/users/${postData.userId}`,
          ),
          fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`),
        ]);
      })
      .then(async ([authorRes, commentsRes]) => {
        if (!authorRes.ok || !commentsRes.ok)
          throw new Error("Failed to fetch author or comments");

        const authorData = await authorRes.json();
        const commentsData = await commentsRes.json();

        setPostAuthor(authorData);
        setComments(commentsData);
      })
      .catch((err) => console.error(err))
      .finally(() => setIsLoading(false));
  }, [id]);

  /* ==========================================================
   * JSX
   * ==========================================================*/
  return (
    <div className="container flex min-h-screen max-w-2xl flex-col px-0">
      <MainHeader title="Bài viết" />

      <div className="sm:bg-card min-h-screen flex-1 sm:rounded-t-2xl sm:border">
        {isLoading && <div className="p-4 text-center">Đang tải...</div>}

        {!isLoading && post && postAuthor && (
          <>
            <PostCard
              post={{
                ...post,
                content: post.body,
                author: {
                  name: postAuthor.name,
                  username: postAuthor.username,
                  avatarUrl: "https://avatar.iran.liara.run/public/boy",
                },
                time: `${post.id} giờ`,
                stats: {
                  likes: `${post.id}K`,
                  replies: post.id * 2,
                  reposts: `${post.id}`,
                  shares: "1K",
                },
                contentType: "text",
              }}
            />

            <Separator />

            <div className="flex flex-col">
              {comments.map((comment) => {
                const commentAsPost = {
                  id: comment.id,
                  content: comment.body,
                  contentType: "text",
                  author: {
                    name: comment.email.split("@")[0],
                    username: comment.email.split("@")[0],
                    avatarUrl: "https://avatar.iran.liara.run/public/person",
                  },
                  time: `${comment.id % 12 || 1} giờ`,
                  stats: {
                    likes: comment.id % 10,
                    replies: 0,
                    reposts: 0,
                    shares: 0,
                  },
                };
                return <PostCard key={comment.id} post={commentAsPost} />;
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default PostDetailPage;
