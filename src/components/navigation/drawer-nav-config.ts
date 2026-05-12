import { Ionicons } from "@expo/vector-icons";
import { ROUTES } from "@/src/constants/routes";

export type AppRoutePath =
  | typeof ROUTES.tabs.posts
  | typeof ROUTES.tabs.users
  | typeof ROUTES.tabs.albums
  | typeof ROUTES.tools;

export type DrawerNavId = "posts" | "users" | "albums" | "tools";

export const drawerNavItems: {
  id: DrawerNavId;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  path: AppRoutePath;
}[] = [
  {
    id: "posts",
    title: "Posts",
    subtitle: "Latest discussions and highlights",
    icon: "newspaper-outline",
    path: ROUTES.tabs.posts,
  },
  {
    id: "users",
    title: "Users",
    subtitle: "Profiles, teams, and creators",
    icon: "people-outline",
    path: ROUTES.tabs.users,
  },
  {
    id: "albums",
    title: "Albums",
    subtitle: "Visual collections and moments",
    icon: "images-outline",
    path: ROUTES.tabs.albums,
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Appearance, media, and more",
    icon: "construct-outline",
    path: ROUTES.tools,
  },
];
