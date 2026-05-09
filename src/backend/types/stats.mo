module {
  public type ContinentStat = {
    continent : Text;
    visited   : Nat;
    lived     : Nat;
    total     : Nat;
  };

  public type Stats = {
    countries_visited : Nat;
    countries_lived   : Nat;
    countries_wishlist: Nat;
    countries_total   : Nat;
    trips_total       : Nat;
    days_abroad       : Nat;
    by_continent      : [ContinentStat];
    milestones        : [Text];
  };
};
