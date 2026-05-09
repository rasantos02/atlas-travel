import type { CountryPublic } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddTrip,
  useCountries,
  useDeleteTrip,
  useTrips,
  useUpdateTrip,
} from "@/lib/backend-client";
import type { AddTripPayload, Trip, UpdateTripPayload } from "@/types";
import { ChevronDown, ChevronUp, Plus, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatDateRange(start: string, end?: string): string {
  if (!end) return formatDate(start);
  return `${formatDate(start)} → ${formatDate(end)}`;
}

function tripLabel(trip: Trip, countries: CountryPublic[]): string {
  const country = countries.find((c) => c.iso_alpha2 === trip.country_iso);
  const countryName = country?.name ?? trip.country_iso;
  if (trip.city) return `${trip.city}, ${countryName}`;
  return countryName;
}

// subline no longer needed — label already includes full location
function tripSubline(_trip: Trip, _countries: CountryPublic[]): string {
  return "";
}

function flagEmoji(iso: string, countries: CountryPublic[]): string {
  return countries.find((c) => c.iso_alpha2 === iso)?.flag_emoji ?? "🌐";
}

function statusDotClass(iso: string, countries: CountryPublic[]): string {
  const country = countries.find((c) => c.iso_alpha2 === iso);
  const status = country?.status;
  if (status === "lived") return "dot-lived";
  if (status === "wishlist") return "dot-wishlist";
  return "dot-visited";
}

// ─── Country search dropdown ──────────────────────────────────────────────────

interface CountrySearchProps {
  countries: CountryPublic[];
  value: string;
  onSelect: (c: CountryPublic) => void;
  onClear: () => void;
  selectedIso: string;
}

function CountrySearch({
  countries,
  value,
  onSelect,
  onClear,
  selectedIso,
}: CountrySearchProps) {
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const results =
    query.length >= 2
      ? countries
          .filter(
            (c) =>
              c.name.toLowerCase().includes(query.toLowerCase()) ||
              c.iso_alpha2.toLowerCase().includes(query.toLowerCase()),
          )
          .slice(0, 8)
      : [];

  return (
    <div className="relative" ref={ref}>
      <div className="relative flex items-center">
        <Input
          placeholder="Search countries…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          className="pr-8"
          data-ocid="country-search-input"
          autoComplete="off"
        />
        {(query || selectedIso) && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              onClear();
              setOpen(false);
            }}
            className="absolute right-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Clear country"
          >
            <X size={14} />
          </button>
        )}
      </div>
      {open && results.length > 0 && (
        <div className="absolute z-50 mt-1 w-full bg-popover border border-border rounded-lg shadow-lg overflow-hidden">
          {results.map((c) => (
            <button
              key={c.iso_alpha2}
              type="button"
              onClick={() => {
                onSelect(c);
                setQuery(c.name);
                setOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-muted transition-colors text-left"
              data-ocid="country-search-result"
            >
              <span className="text-lg leading-none">{c.flag_emoji}</span>
              <span className="flex-1 font-medium min-w-0 truncate">
                {c.name}
              </span>
              <span className="text-muted-foreground text-xs shrink-0">
                {c.continent}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Trip form (shared add / edit) ────────────────────────────────────────────

interface TripFormFields {
  country_iso: string;
  country_name: string;
  city: string;
  start_date: string;
  end_date: string;
  notes: string;
}

const emptyForm: TripFormFields = {
  country_iso: "",
  country_name: "",
  city: "",
  start_date: "",
  end_date: "",
  notes: "",
};

interface TripFormProps {
  countries: CountryPublic[];
  initialValues?: TripFormFields;
  saving: boolean;
  submitLabel: string;
  onSubmit: (fields: TripFormFields) => void;
  onCancel: () => void;
}

function TripForm({
  countries,
  initialValues = emptyForm,
  saving,
  submitLabel,
  onSubmit,
  onCancel,
}: TripFormProps) {
  const [fields, setFields] = useState<TripFormFields>(initialValues);
  const [error, setError] = useState("");

  function set(key: keyof TripFormFields, val: string) {
    setFields((f) => ({ ...f, [key]: val }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fields.country_iso) {
      setError("Please select a country.");
      return;
    }
    if (!fields.start_date) {
      setError("Start date is required.");
      return;
    }
    setError("");
    onSubmit(fields);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="surface-card p-5 space-y-4"
      data-ocid="trip-form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Country */}
        <div className="space-y-1.5">
          <Label htmlFor="cf-country">Country *</Label>
          <CountrySearch
            countries={countries}
            value={fields.country_name}
            selectedIso={fields.country_iso}
            onSelect={(c) =>
              setFields((f) => ({
                ...f,
                country_iso: c.iso_alpha2,
                country_name: c.name,
              }))
            }
            onClear={() =>
              setFields((f) => ({ ...f, country_iso: "", country_name: "" }))
            }
          />
        </div>

        {/* City */}
        <div className="space-y-1.5">
          <Label htmlFor="cf-city">City</Label>
          <Input
            id="cf-city"
            placeholder="e.g. Tokyo"
            value={fields.city}
            onChange={(e) => set("city", e.target.value)}
            data-ocid="city-input"
          />
        </div>

        {/* Start date */}
        <div className="space-y-1.5">
          <Label htmlFor="cf-start">Start date *</Label>
          <Input
            id="cf-start"
            type="date"
            value={fields.start_date}
            onChange={(e) => set("start_date", e.target.value)}
            data-ocid="start-date-input"
          />
        </div>

        {/* End date */}
        <div className="space-y-1.5">
          <Label htmlFor="cf-end">End date</Label>
          <Input
            id="cf-end"
            type="date"
            value={fields.end_date}
            onChange={(e) => set("end_date", e.target.value)}
            data-ocid="end-date-input"
          />
        </div>
      </div>

      {/* Notes */}
      <div className="space-y-1.5">
        <Label htmlFor="cf-notes">Notes</Label>
        <Textarea
          id="cf-notes"
          placeholder="Any notes about this trip…"
          rows={3}
          value={fields.notes}
          onChange={(e) => set("notes", e.target.value)}
          data-ocid="notes-input"
          className="resize-none"
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex items-center gap-3 pt-1">
        <Button type="submit" disabled={saving} data-ocid="trip-form-submit">
          {saving ? "Saving…" : submitLabel}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          data-ocid="trip-form-cancel"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ─── Trip card ────────────────────────────────────────────────────────────────

interface TripCardProps {
  trip: Trip;
  countries: CountryPublic[];
  onEdit: () => void;
  onDelete: () => void;
  expanded: boolean;
  onSave: (fields: TripFormFields) => void;
  onCancelEdit: () => void;
  saving: boolean;
}

function TripCard({
  trip,
  countries,
  onEdit,
  onDelete,
  expanded,
  onSave,
  onCancelEdit,
  saving,
}: TripCardProps) {
  const dotClass = statusDotClass(trip.country_iso, countries);
  const flag = flagEmoji(trip.country_iso, countries);
  const label = tripLabel(trip, countries);
  const subline = tripSubline(trip, countries);

  const initialEdit: TripFormFields = {
    country_iso: trip.country_iso,
    country_name:
      countries.find((c) => c.iso_alpha2 === trip.country_iso)?.name ??
      trip.country_iso,
    city: trip.city ?? "",
    start_date: trip.start_date,
    end_date: trip.end_date ?? "",
    notes: trip.notes ?? "",
  };

  return (
    <div className="relative mb-6 group" data-ocid="trip-item">
      {/* Timeline dot */}
      <div
        className={`absolute -left-[1.35rem] top-[1.1rem] w-3 h-3 rounded-full border-2 border-background z-10 ${dotClass}`}
      />

      {/* Card */}
      <button
        type="button"
        className={`w-full text-left surface-card transition-smooth hover:border-primary/30 ${expanded ? "border-primary/40" : ""} ${!expanded ? "cursor-pointer" : "cursor-default"}`}
        onClick={!expanded ? onEdit : undefined}
        data-ocid="trip-card"
      >
        <div className="flex items-start justify-between gap-3 p-4">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <span className="text-2xl leading-none mt-0.5 shrink-0">
              {flag}
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-foreground leading-snug truncate">
                {label}
              </p>
              {subline && (
                <p className="text-sm text-muted-foreground truncate mt-0.5">
                  {subline}
                </p>
              )}
              <p className="text-xs text-primary mt-1 font-medium">
                {formatDateRange(trip.start_date, trip.end_date)}
              </p>
              {trip.notes && !expanded && (
                <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">
                  {trip.notes}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth opacity-0 group-hover:opacity-100"
              aria-label={expanded ? "Collapse edit" : "Edit trip"}
              data-ocid="trip-edit-toggle"
            >
              {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth opacity-0 group-hover:opacity-100"
              aria-label="Delete trip"
              data-ocid="trip-delete-btn"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </button>

      {/* Inline edit form */}
      {expanded && (
        <div className="mt-2 pl-0">
          <TripForm
            countries={countries}
            initialValues={initialEdit}
            saving={saving}
            submitLabel="Save changes"
            onSubmit={onSave}
            onCancel={onCancelEdit}
          />
        </div>
      )}
    </div>
  );
}

// ─── Timeline loading skeleton ────────────────────────────────────────────────

function TimelineSkeleton() {
  return (
    <div className="relative pl-8">
      <div className="absolute left-3 top-0 bottom-0 w-px bg-border" />
      {[1, 2, 3, 4].map((k) => (
        <div key={k} className="relative mb-6 animate-pulse">
          <div className="absolute -left-[1.35rem] top-[1.1rem] w-3 h-3 rounded-full skeleton" />
          <div className="surface-card p-4 space-y-2">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-40" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function Timeline() {
  const { data: trips = [], isLoading: tripsLoading } = useTrips();
  const { data: countries = [], isLoading: countriesLoading } = useCountries();

  const addTrip = useAddTrip();
  const updateTrip = useUpdateTrip();
  const deleteTrip = useDeleteTrip();

  const [showAdd, setShowAdd] = useState(false);
  const [expandedId, setExpandedId] = useState<bigint | null>(null);

  const isLoading = tripsLoading || countriesLoading;

  function handleAddSubmit(fields: TripFormFields) {
    const payload: AddTripPayload = {
      country_iso: fields.country_iso,
      start_date: fields.start_date,
      trip_name: "",
      ...(fields.city ? { city: fields.city } : {}),
      ...(fields.end_date ? { end_date: fields.end_date } : {}),
      ...(fields.notes ? { notes: fields.notes } : {}),
    };
    addTrip.mutate(payload, {
      onSuccess: () => {
        setShowAdd(false);
      },
    });
  }

  function handleEditSubmit(trip: Trip, fields: TripFormFields) {
    const payload: UpdateTripPayload = {
      country_iso: fields.country_iso || undefined,
      start_date: fields.start_date || undefined,
      city: fields.city || undefined,
      trip_name: "",
      end_date: fields.end_date || undefined,
      notes: fields.notes || undefined,
    };
    updateTrip.mutate(
      { id: trip.id, payload },
      {
        onSuccess: () => setExpandedId(null),
      },
    );
  }

  function handleDelete(trip: Trip) {
    if (
      !confirm(`Delete "${tripLabel(trip, countries)}"? This cannot be undone.`)
    )
      return;
    deleteTrip.mutate(trip.id);
  }

  return (
    <div className="h-full overflow-y-auto" data-ocid="timeline-page">
      <div className="max-w-2xl mx-auto px-5 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-display font-semibold text-foreground">
            Travel Timeline
          </h1>
          <Button
            onClick={() => {
              setShowAdd((v) => !v);
              setExpandedId(null);
            }}
            data-ocid="add-trip-btn"
            size="sm"
            className="gap-1.5"
          >
            {showAdd ? <X size={15} /> : <Plus size={15} />}
            {showAdd ? "Cancel" : "Add Trip"}
          </Button>
        </div>

        {/* Add trip form */}
        {showAdd && (
          <div className="mb-8">
            <TripForm
              countries={countries}
              saving={addTrip.isPending}
              submitLabel="Save trip"
              onSubmit={handleAddSubmit}
              onCancel={() => setShowAdd(false)}
            />
          </div>
        )}

        {/* Loading */}
        {isLoading && <TimelineSkeleton />}

        {/* Empty state */}
        {!isLoading && trips.length === 0 && (
          <div
            className="flex flex-col items-center justify-center py-24 text-center gap-4"
            data-ocid="timeline-empty"
          >
            <span className="text-6xl" role="img" aria-label="passport">
              🛂
            </span>
            <div>
              <p className="text-lg font-semibold text-foreground">
                No trips yet
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Add your first adventure to start your travel timeline.
              </p>
            </div>
            <Button
              onClick={() => setShowAdd(true)}
              className="mt-2 gap-1.5"
              data-ocid="empty-add-trip-btn"
            >
              <Plus size={15} />
              Add Trip
            </Button>
          </div>
        )}

        {/* Trip list */}
        {!isLoading && trips.length > 0 && (
          <div className="relative pl-8">
            {/* Timeline line */}
            <div className="absolute left-3 top-0 bottom-0 w-px bg-border" />

            {trips.map((trip) => (
              <TripCard
                key={String(trip.id)}
                trip={trip}
                countries={countries}
                expanded={expandedId === trip.id}
                onEdit={() =>
                  setExpandedId((id) => (id === trip.id ? null : trip.id))
                }
                onDelete={() => handleDelete(trip)}
                onSave={(fields) => handleEditSubmit(trip, fields)}
                onCancelEdit={() => setExpandedId(null)}
                saving={updateTrip.isPending}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
