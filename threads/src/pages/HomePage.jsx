import { PostCard } from "@/components/post";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui";
import FeedLayout from "@/layouts/FeedLayout.jsx";
import { useEffect, useState } from "react";

function HomePage() {
  /* ==========================================================
   * State
   * ==========================================================*/
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  /* ==========================================================
   * Side Effect
   * ==========================================================*/

  useEffect(() => {
    setIsLoading(true);

    /* Gọi API posts */
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=50")
      .then((res) => res.json())
      .then((data) => {
        const uniqueUserPosts = [];
        const seenUserIds = new Set();
        for (const post of data) {
          if (!seenUserIds.has(post.userId)) {
            uniqueUserPosts.push(post);
            seenUserIds.add(post.userId);
          }
          if (uniqueUserPosts.length >= 5) {
            break;
          }
        }

        // Fetch thông tin user cho từng post
        const userPromises = uniqueUserPosts.map((post) =>
          fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`)
            .then((res) => res.json())
            .then((user) => ({
              ...post,
              author: {
                name: user.name,
                username: user.username,
                avatarUrl: "https://avatar.iran.liara.run/public",
              },
            })),
        );

        // Đợi tất cả user fetch xong
        return Promise.all(userPromises);
      })
      .then((postsWithUsers) => {
        setPosts(postsWithUsers);
      })
      .catch((error) => console.error("Error fetching posts:", error))
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  /* ==========================================================
   * Function
   * ==========================================================*/

  /* Hàm render các bài posts */
  const renderPosts = () => {
    if (isLoading) {
      return <div className="p-4 text-center">Đang tải bài viết...</div>;
    }

    return (
      <div className="flex flex-col">
        {posts.map((post) => {
          const augmentedPost = {
            ...post,
            content: post.body,
            time: `${post.id} giờ`,
            contentType: "text",
            stats: {
              likes: `${post.id}K`,
              replies: post.id * 2,
              reposts: `${post.id}`,
              shares: "1K",
            },
          };

          return <PostCard key={post.id} post={augmentedPost} />;
        })}
      </div>
    );
  };
  /* ==========================================================
   * JSX
   * ==========================================================*/

  return (
    <FeedLayout>
      <Tabs defaultValue="for_you" className="w-full sm:hidden">
        <TabsList className="bg-background sticky top-14 z-30 grid h-12 w-full grid-cols-2 rounded-none border-b p-0">
          <TabsTrigger
            value="for_you"
            className="dark:data-[state=active]:bg-background dark:data-[state=active]:border-foreground data-[state=active]:border-foreground data-[state=active]:text-foreground text-none rounded-none border-0 border-b border-transparent text-base data-[state=active]:shadow-none"
          >
            Dành cho bạn
          </TabsTrigger>

          <TabsTrigger
            value="following"
            className="dark:data-[state=active]:bg-background dark:data-[state=active]:border-foreground data-[state=active]:border-foreground text-none data-[state=active]:text-foreground text-none rounded-none border-0 border-b border-transparent text-base data-[state=active]:shadow-none"
          >
            Đang theo dõi
          </TabsTrigger>
        </TabsList>

        {/* For You */}
        <TabsContent value="for_you">{renderPosts()}</TabsContent>

        {/* Following */}
        <TabsContent value="following">
          <div className="text-muted-foreground flex flex-col p-4 text-center">
            <p>Following...</p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Desktop List */}
      <div className="hidden flex-col sm:flex">{renderPosts()}</div>
    </FeedLayout>
  );
}

export default HomePage;
