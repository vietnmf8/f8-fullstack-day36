import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { MainHeader } from "@/components/header";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
} from "@/components/ui";
import { PostCard } from "@/components/post";
import { Bell, MoreHorizontal } from "lucide-react";

function ProfilePage() {
  /* ==========================================================
   * Lấy username từ URL params (bỏ @ ở đầu nếu có)
   * ==========================================================*/
  const { username } = useParams();
  const cleanUsername = username?.startsWith("@")
    ? username.slice(1)
    : username;

  /* ==========================================================
   * State
   * ==========================================================*/
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ==========================================================
   * Function
   * ==========================================================*/
  const handleTabClick = (event) => {
    const clickedTab = event.currentTarget;

    clickedTab.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  /* ==========================================================
   * Side Effect:
   * ==========================================================*/
  useEffect(() => {
    setIsLoading(true);
    setError(null);

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then((users) => {
        const foundUser = users.find(
          (u) => u.username.toLowerCase() === cleanUsername.toLowerCase(),
        );

        if (!foundUser) {
          throw new Error("User not found");
        }

        setUser(foundUser);

        return fetch(
          `https://jsonplaceholder.typicode.com/users/${foundUser.id}/posts`,
        );
      })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch posts");
        return res.json();
      })
      .then((postsData) => {
        setPosts(postsData);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [cleanUsername]);

  /* ==========================================================
   * Function: Render danh sách posts
   * ==========================================================*/
  function renderPosts() {
    return posts.map((post) => {
      const augmentedPost = {
        ...post,
        content: post.body,
        author: {
          name: user.name,
          username: user.username,
          avatarUrl: "https://avatar.iran.liara.run/public/boy",
        },
        time: `${post.id}h`,
        stats: {
          likes: `${post.id}K`,
          replies: post.id * 2,
          reposts: `${post.id}`,
          shares: "1K",
        },
        contentType: "text",
      };
      return <PostCard key={post.id} post={augmentedPost} />;
    });
  }

  /* ==========================================================
   * JSX: Render giao diện Profile
   * ==========================================================*/
  return (
    <div className="container flex min-h-screen max-w-2xl flex-col px-0">
      <MainHeader
        title={
          isLoading
            ? "Tải..."
            : error
              ? "Không tìm thấy"
              : user
                ? user.username.toLowerCase()
                : "Không tìm thấy"
        }
      />

      <div className="sm:bg-card min-h-screen flex-1 sm:rounded-t-2xl sm:border">
        {/* Loading state */}
        {isLoading && <div className="p-4 text-center">Đang tải...</div>}

        {/* Error state */}
        {!isLoading && error && (
          <div className="text-destructive p-4 text-center">
            Không tìm thấy người dùng "@{cleanUsername}"
          </div>
        )}

        {/* Hiển thị thông tin user khi đã load xong */}
        {!isLoading && !error && user && (
          <>
            {/* Avatar & Name Section */}
            <div className="flex items-center justify-between p-4">
              <div>
                <h2 className="text-xl font-bold">{user.name}</h2>
                <p className="text-muted-foreground">
                  {user.username.toLowerCase()}
                </p>
              </div>
              <Avatar className="size-20">
                <AvatarImage src="https://avatar.iran.liara.run/public/boy" />
                <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
              </Avatar>
            </div>

            {/* Bio  */}
            <div className="p-4 pt-0">
              <p>{user.company.catchPhrase}</p>
            </div>

            {/* Followers & Action Icons */}
            <div className="flex items-center justify-between p-4 pt-0">
              <p className="text-muted-foreground">72 người theo dõi</p>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Bell className="size-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <MoreHorizontal className="size-5" />
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 p-4 pt-0">
              <Button variant="default" className="w-full">
                Theo dõi
              </Button>
              <Button variant="outline" className="w-full">
                Nhắc đến
              </Button>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="threads" className="w-full">
              <div className="overflow-x-auto scroll-smooth">
                <TabsList className="bg-background sm:bg-card flex h-12 w-max min-w-full rounded-none border-b p-0">
                  <TabsTrigger
                    value="threads"
                    onClick={handleTabClick}
                    className="dark:data-[state=active]:bg-background dark:sm:data-[state=active]:bg-card dark:data-[state=active]:border-foreground data-[state=active]:border-foreground data-[state=active]:text-foreground flex-1 rounded-none border-0 border-b-2 border-transparent px-4 text-base whitespace-nowrap data-[state=active]:shadow-none"
                  >
                    Thread
                  </TabsTrigger>
                  <TabsTrigger
                    value="replies"
                    onClick={handleTabClick}
                    className="dark:data-[state=active]:bg-background dark:sm:data-[state=active]:bg-card dark:data-[state=active]:border-foreground data-[state=active]:border-foreground data-[state=active]:text-foreground flex-1 rounded-none border-0 border-b-2 border-transparent px-4 text-base whitespace-nowrap data-[state=active]:shadow-none"
                  >
                    Thread trả lời
                  </TabsTrigger>
                  <TabsTrigger
                    value="media"
                    onClick={handleTabClick}
                    className="dark:data-[state=active]:bg-background dark:sm:data-[state=active]:bg-card dark:data-[state=active]:border-foreground data-[state=active]:border-foreground data-[state=active]:text-foreground flex-1 rounded-none border-0 border-b-2 border-transparent px-4 text-base whitespace-nowrap data-[state=active]:shadow-none"
                  >
                    File phương tiện
                  </TabsTrigger>
                  <TabsTrigger
                    value="reposts"
                    onClick={handleTabClick}
                    className="dark:data-[state=active]:bg-background dark:sm:data-[state=active]:bg-card dark:data-[state=active]:border-foreground data-[state=active]:border-foreground data-[state=active]:text-foreground flex-1 rounded-none border-0 border-b-2 border-transparent px-4 text-base whitespace-nowrap data-[state=active]:shadow-none"
                  >
                    Bài đăng lại
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* Tab Content: Threads */}
              <TabsContent value="threads">
                {posts.length === 0 ? (
                  <div className="text-muted-foreground p-4 text-center">
                    Chưa có bài viết nào.
                  </div>
                ) : (
                  renderPosts()
                )}
              </TabsContent>

              {/* Tab Content: Replies (Placeholder) */}
              <TabsContent value="replies">
                <div className="text-muted-foreground p-4 text-center">
                  Chưa có thread trả lời nào.
                </div>
              </TabsContent>

              {/* Tab Content: Media (Placeholder) */}
              <TabsContent value="media">
                <div className="text-muted-foreground p-4 text-center">
                  Chưa có file phương tiện nào.
                </div>
              </TabsContent>

              {/* Tab Content: Reposts (Placeholder) */}
              <TabsContent value="reposts">
                <div className="text-muted-foreground p-4 text-center">
                  Chưa có bài đăng lại nào.
                </div>
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
