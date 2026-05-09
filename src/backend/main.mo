import Map          "mo:core/Map";
import List         "mo:core/List";

import CountryTypes "types/countries";
import StateTypes   "types/states";
import TripTypes    "types/trips";
import CountryLib   "lib/countries";
import StateLib     "lib/states";

import CountriesApi "mixins/countries-api";
import StatesApi    "mixins/states-api";
import TripsApi     "mixins/trips-api";
import StatsApi     "mixins/stats-api";
import Migration    "migration";

(with migration = Migration.run)
actor {
  // --- Persistent state ---
  let countries : Map.Map<Text, CountryTypes.Country> = Map.empty();
  let states    : Map.Map<Text, StateTypes.USState>   = Map.empty();
  let trips     : List.List<TripTypes.Trip>           = List.empty();
  var seeded    : Bool                                = false;

  // --- Seed on first deploy ---
  if (not seeded) {
    CountryLib.initFromSeed(countries);
    StateLib.initFromSeed(states);
    seeded := true;
  };

  // --- Mixin composition ---
  include CountriesApi(countries);
  include StatesApi(states);
  include TripsApi(trips);
  include StatsApi(countries, trips);
};
