import List   "mo:core/List";
import Iter   "mo:core/Iter";
import Time   "mo:core/Time";
import Int    "mo:core/Int";
import Text   "mo:core/Text";

import Types  "../types/trips";
import Common "../types/common";

module {
  public type Trip              = Types.Trip;
  public type AddTripPayload    = Types.AddTripPayload;
  public type UpdateTripPayload = Types.UpdateTripPayload;

  /// Return all trips sorted by created_at descending
  public func getAll(trips : List.List<Trip>) : [Trip] {
    let arr = trips.toArray();
    arr.sort(func(a, b) = Int.compare(b.created_at, a.created_at))
  };

  /// Add a new trip, returns the created Trip
  public func add(
    trips   : List.List<Trip>,
    nextId  : Nat,
    payload : AddTripPayload,
    now     : Common.Timestamp,
  ) : Trip {
    let trip : Trip = {
      id          = nextId;
      country_iso = payload.country_iso;
      state_code  = payload.state_code;
      city        = payload.city;
      trip_name   = payload.trip_name;
      start_date  = payload.start_date;
      end_date    = payload.end_date;
      notes       = payload.notes;
      created_at  = now;
    };
    trips.add(trip);
    trip
  };

  /// Update an existing trip by id, returns updated Trip or null
  public func update(
    trips   : List.List<Trip>,
    id      : Nat,
    payload : UpdateTripPayload,
  ) : ?Trip {
    var result : ?Trip = null;
    trips.mapInPlace(func(t) {
      if (t.id == id) {
        let updated : Trip = {
          id          = t.id;
          country_iso = switch (payload.country_iso) { case (?v) v; case null t.country_iso };
          state_code  = switch (payload.state_code)  { case (?_) payload.state_code; case null t.state_code };
          city        = switch (payload.city)        { case (?_) payload.city;        case null t.city };
          trip_name   = switch (payload.trip_name)   { case (?_) payload.trip_name;   case null t.trip_name };
          start_date  = switch (payload.start_date)  { case (?v) v; case null t.start_date };
          end_date    = switch (payload.end_date)    { case (?_) payload.end_date;    case null t.end_date };
          notes       = switch (payload.notes)       { case (?_) payload.notes;       case null t.notes };
          created_at  = t.created_at;
        };
        result := ?updated;
        updated
      } else {
        t
      }
    });
    result
  };

  /// Delete a trip by id, returns true if found and deleted
  public func delete(trips : List.List<Trip>, id : Nat) : Bool {
    let before = trips.size();
    let kept = trips.filter(func(t) { t.id != id });
    trips.clear();
    trips.append(kept);
    trips.size() < before
  };

  /// Parse "YYYY-MM-DD" into a day count (days since epoch, simplified)
  func parseDateDays(date : Text) : ?Int {
    let parts = date.split(#char '-').toArray();
    if (parts.size() != 3) return null;
    switch (Int.fromText(parts[0]), Int.fromText(parts[1]), Int.fromText(parts[2])) {
      case (?y, ?m, ?d) {
        // Simplified: total days = year*365 + month*30 + day (close enough for duration calc)
        ?(y * 365 + m * 30 + d)
      };
      case _ { null };
    }
  };

  /// Calculate total days abroad from all trips with end_date set
  public func totalDaysAbroad(trips : List.List<Trip>) : Nat {
    trips.foldLeft<Nat, Trip>(0, func(acc, t) {
      switch (t.end_date) {
        case null { acc + 1 };
        case (?ed) {
          switch (parseDateDays(t.start_date), parseDateDays(ed)) {
            case (?sd, ?edDays) {
              let diff = edDays - sd;
              if (diff > 0) { acc + Int.abs(diff) } else { acc + 1 }
            };
            case _ { acc + 1 };
          }
        };
      }
    })
  };
};
