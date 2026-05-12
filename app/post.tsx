import { ROUTES } from "@/src/constants/routes";
import { Redirect } from "expo-router";

export default function PostAliasRoute() {
  return <Redirect href={ROUTES.tabs.posts} />;
}
