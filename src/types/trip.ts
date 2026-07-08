export type TripType = "one-way" | "round-trip";

export type RequestStatus = "pending" | "confirmed" | "completed" | "cancelled";

export type TripRequest = {
  id: string;
  pickupName: string;
  dropoffName: string;
  passengerName: string;
  passengerPhone: string;
  tripType: TripType;
  pickupDateTime: string;
  returnDateTime: string;
  status: RequestStatus;
  submittedAt: string;
};

export type NewTripRequest = Omit<
  TripRequest,
  "id" | "status" | "submittedAt"
>;
