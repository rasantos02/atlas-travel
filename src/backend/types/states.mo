module {
  public type StateStatus = Text; // "visited" | "lived" | "wishlist"

  public type USState = {
    abbreviation : Text;
    name         : Text;
    var status   : ?StateStatus;
    var notes    : Text;
  };

  // Shared (immutable) version for API boundary
  public type USStatePublic = {
    abbreviation : Text;
    name         : Text;
    status       : ?StateStatus;
    notes        : Text;
  };
};
