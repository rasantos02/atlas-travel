import Map          "mo:core/Map";
import List         "mo:core/List";

import CountryTypes "../types/countries";
import TripTypes    "../types/trips";
import StatsTypes   "../types/stats";
import StatsLib     "../lib/stats";

mixin (
  countries : Map.Map<Text, CountryTypes.Country>,
  trips     : List.List<TripTypes.Trip>,
) {

  /// Return computed stats across countries and trips
  public query func getStats() : async StatsTypes.Stats {
    StatsLib.compute(countries, trips)
  };
};
