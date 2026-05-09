import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Clock, Compass, Globe2, Home, MapIcon, MapPin } from "lucide-react";

const NAV_LINKS = [
  { to: "/", label: "Home", icon: Home, exact: true },
  { to: "/globe", label: "Globe", icon: Globe2, exact: false },
  { to: "/states", label: "US States", icon: MapIcon, exact: false },
  { to: "/timeline", label: "Timeline", icon: Clock, exact: false },
  { to: "/explore", label: "Explore", icon: Compass, exact: false },
] as const;

export default function Layout() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const isActive = (to: string, exact: boolean) => {
    if (exact) return currentPath === to;
    return currentPath === to || currentPath.startsWith(`${to}/`);
  };

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Header / Navbar */}
      <header className="flex-shrink-0 bg-card border-b border-border shadow-subtle z-40">
        <nav className="flex items-center h-14 px-4 lg:px-6 gap-1">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 mr-6 group"
            data-ocid="nav-brand"
          >
            <div className="w-7 h-7 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center transition-smooth group-hover:bg-primary/20">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <span className="font-display font-semibold text-lg tracking-tight text-foreground">
              Atlas
            </span>
          </Link>

          {/* Nav links */}
          <div
            className="flex items-center gap-0.5 flex-1"
            data-ocid="nav-links"
          >
            {NAV_LINKS.map(({ to, label, icon: Icon, exact }) => {
              const active = isActive(to, exact);
              return (
                <Link
                  key={to}
                  to={to}
                  className={[
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                  ].join(" ")}
                  data-ocid={`nav-link-${label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main content */}
      <main
        className="flex-1 overflow-hidden bg-background"
        data-ocid="main-content"
      >
        <Outlet />
      </main>
    </div>
  );
}
