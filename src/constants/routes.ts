export const ROUTES = {
  tabs: {
    posts: "/(drawer)/(tabs)/posts" as const,
    users: "/(drawer)/(tabs)/users" as const,
    albums: "/(drawer)/(tabs)/albums" as const,
  },
  tools: "/tools" as const,
  onboarding: "/onboarding" as const,
  postAlias: "/post" as const,
  details: {
    post: (id: number | string) => ({
      pathname: "/posts/[id]" as const,
      params: { id: String(id) },
    }),
    user: (id: number | string) => ({
      pathname: "/users/[id]" as const,
      params: { id: String(id) },
    }),
    album: (id: number | string) => ({
      pathname: "/albums/[id]" as const,
      params: { id: String(id) },
    }),
  },
} as const;
