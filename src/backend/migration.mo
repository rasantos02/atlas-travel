import Map         "mo:core/Map";
import List        "mo:core/List";

import CountryTypes "types/countries";
import StateTypes   "types/states";
import TripTypes    "types/trips";

module {
  // Old USState type (before notes field was added)
  type OldUSState = {
    abbreviation : Text;
    name         : Text;
    var status   : ?Text;
  };

  type OldActor = {
    countries : Map.Map<Text, CountryTypes.Country>;
    states    : Map.Map<Text, OldUSState>;
    trips     : List.List<TripTypes.Trip>;
    var seeded : Bool;
  };

  type NewActor = {
    countries : Map.Map<Text, CountryTypes.Country>;
    states    : Map.Map<Text, StateTypes.USState>;
    trips     : List.List<TripTypes.Trip>;
    var seeded : Bool;
  };

  public func run(old : OldActor) : NewActor {
    // Migrate states: add notes = "" to each existing state
    let newStates = old.states.map<Text, OldUSState, StateTypes.USState>(
      func(_k, s) : StateTypes.USState {
        {
          abbreviation = s.abbreviation;
          name         = s.name;
          var status   = s.status;
          var notes    = "";
        }
      }
    );
    {
      countries = old.countries;
      states    = newStates;
      trips     = old.trips;
      var seeded = old.seeded;
    }
  };
};
