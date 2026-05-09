import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Layout from "./components/Layout";
import Explore from "./pages/Explore";
import Globe from "./pages/Globe";
import Home from "./pages/Home";
import StatesMap from "./pages/StatesMap";
import Timeline from "./pages/Timeline";

const rootRoute = createRootRoute({
  component: Layout,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const globeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/globe",
  component: Globe,
});

const statesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/states",
  component: StatesMap,
});

const timelineRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/timeline",
  component: Timeline,
});

const exploreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/explore",
  component: Explore,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  globeRoute,
  statesRoute,
  timelineRoute,
  exploreRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
