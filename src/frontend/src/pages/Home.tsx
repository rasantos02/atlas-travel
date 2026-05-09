import { useNavigate } from "@tanstack/react-router";
import {
  Award,
  Calendar,
  Compass,
  Globe2,
  Lock,
  MapIcon,
  TrendingUp,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useStats } from "../lib/backend-client";
import { CONTINENTS } from "../types";

// ─── Nav Cards ──────────────────────────────────────────────────────────────

const NAV_CARDS = [
  {
    to: "/globe",
    label: "Globe",
    icon: Globe2,
    description: "3D interactive world",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    glow: "hover:border-blue-500/50 hover:shadow-blue-500/10",
  },
  {
    to: "/states",
    label: "US States",
    icon: MapIcon,
    description: "50 US states",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    glow: "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
  },
  {
    to: "/timeline",
    label: "Timeline",
    icon: Calendar,
    description: "Your trip history",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    glow: "hover:border-amber-500/50 hover:shadow-amber-500/10",
  },
  {
    to: "/explore",
    label: "Explore",
    icon: Compass,
    description: "Browse countries",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    glow: "hover:border-purple-500/50 hover:shadow-purple-500/10",
  },
] as const;

// ─── Milestone Definitions ───────────────────────────────────────────────────

interface MilestoneDef {
  key: string;
  label: string;
  subLabel: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  iconColor: string;
}

const COUNTRY_MILESTONES: MilestoneDef[] = [
  {
    key: "explorer",
    label: "Explorer",
    subLabel: "10 Countries",
    colorClass: "text-blue-400",
    bgClass: "bg-blue-500/10",
    borderClass: "border-blue-500/30",
    iconColor: "text-blue-400",
  },
  {
    key: "adventurer",
    label: "Adventurer",
    subLabel: "25 Countries",
    colorClass: "text-purple-400",
    bgClass: "bg-purple-500/10",
    borderClass: "border-purple-500/30",
    iconColor: "text-purple-400",
  },
  {
    key: "globetrotter",
    label: "Globetrotter",
    subLabel: "50 Countries",
    colorClass: "text-orange-400",
    bgClass: "bg-orange-500/10",
    borderClass: "border-orange-500/30",
    iconColor: "text-orange-400",
  },
  {
    key: "world_traveler",
    label: "World Traveler",
    subLabel: "100 Countries",
    colorClass: "text-amber-400",
    bgClass: "bg-amber-400/10",
    borderClass: "border-amber-400/30",
    iconColor: "text-amber-400",
  },
];

// ─── Stat Card ───────────────────────────────────────────────────────────────

function StatCard({
  value,
  label,
  sub,
  colorClass,
  accentClass,
  loading,
}: {
  value: string | number;
  label: string;
  sub?: string;
  colorClass: string;
  accentClass: string;
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="surface-card p-5 flex flex-col gap-2 overflow-hidden relative">
        <div className="skeleton h-9 w-16" />
        <div className="skeleton h-3 w-20" />
        <div className="skeleton h-3 w-14" />
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-muted" />
      </div>
    );
  }

  return (
    <div className="surface-card p-5 flex flex-col gap-1 overflow-hidden relative group transition-smooth hover:-translate-y-0.5 hover:shadow-elevated">
      <div
        className={`text-3xl font-display font-bold tabular-nums ${colorClass}`}
      >
        {value}
      </div>
      {sub && (
        <div className="text-xs text-muted-foreground tabular-nums">{sub}</div>
      )}
      <div className="text-sm text-muted-foreground">{label}</div>
      <div
        className={`absolute bottom-0 left-0 right-0 h-0.5 ${accentClass} opacity-60 group-hover:opacity-100 transition-smooth`}
      />
    </div>
  );
}

// ─── Continent Bar ───────────────────────────────────────────────────────────

function ContinentBar({
  name,
  visited,
  total,
  mounted,
}: {
  name: string;
  visited: number;
  total: number;
  mounted: boolean;
}) {
  const pct = total > 0 ? Math.round((visited / total) * 100) : 0;

  return (
    <div>
      <div className="flex justify-between mb-1.5 text-sm">
        <span className="text-foreground font-medium">{name}</span>
        <span className="text-muted-foreground tabular-nums">
          {visited} / {total}
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out progress-fill"
          style={{ width: mounted ? `${pct}%` : "0%" }}
        />
      </div>
    </div>
  );
}

// ─── Milestone Badge ─────────────────────────────────────────────────────────

function MilestoneBadge({
  def,
  earned,
}: {
  def: MilestoneDef;
  earned: boolean;
}) {
  if (earned) {
    return (
      <div
        className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border ${def.bgClass} ${def.borderClass} transition-smooth hover:scale-105`}
      >
        <Award className={`w-4 h-4 flex-shrink-0 ${def.iconColor}`} />
        <div>
          <div
            className={`text-xs font-semibold leading-tight ${def.colorClass}`}
          >
            {def.label}
          </div>
          <div className="text-xs text-muted-foreground leading-tight">
            {def.subLabel}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-border/50 bg-muted/20 opacity-40">
      <Lock className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
      <div>
        <div className="text-xs font-semibold leading-tight text-muted-foreground">
          {def.label}
        </div>
        <div className="text-xs text-muted-foreground/70 leading-tight">
          {def.subLabel}
        </div>
      </div>
    </div>
  );
}

// ─── Continent Complete Badge ────────────────────────────────────────────────

function ContinentBadge({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border bg-emerald-500/10 border-emerald-500/30 transition-smooth hover:scale-105">
      <Award className="w-4 h-4 flex-shrink-0 text-emerald-400" />
      <div>
        <div className="text-xs font-semibold leading-tight text-emerald-400">
          {name}
        </div>
        <div className="text-xs text-muted-foreground leading-tight">
          Complete!
        </div>
      </div>
    </div>
  );
}

// ─── Animated Background Orbs ────────────────────────────────────────────────

function HeroOrbs() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-blue-600/8 blur-3xl animate-pulse"
        style={{ animationDuration: "4s" }}
      />
      <div
        className="absolute top-10 right-0 w-60 h-60 rounded-full bg-emerald-600/6 blur-3xl animate-pulse"
        style={{ animationDuration: "6s", animationDelay: "1s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 w-48 h-48 rounded-full bg-purple-600/6 blur-3xl animate-pulse"
        style={{ animationDuration: "5s", animationDelay: "2s" }}
      />
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function Home() {
  const navigate = useNavigate();
  const { data: stats, isLoading } = useStats();
  const [barsMounted, setBarsMounted] = useState(false);
  const barsRef = useRef<HTMLDivElement>(null);

  // Animate bars in on mount (or when data arrives)
  useEffect(() => {
    if (!stats) return;
    const timer = setTimeout(() => setBarsMounted(true), 100);
    return () => clearTimeout(timer);
  }, [stats]);

  // Animate bars in when section scrolls into view
  useEffect(() => {
    if (!barsRef.current || barsMounted) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setBarsMounted(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(barsRef.current);
    return () => observer.disconnect();
  }, [barsMounted]);

  const totalVisited = stats
    ? Number(stats.countries_visited) + Number(stats.countries_lived)
    : 0;
  const totalCountries = stats ? Number(stats.countries_total) : 194;

  // Build continent map from backend data
  const continentMap = new Map(
    (stats?.by_continent ?? []).map((c) => [
      c.continent,
      { visited: Number(c.visited) + Number(c.lived), total: Number(c.total) },
    ]),
  );

  // Parse earned milestones from backend strings
  const earnedMilestoneSet = new Set(
    (stats?.milestones ?? []).map((m) => m.toLowerCase().replace(/\s+/g, "_")),
  );

  // Check which country milestones are earned
  const milestoneThresholds: Record<string, number> = {
    explorer: 10,
    adventurer: 25,
    globetrotter: 50,
    world_traveler: 100,
  };

  const isCountryMilestoneEarned = (key: string) => {
    // Check backend milestones string array first
    if (earnedMilestoneSet.has(key)) return true;
    // Fallback: check threshold against current count
    const threshold = milestoneThresholds[key];
    return threshold ? totalVisited >= threshold : false;
  };

  // Find completed continents
  const completedContinents = CONTINENTS.filter((name) => {
    const data = continentMap.get(name);
    return data && data.total > 0 && data.visited >= data.total;
  });

  const hasMilestones =
    COUNTRY_MILESTONES.some((m) => isCountryMilestoneEarned(m.key)) ||
    completedContinents.length > 0;

  const statItems = [
    {
      value: isLoading ? "—" : totalVisited,
      label: "Countries Visited",
      sub: `of ${totalCountries}`,
      colorClass: "text-blue-400",
      accentClass: "bg-blue-500",
    },
    {
      value: isLoading ? "—" : Number(stats?.countries_lived ?? 0n),
      label: "Countries Lived In",
      colorClass: "text-amber-400",
      accentClass: "bg-amber-500",
    },
    {
      value: isLoading ? "—" : Number(stats?.countries_wishlist ?? 0n),
      label: "On Wishlist",
      colorClass: "text-emerald-400",
      accentClass: "bg-emerald-500",
    },
    {
      value: isLoading ? "—" : Number(stats?.trips_total ?? 0n),
      label: "Total Trips",
      colorClass: "text-purple-400",
      accentClass: "bg-purple-500",
    },
    {
      value: isLoading ? "—" : Number(stats?.days_abroad ?? 0n),
      label: "Days Abroad",
      colorClass: "text-sky-400",
      accentClass: "bg-sky-400",
    },
    {
      value: isLoading
        ? "—"
        : (stats?.by_continent ?? []).filter(
            (c) => Number(c.visited) + Number(c.lived) > 0,
          ).length,
      label: "Continents Explored",
      sub: "of 6",
      colorClass: "text-rose-400",
      accentClass: "bg-rose-400",
    },
  ];

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* ── Hero ─────────────────────────────────────────── */}
        <div className="relative rounded-2xl overflow-hidden bg-card border border-border mb-10 px-8 py-12">
          <HeroOrbs />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-5">
              <Globe2 className="w-3 h-3" />
              Personal Travel Tracker
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold mb-3 bg-gradient-to-r from-blue-400 via-primary to-emerald-400 bg-clip-text text-transparent leading-tight">
              Atlas
            </h1>
            <p className="text-muted-foreground text-lg max-w-sm leading-relaxed">
              Your world, tracked.
            </p>
            {!isLoading && stats && totalVisited > 0 && (
              <p className="mt-3 text-sm text-foreground/60">
                <span className="text-foreground font-semibold">
                  {totalVisited}
                </span>{" "}
                countries visited •{" "}
                <span className="text-foreground font-semibold">
                  {Number(stats.trips_total)}
                </span>{" "}
                trips logged
              </p>
            )}
          </div>
        </div>

        {/* ── Stats Grid ───────────────────────────────────── */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10"
          data-ocid="stats-grid"
        >
          {statItems.map((s) => (
            <StatCard key={s.label} {...s} loading={isLoading} />
          ))}
        </div>

        {/* ── Continent Progress ───────────────────────────── */}
        <div
          ref={barsRef}
          className="surface-card p-6 mb-6"
          data-ocid="continent-progress"
        >
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground tracking-wide uppercase">
              Progress by Continent
            </h2>
          </div>
          {isLoading ? (
            <div className="flex flex-col gap-5">
              {["af", "as", "eu", "na", "oc", "sa"].map((k) => (
                <div key={k} className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <div className="skeleton h-3.5 w-28" />
                    <div className="skeleton h-3.5 w-10" />
                  </div>
                  <div className="h-2 bg-muted rounded-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {CONTINENTS.map((name) => {
                const data = continentMap.get(name) ?? { visited: 0, total: 0 };
                return (
                  <ContinentBar
                    key={name}
                    name={name}
                    visited={data.visited}
                    total={data.total}
                    mounted={barsMounted}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* ── Milestones ───────────────────────────────────── */}
        <div className="surface-card p-6 mb-6" data-ocid="milestones-section">
          <div className="flex items-center gap-2 mb-5">
            <Award className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-semibold text-foreground tracking-wide uppercase">
              Milestones
            </h2>
            {!isLoading && hasMilestones && (
              <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 font-medium">
                {COUNTRY_MILESTONES.filter((m) =>
                  isCountryMilestoneEarned(m.key),
                ).length + completedContinents.length}{" "}
                earned
              </span>
            )}
          </div>

          {isLoading ? (
            <div className="flex flex-wrap gap-2">
              {["m1", "m2", "m3", "m4"].map((k) => (
                <div key={k} className="skeleton h-12 w-32 rounded-xl" />
              ))}
            </div>
          ) : (
            <>
              {/* Country milestones */}
              <div className="mb-4">
                <div className="text-xs text-muted-foreground mb-2.5 uppercase tracking-wider">
                  Countries
                </div>
                <div className="flex flex-wrap gap-2">
                  {COUNTRY_MILESTONES.map((def) => (
                    <MilestoneBadge
                      key={def.key}
                      def={def}
                      earned={isCountryMilestoneEarned(def.key)}
                    />
                  ))}
                </div>
              </div>

              {/* Continent completion badges */}
              <div>
                <div className="text-xs text-muted-foreground mb-2.5 uppercase tracking-wider">
                  Continent Completions
                </div>
                {completedContinents.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {completedContinents.map((name) => (
                      <ContinentBadge key={name} name={name} />
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-muted-foreground/60 italic py-1">
                    Visit every country on a continent to earn a completion
                    badge.
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* ── Quick Nav ────────────────────────────────────── */}
        <div className="mb-10">
          <h2 className="text-sm font-semibold text-foreground tracking-wide uppercase mb-4">
            Explore
          </h2>
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            data-ocid="nav-cards"
          >
            {NAV_CARDS.map((item) => (
              <button
                type="button"
                key={item.to}
                onClick={() => navigate({ to: item.to })}
                className={`surface-card p-5 text-left border transition-smooth hover:-translate-y-1 hover:shadow-elevated group ${item.glow}`}
                data-ocid={`nav-card-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${item.bg} border ${item.border} mb-4 transition-smooth group-hover:scale-110`}
                >
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div className="font-semibold text-sm text-foreground mb-1">
                  {item.label}
                </div>
                <div className="text-xs text-muted-foreground leading-snug">
                  {item.description}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── Footer ──────────────────────────────────────── */}
        <footer className="pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Built with love using caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
