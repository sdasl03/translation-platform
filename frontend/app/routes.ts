import {
  type RouteConfig,
  route,
} from "@react-router/dev/routes";

export default [
    route("", "views/home/home.tsx"),
    route("channel/:channelId", "views/channel/channel.tsx")
] satisfies RouteConfig;