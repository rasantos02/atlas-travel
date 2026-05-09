module {
  public type CountryStatus = Text; // "visited" | "lived" | "wishlist"

  public type Country = {
    iso_alpha2    : Text;
    iso_alpha3    : Text;
    name          : Text;
    continent     : Text;
    capital_city  : Text;
    capital_lat   : Float;
    capital_lng   : Float;
    flag_emoji    : Text;
    var status    : ?CountryStatus;
    var notes     : ?Text;
  };

  // Shared (immutable) version for API boundary
  public type CountryPublic = {
    iso_alpha2   : Text;
    iso_alpha3   : Text;
    name         : Text;
    continent    : Text;
    capital_city : Text;
    capital_lat  : Float;
    capital_lng  : Float;
    flag_emoji   : Text;
    status       : ?CountryStatus;
    notes        : ?Text;
  };

  public type AddCountryPayload = {
    iso_alpha2   : Text;
    iso_alpha3   : Text;
    name         : Text;
    continent    : Text;
    capital_city : Text;
    capital_lat  : Float;
    capital_lng  : Float;
    flag_emoji   : Text;
  };
};
