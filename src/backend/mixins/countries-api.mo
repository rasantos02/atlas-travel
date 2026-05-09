import Map          "mo:core/Map";

import CountryTypes "../types/countries";
import CountryLib   "../lib/countries";

mixin (countries : Map.Map<Text, CountryTypes.Country>) {

  /// Return all countries with their current status
  public query func getCountries() : async [CountryLib.CountryPublic] {
    CountryLib.getAll(countries)
  };

  /// Update the status of a country (null clears status)
  public func updateCountryStatus(iso : Text, status : ?Text) : async Bool {
    CountryLib.updateStatus(countries, iso, status)
  };

  /// Update the notes for a country
  public func updateCountryNotes(iso : Text, notes : Text) : async Bool {
    CountryLib.updateNotes(countries, iso, notes)
  };
};
