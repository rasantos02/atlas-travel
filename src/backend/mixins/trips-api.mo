import List      "mo:core/List";
import Time      "mo:core/Time";
import Text      "mo:core/Text";
import Order     "mo:core/Order";

import TripTypes "../types/trips";
import TripLib   "../lib/trips";

mixin (trips : List.List<TripTypes.Trip>) {

  var nextTripId : Nat = 0;

  /// Return all trips sorted by created_at descending
  public query func getTrips() : async [TripLib.Trip] {
    TripLib.getAll(trips)
  };

  /// Add a new trip
  public func addTrip(payload : TripTypes.AddTripPayload) : async TripTypes.Trip {
    let id = nextTripId;
    nextTripId += 1;
    TripLib.add(trips, id, payload, Time.now())
  };

  /// Update an existing trip by id
  public func updateTrip(id : Nat, payload : TripTypes.UpdateTripPayload) : async ?TripTypes.Trip {
    TripLib.update(trips, id, payload)
  };

  /// Delete a trip by id
  public func deleteTrip(id : Nat) : async Bool {
    TripLib.delete(trips, id)
  };

  /// Return all trips for a given US state, sorted by start_date descending
  public query func getStateTrips(abbr : Text) : async [TripTypes.Trip] {
    let all = TripLib.getAll(trips);
    let filtered = all.filter(func(t : TripTypes.Trip) : Bool {
      switch (t.state_code) {
        case (?code) { code == abbr };
        case null    { false };
      }
    });
    filtered.sort(func(a : TripTypes.Trip, b : TripTypes.Trip) : Order.Order { Text.compare(b.start_date, a.start_date) })
  };
};
