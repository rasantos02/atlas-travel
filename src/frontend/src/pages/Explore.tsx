import type { CountryPublic } from "@/backend";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCountries,
  useStats,
  useUpdateCountryStatus,
} from "@/lib/backend-client";
import { CONTINENTS, STATUS_LABELS, type TravelStatus } from "@/types";
import { Globe, Search, X } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

// ── Status config ─────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  string,
  { label: string; badgeClass: string; borderCss: string }
> = {
  visited: {
    label: "Visited",
    badgeClass: "status-visited",
    borderCss: "oklch(var(--status-visited) / 0.45)",
  },
  lived: {
    label: "Lived",
    badgeClass: "status-lived",
    borderCss: "oklch(var(--status-lived) / 0.45)",
  },
  wishlist: {
    label: "Wishlist",
    badgeClass: "status-wishlist",
    borderCss: "oklch(var(--status-wishlist) / 0.45)",
  },
};

const STATUS_NUM_CLASS: Record<string, string> = {
  visited: "text-[oklch(var(--status-visited))]",
  lived: "text-[oklch(var(--status-lived))]",
  wishlist: "text-[oklch(var(--status-wishlist))]",
};

const STATUS_FILTER_OPTIONS = [
  "All",
  "Visited",
  "Lived",
  "Wishlist",
  "Not Marked",
] as const;
type StatusFilter = (typeof STATUS_FILTER_OPTIONS)[number];

const SKELETON_KEYS = Array.from({ length: 12 }, (_, i) => `sk-${i}`);

// ── Country card ─────────────────────────────────────────────────────────────

function CountryCard({
  country,
  onClick,
}: {
  country: CountryPublic;
  onClick: () => void;
}) {
  const [imgError, setImgError] = useState(false);
  const statusCfg = country.status ? STATUS_CONFIG[country.status] : null;
  const borderColor = statusCfg
    ? statusCfg.borderCss
    : "oklch(var(--border) / 1)";

  return (
    <button
      type="button"
      onClick={onClick}
      className="group text-left w-full rounded-xl overflow-hidden bg-card transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      style={{ border: `1px solid ${borderColor}` }}
      data-ocid="country-card"
    >
      <div className="relative h-[110px] overflow-hidden bg-muted">
        {!imgError ? (
          <img
            src={`https://source.unsplash.com/320x220/?${encodeURIComponent(country.name)},landscape,travel`}
            alt={country.name}
            loading="lazy"
            className="w-full h-full object-cover transition-smooth group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted text-4xl select-none">
            {country.flag_emoji}
          </div>
        )}
        <span className="absolute top-2 left-2 text-lg leading-none drop-shadow-md select-none">
          {country.flag_emoji}
        </span>
        {statusCfg && (
          <span
            className={`absolute bottom-2 right-2 text-[10px] font-semibold px-1.5 py-0.5 rounded border ${statusCfg.badgeClass}`}
          >
            {statusCfg.label}
          </span>
        )}
        <div className="absolute inset-0 bg-background/0 group-hover:bg-background/10 transition-smooth" />
      </div>
      <div className="px-3 py-2.5">
        <p className="text-[13px] font-semibold text-foreground truncate">
          {country.name}
        </p>
      </div>
    </button>
  );
}

// ── Detail modal ─────────────────────────────────────────────────────────────

function CountryModal({
  country,
  onClose,
}: {
  country: CountryPublic;
  onClose: () => void;
}) {
  const [imgError, setImgError] = useState(false);
  const updateStatus = useUpdateCountryStatus();
  const statusCfg = country.status ? STATUS_CONFIG[country.status] : null;

  const handleStatus = useCallback(
    (status: TravelStatus) => {
      updateStatus.mutate({ iso: country.iso_alpha2, status });
    },
    [country.iso_alpha2, updateStatus],
  );

  const handleOverlayKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  const stopProp = useCallback((e: React.SyntheticEvent) => {
    e.stopPropagation();
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
      onKeyDown={handleOverlayKey}
      role="presentation"
      data-ocid="modal-overlay"
    >
      <dialog
        className="relative w-full max-w-md m-0 p-0 bg-card rounded-2xl border border-border overflow-hidden shadow-2xl"
        onClick={stopProp}
        onKeyDown={stopProp}
        open
        aria-label={country.name}
        data-ocid="country-modal"
      >
        <div className="relative h-[200px] bg-muted overflow-hidden">
          {!imgError ? (
            <img
              src={`https://source.unsplash.com/600x400/?${encodeURIComponent(country.name)},landscape,travel`}
              alt={country.name}
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-7xl select-none">
              {country.flag_emoji}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/70 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-background transition-smooth"
            aria-label="Close"
            data-ocid="modal-close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-4xl select-none">{country.flag_emoji}</span>
            <div>
              <h2 className="text-xl font-bold text-foreground">
                {country.name}
              </h2>
              <p className="text-sm text-muted-foreground">
                {country.continent}
              </p>
            </div>
            {statusCfg && (
              <span
                className={`ml-auto text-xs font-semibold px-2.5 py-1 rounded-full border ${statusCfg.badgeClass}`}
              >
                {statusCfg.label}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 mb-5">
            {[
              { label: "Capital", value: country.capital_city },
              { label: "ISO Code", value: country.iso_alpha2 },
            ].map((item) => (
              <div key={item.label} className="bg-muted/50 rounded-lg p-3">
                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {item.value || "—"}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground mb-2">Mark as:</p>
          <div className="grid grid-cols-4 gap-2" data-ocid="status-buttons">
            {(["visited", "lived", "wishlist", null] as TravelStatus[]).map(
              (s) => {
                const isActive =
                  country.status === s || (s === null && !country.status);
                const cfg = s ? STATUS_CONFIG[s] : null;
                return (
                  <button
                    type="button"
                    key={String(s)}
                    onClick={() => handleStatus(s)}
                    disabled={updateStatus.isPending}
                    className={`py-2 px-1 rounded-lg text-xs font-medium capitalize border transition-smooth disabled:opacity-50 ${
                      isActive && cfg
                        ? cfg.badgeClass
                        : isActive && !cfg
                          ? "bg-muted text-foreground border-border"
                          : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                    }`}
                    data-ocid={`status-btn-${s ?? "clear"}`}
                  >
                    {s ? STATUS_LABELS[s] : "Clear"}
                  </button>
                );
              },
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}

// ── Stats row ─────────────────────────────────────────────────────────────────

function StatsRow() {
  const { data: stats, isLoading } = useStats();

  const statCards = [
    {
      label: "Visited",
      value: stats
        ? Number(stats.countries_visited) + Number(stats.countries_lived)
        : null,
      numClass: STATUS_NUM_CLASS.visited,
      ocid: "stat-visited",
    },
    {
      label: "Lived",
      value: stats ? Number(stats.countries_lived) : null,
      numClass: STATUS_NUM_CLASS.lived,
      ocid: "stat-lived",
    },
    {
      label: "Wishlist",
      value: stats ? Number(stats.countries_wishlist) : null,
      numClass: STATUS_NUM_CLASS.wishlist,
      ocid: "stat-wishlist",
    },
    {
      label: "Total",
      value: stats
        ? `${Number(stats.countries_visited) + Number(stats.countries_lived)} / ${Number(stats.countries_total)}`
        : null,
      numClass: "text-muted-foreground",
      ocid: "stat-total",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {statCards.map((s) => (
        <div
          key={s.label}
          className="surface-card px-4 py-3 flex flex-col gap-0.5"
          data-ocid={s.ocid}
        >
          {isLoading ? (
            <Skeleton className="h-7 w-16 mb-1" />
          ) : (
            <span className={`text-2xl font-bold tabular-nums ${s.numClass}`}>
              {s.value ?? "—"}
            </span>
          )}
          <span className="text-xs text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function Explore() {
  const { data: countries = [], isLoading } = useCountries();
  const [search, setSearch] = useState("");
  const [selectedContinents, setSelectedContinents] = useState<Set<string>>(
    new Set(),
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [selectedCountry, setSelectedCountry] = useState<CountryPublic | null>(
    null,
  );

  const toggleContinent = useCallback((cont: string) => {
    setSelectedContinents((prev) => {
      const next = new Set(prev);
      if (next.has(cont)) next.delete(cont);
      else next.add(cont);
      return next;
    });
  }, []);

  const continentCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const q = search.toLowerCase();
    for (const c of countries) {
      if (q && !c.name.toLowerCase().includes(q)) continue;
      counts[c.continent] = (counts[c.continent] ?? 0) + 1;
    }
    return counts;
  }, [countries, search]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return countries.filter((c) => {
      if (q && !c.name.toLowerCase().includes(q)) return false;
      if (selectedContinents.size > 0 && !selectedContinents.has(c.continent))
        return false;
      if (statusFilter === "All") return true;
      if (statusFilter === "Not Marked") return !c.status;
      return c.status?.toLowerCase() === statusFilter.toLowerCase();
    });
  }, [countries, search, selectedContinents, statusFilter]);

  const grouped = useMemo(() => {
    const map: Record<string, CountryPublic[]> = {};
    for (const cont of CONTINENTS) {
      const list = filtered.filter((c) => c.continent === cont);
      if (list.length > 0) map[cont] = list;
    }
    return map;
  }, [filtered]);

  const handleOpenModal = useCallback((c: CountryPublic) => {
    setSelectedCountry(c);
  }, []);

  const modalCountry = useMemo(() => {
    if (!selectedCountry) return null;
    return (
      countries.find((c) => c.iso_alpha2 === selectedCountry.iso_alpha2) ??
      selectedCountry
    );
  }, [selectedCountry, countries]);

  return (
    <div className="h-full overflow-y-auto" data-ocid="explore-page">
      <div className="max-w-7xl mx-auto px-5 py-7">
        <StatsRow />

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder="Search countries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
            data-ocid="search-input"
          />
        </div>

        <div className="flex flex-col gap-3 mb-7">
          <div className="flex flex-wrap gap-2" data-ocid="continent-filters">
            {CONTINENTS.map((cont) => {
              const active = selectedContinents.has(cont);
              const count = continentCounts[cont] ?? 0;
              return (
                <button
                  type="button"
                  key={cont}
                  onClick={() => toggleContinent(cont)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-smooth ${
                    active
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-muted/50 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                  }`}
                  data-ocid={`continent-chip-${cont
                    .replace(/\s+/g, "-")
                    .toLowerCase()}`}
                >
                  {cont}
                  {count > 0 && (
                    <span
                      className={`ml-1.5 ${active ? "opacity-80" : "opacity-60"}`}
                    >
                      ({count})
                    </span>
                  )}
                </button>
              );
            })}
            {selectedContinents.size > 0 && (
              <button
                type="button"
                onClick={() => setSelectedContinents(new Set())}
                className="px-3 py-1.5 rounded-full text-xs text-muted-foreground border border-dashed border-border hover:border-destructive hover:text-destructive transition-smooth"
                data-ocid="clear-continents"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2" data-ocid="status-filters">
            {STATUS_FILTER_OPTIONS.map((s) => {
              const active = statusFilter === s;
              const cfg =
                s !== "All" && s !== "Not Marked"
                  ? STATUS_CONFIG[s.toLowerCase()]
                  : null;
              return (
                <button
                  type="button"
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-smooth ${
                    active && cfg
                      ? cfg.badgeClass
                      : active
                        ? "bg-secondary text-secondary-foreground border-border"
                        : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                  }`}
                  data-ocid={`status-filter-${s
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        {isLoading && (
          <div>
            <Skeleton className="h-5 w-24 mb-4" />
            <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-3">
              {SKELETON_KEYS.map((k) => (
                <div
                  key={k}
                  className="surface-card overflow-hidden rounded-xl"
                >
                  <Skeleton className="h-[110px] w-full rounded-none" />
                  <div className="p-3">
                    <Skeleton className="h-4 w-20" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!isLoading && filtered.length === 0 && (
          <div
            className="flex flex-col items-center justify-center py-24 text-center"
            data-ocid="empty-state"
          >
            <Globe className="w-12 h-12 text-muted-foreground/40 mb-4" />
            <p className="text-lg font-semibold text-foreground mb-1">
              No countries found
            </p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        )}

        {!isLoading &&
          Object.entries(grouped).map(([continent, list]) => (
            <section key={continent} className="mb-10">
              <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
                {continent}
                <span className="text-xs font-normal text-muted-foreground">
                  ({list.length})
                </span>
              </h2>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-3">
                {list.map((c) => (
                  <CountryCard
                    key={c.iso_alpha2}
                    country={c}
                    onClick={() => handleOpenModal(c)}
                  />
                ))}
              </div>
            </section>
          ))}
      </div>

      {modalCountry && (
        <CountryModal
          country={modalCountry}
          onClose={() => setSelectedCountry(null)}
        />
      )}
    </div>
  );
}
