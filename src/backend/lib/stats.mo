import Map          "mo:core/Map";
import List         "mo:core/List";
import Iter         "mo:core/Iter";
import Array        "mo:core/Array";

import CountryTypes "../types/countries";
import TripTypes    "../types/trips";
import StatsTypes   "../types/stats";
import TripLib      "trips";

module {
  public type Stats         = StatsTypes.Stats;
  public type ContinentStat = StatsTypes.ContinentStat;

  let CONTINENTS : [Text] = [
    "Africa", "Asia", "Europe", "North America", "South America", "Oceania"
  ];

  let MILESTONE_THRESHOLDS : [(Nat, Text)] = [
    (10,  "Explorer: 10 Countries"),
    (25,  "Adventurer: 25 Countries"),
    (50,  "Globetrotter: 50 Countries"),
    (100, "World Traveler: 100 Countries"),
  ];

  /// Compute per-continent breakdown
  public func continentStats(
    countries : Map.Map<Text, CountryTypes.Country>,
  ) : [ContinentStat] {
    CONTINENTS.map<Text, ContinentStat>(func(cont) {
      var visited = 0;
      var lived   = 0;
      var total   = 0;
      for (c in countries.values()) {
        if (c.continent == cont) {
          total += 1;
          switch (c.status) {
            case (?"visited") { visited += 1 };
            case (?"lived")   { lived += 1 };
            case _            {};
          };
        };
      };
      { continent = cont; visited; lived; total }
    })
  };

  /// Determine which milestone badges have been unlocked
  public func milestones(
    visited        : Nat,
    contStats      : [ContinentStat],
    _countries     : Map.Map<Text, CountryTypes.Country>,
  ) : [Text] {
    let result = List.empty<Text>();
    for ((threshold, badge) in MILESTONE_THRESHOLDS.values()) {
      if (visited >= threshold) {
        result.add(badge);
      };
    };
    for (cs in contStats.values()) {
      if (cs.total > 0 and (cs.visited + cs.lived) >= cs.total) {
        result.add(cs.continent # " Complete!");
      };
    };
    result.toArray()
  };

  /// Compute full Stats from current countries and trips state
  public func compute(
    countries : Map.Map<Text, CountryTypes.Country>,
    trips     : List.List<TripTypes.Trip>,
  ) : Stats {
    var visited   = 0;
    var lived     = 0;
    var wishlist  = 0;
    var total     = 0;
    for (c in countries.values()) {
      total += 1;
      switch (c.status) {
        case (?"visited")  { visited += 1 };
        case (?"lived")    { lived += 1 };
        case (?"wishlist") { wishlist += 1 };
        case _             {};
      };
    };
    let contStats  = continentStats(countries);
    let daysAbroad = TripLib.totalDaysAbroad(trips);
    let ms         = milestones(visited + lived, contStats, countries);
    {
      countries_visited  = visited;
      countries_lived    = lived;
      countries_wishlist = wishlist;
      countries_total    = total;
      trips_total        = trips.size();
      days_abroad        = daysAbroad;
      by_continent       = contStats;
      milestones         = ms;
    }
  };
};
