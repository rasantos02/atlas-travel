import Common "common";

module {
  public type Trip = {
    id          : Nat;
    country_iso : Text;
    state_code  : ?Text;
    city        : ?Text;
    trip_name   : ?Text;
    start_date  : Text;
    end_date    : ?Text;
    notes       : ?Text;
    created_at  : Common.Timestamp;
  };

  public type AddTripPayload = {
    country_iso : Text;
    state_code  : ?Text;
    city        : ?Text;
    trip_name   : ?Text;
    start_date  : Text;
    end_date    : ?Text;
    notes       : ?Text;
  };

  public type UpdateTripPayload = {
    country_iso : ?Text;
    state_code  : ?Text;
    city        : ?Text;
    trip_name   : ?Text;
    start_date  : ?Text;
    end_date    : ?Text;
    notes       : ?Text;
  };
};
