import Map   "mo:core/Map";
import Iter  "mo:core/Iter";

import Types "../types/states";

module {
  public type USState       = Types.USState;
  public type USStatePublic = Types.USStatePublic;

  /// Convert mutable USState to immutable public type
  public func toPublic(s : USState) : USStatePublic {
    {
      abbreviation = s.abbreviation;
      name         = s.name;
      status       = s.status;
      notes        = s.notes;
    }
  };

  /// Seed data for all 50 US states — returns (abbreviation, name) pairs
  public func seedData() : [(Text, Text)] {
    [
      ("AL", "Alabama"),
      ("AK", "Alaska"),
      ("AZ", "Arizona"),
      ("AR", "Arkansas"),
      ("CA", "California"),
      ("CO", "Colorado"),
      ("CT", "Connecticut"),
      ("DE", "Delaware"),
      ("FL", "Florida"),
      ("GA", "Georgia"),
      ("HI", "Hawaii"),
      ("ID", "Idaho"),
      ("IL", "Illinois"),
      ("IN", "Indiana"),
      ("IA", "Iowa"),
      ("KS", "Kansas"),
      ("KY", "Kentucky"),
      ("LA", "Louisiana"),
      ("ME", "Maine"),
      ("MD", "Maryland"),
      ("MA", "Massachusetts"),
      ("MI", "Michigan"),
      ("MN", "Minnesota"),
      ("MS", "Mississippi"),
      ("MO", "Missouri"),
      ("MT", "Montana"),
      ("NE", "Nebraska"),
      ("NV", "Nevada"),
      ("NH", "New Hampshire"),
      ("NJ", "New Jersey"),
      ("NM", "New Mexico"),
      ("NY", "New York"),
      ("NC", "North Carolina"),
      ("ND", "North Dakota"),
      ("OH", "Ohio"),
      ("OK", "Oklahoma"),
      ("OR", "Oregon"),
      ("PA", "Pennsylvania"),
      ("RI", "Rhode Island"),
      ("SC", "South Carolina"),
      ("SD", "South Dakota"),
      ("TN", "Tennessee"),
      ("TX", "Texas"),
      ("UT", "Utah"),
      ("VT", "Vermont"),
      ("VA", "Virginia"),
      ("WA", "Washington"),
      ("WV", "West Virginia"),
      ("WI", "Wisconsin"),
      ("WY", "Wyoming"),
    ]
  };

  /// Initialize states map from seed data
  public func initFromSeed(states : Map.Map<Text, USState>) {
    for ((abbr, name) in seedData().values()) {
      let s : USState = {
        abbreviation = abbr;
        name         = name;
        var status   = null;
        var notes    = "";
      };
      states.add(abbr, s);
    };
  };

  /// Return all states as public array
  public func getAll(states : Map.Map<Text, USState>) : [USStatePublic] {
    states.values().map(toPublic).toArray()
  };

  /// Update the status of a state by abbreviation
  public func updateStatus(
    states : Map.Map<Text, USState>,
    abbr   : Text,
    status : ?Text,
  ) : Bool {
    switch (states.get(abbr)) {
      case null { false };
      case (?s) {
        s.status := status;
        true
      };
    }
  };

  /// Update the notes of a state by abbreviation
  public func updateNotes(
    states : Map.Map<Text, USState>,
    abbr   : Text,
    notes  : Text,
  ) : Bool {
    switch (states.get(abbr)) {
      case null { false };
      case (?s) {
        s.notes := notes;
        true
      };
    }
  };
};
