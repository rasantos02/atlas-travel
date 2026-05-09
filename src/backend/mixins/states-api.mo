import Map        "mo:core/Map";

import StateTypes "../types/states";
import StateLib   "../lib/states";

mixin (states : Map.Map<Text, StateTypes.USState>) {

  /// Return all US states with their current status
  public query func getStates() : async [StateLib.USStatePublic] {
    StateLib.getAll(states)
  };

  /// Update the status of a US state (null clears status)
  public func updateStateStatus(abbr : Text, status : ?Text) : async Bool {
    StateLib.updateStatus(states, abbr, status)
  };

  /// Update the notes for a US state
  public func updateStateNotes(abbr : Text, notes : Text) : async Bool {
    StateLib.updateNotes(states, abbr, notes)
  };
};
