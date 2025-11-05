import React from "react";

function ConfirmedBooking({ details }) {
  return (
    <div className="confirmation">
      <h2>Booking Confirmed!</h2>
      <p>Thank you, <strong>{details.name}</strong>.</p>
      <p>
        Your table for <strong>{details.guests}</strong> guests has been booked on{" "}
        <strong>{details.date}</strong> at <strong>{details.time}</strong>.
      </p>
      <p>Confirmation has been sent to: {details.email}</p>
    </div>
  );
}

export default ConfirmedBooking;
