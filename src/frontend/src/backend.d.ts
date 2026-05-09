import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContinentStat {
    total: bigint;
    continent: string;
    lived: bigint;
    visited: bigint;
}
export type Timestamp = bigint;
export interface Trip {
    id: bigint;
    city?: string;
    end_date?: string;
    created_at: Timestamp;
    start_date: string;
    country_iso: string;
    notes?: string;
    state_code?: string;
    trip_name?: string;
}
export type StateStatus = string;
export interface CountryPublic {
    status?: CountryStatus;
    iso_alpha2: string;
    iso_alpha3: string;
    name: string;
    continent: string;
    flag_emoji: string;
    capital_lat: number;
    capital_lng: number;
    notes?: string;
    capital_city: string;
}
export interface USStatePublic {
    status?: StateStatus;
    name: string;
    notes: string;
    abbreviation: string;
}
export interface Stats {
    countries_total: bigint;
    trips_total: bigint;
    countries_lived: bigint;
    countries_wishlist: bigint;
    days_abroad: bigint;
    by_continent: Array<ContinentStat>;
    countries_visited: bigint;
    milestones: Array<string>;
}
export interface UpdateTripPayload {
    city?: string;
    end_date?: string;
    start_date?: string;
    country_iso?: string;
    notes?: string;
    state_code?: string;
    trip_name?: string;
}
export type CountryStatus = string;
export interface AddTripPayload {
    city?: string;
    end_date?: string;
    start_date: string;
    country_iso: string;
    notes?: string;
    state_code?: string;
    trip_name?: string;
}
export interface backendInterface {
    addTrip(payload: AddTripPayload): Promise<Trip>;
    deleteTrip(id: bigint): Promise<boolean>;
    getCountries(): Promise<Array<CountryPublic>>;
    getStateTrips(abbr: string): Promise<Array<Trip>>;
    getStates(): Promise<Array<USStatePublic>>;
    getStats(): Promise<Stats>;
    getTrips(): Promise<Array<Trip>>;
    updateCountryNotes(iso: string, notes: string): Promise<boolean>;
    updateCountryStatus(iso: string, status: string | null): Promise<boolean>;
    updateStateNotes(abbr: string, notes: string): Promise<boolean>;
    updateStateStatus(abbr: string, status: string | null): Promise<boolean>;
    updateTrip(id: bigint, payload: UpdateTripPayload): Promise<Trip | null>;
}
