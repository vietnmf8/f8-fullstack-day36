import DefaultLayout from "@/layouts/DefaultLayout";
import paths from "./configs/path";
import {
  ActivityPage,
  CreatePage,
  FollowingPage,
  GhostPostsPage,
  HomePage,
  PostDetailPage,
  ProfilePage,
  SearchPage,
} from "@/pages";

const routes = [
  {
    layout: DefaultLayout,
    children: [
      { path: paths.home, component: HomePage },
      { path: paths.following, component: FollowingPage },
      { path: paths.ghost_posts, component: GhostPostsPage },
      { path: paths.search, component: SearchPage },
      { path: paths.create, component: CreatePage },
      { path: paths.activity, component: ActivityPage },
      { path: paths.profile, component: ProfilePage },
      { path: paths.postDetail, component: PostDetailPage },
    ],
  },
];

export default routes;
