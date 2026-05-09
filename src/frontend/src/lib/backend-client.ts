import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AddTripPayload,
  CountryPublic,
  Stats,
  Trip,
  USStatePublic,
  UpdateTripPayload,
} from "../backend";

// ─── Query Keys ─────────────────────────────────────────────────────────────

export const QUERY_KEYS = {
  countries: ["countries"] as const,
  states: ["states"] as const,
  trips: ["trips"] as const,
  stats: ["stats"] as const,
};

// ─── Queries ─────────────────────────────────────────────────────────────────

export function useCountries() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CountryPublic[]>({
    queryKey: QUERY_KEYS.countries,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCountries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStates() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<USStatePublic[]>({
    queryKey: QUERY_KEYS.states,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getStates();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTrips() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Trip[]>({
    queryKey: QUERY_KEYS.trips,
    queryFn: async () => {
      if (!actor) return [];
      const trips = await actor.getTrips();
      // Sort newest first
      return [...trips].sort((a, b) => (a.start_date > b.start_date ? -1 : 1));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Stats>({
    queryKey: QUERY_KEYS.stats,
    queryFn: async () => {
      if (!actor) {
        return {
          countries_total: 0n,
          countries_visited: 0n,
          countries_lived: 0n,
          countries_wishlist: 0n,
          trips_total: 0n,
          days_abroad: 0n,
          by_continent: [],
          milestones: [],
        } satisfies Stats;
      }
      return actor.getStats();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Mutations ───────────────────────────────────────────────────────────────

export function useUpdateCountryStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, { iso: string; status: string | null }>({
    mutationFn: async ({ iso, status }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCountryStatus(iso, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.countries });
      qc.invalidateQueries({ queryKey: QUERY_KEYS.stats });
    },
  });
}

export function useUpdateCountryNotes() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, { iso: string; notes: string }>({
    mutationFn: async ({ iso, notes }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCountryNotes(iso, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.countries });
    },
  });
}

export function useUpdateStateStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, { abbr: string; status: string | null }>({
    mutationFn: async ({ abbr, status }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateStateStatus(abbr, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.states });
      qc.invalidateQueries({ queryKey: QUERY_KEYS.stats });
    },
  });
}

export function useAddTrip() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<Trip, Error, AddTripPayload>({
    mutationFn: async (payload) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addTrip(payload);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.trips });
      qc.invalidateQueries({ queryKey: QUERY_KEYS.stats });
    },
  });
}

export function useUpdateTrip() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    Trip | null,
    Error,
    { id: bigint; payload: UpdateTripPayload }
  >({
    mutationFn: async ({ id, payload }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateTrip(id, payload);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.trips });
      qc.invalidateQueries({ queryKey: QUERY_KEYS.stats });
    },
  });
}

export function useDeleteTrip() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteTrip(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.trips });
      qc.invalidateQueries({ queryKey: QUERY_KEYS.stats });
    },
  });
}

export function useUpdateStateNotes() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, { abbr: string; notes: string }>({
    mutationFn: async ({ abbr, notes }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateStateNotes(abbr, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.states });
    },
  });
}

export function useStateTrips(abbr: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Trip[]>({
    queryKey: ["stateTrips", abbr],
    queryFn: async () => {
      if (!actor || !abbr) return [];
      const trips = await actor.getStateTrips(abbr);
      return [...trips].sort((a, b) => (a.start_date > b.start_date ? -1 : 1));
    },
    enabled: !!actor && !isFetching && !!abbr,
  });
}
