import React, { useState } from "react";
import ConfirmedBooking from "./components/ConfirmedBooking";
import NavBar from "./components/NavBar";
import "./App.css";
import BookingForm from "./components/BookingForm";
function App() {
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [formData, setFormData] = useState(null);

  const handleFormSubmit = (data) => {
    setFormData(data);
    setBookingConfirmed(true);
  };

  return (
    <div className="App">
      <NavBar />
      <main>
        <h1>Little Lemon Restaurant</h1>
        {!bookingConfirmed ? (
          <BookingForm onSubmit={handleFormSubmit} />
        ) : (
          <ConfirmedBooking details={formData} />
        )}
      </main>
    </div>
  );
}

export default App;
