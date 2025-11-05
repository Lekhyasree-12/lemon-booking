import React, { useState } from "react";

function BookingForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: 1,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = "Name is required";
    if (!form.email.includes("@")) errs.email = "Valid email required";
    if (!form.date) errs.date = "Select a date";
    if (!form.time) errs.time = "Select a time";
    if (form.guests < 1) errs.guests = "At least 1 guest required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(form);
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} aria-label="Booking Form">
      <h2>Book Your Table</h2>

      <label htmlFor="name">Full Name</label>
      <input
        id="name"
        name="name"
        type="text"
        value={form.name}
        onChange={handleChange}
        aria-required="true"
        aria-invalid={!!errors.name}
      />
      {errors.name && <p className="error">{errors.name}</p>}

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        aria-required="true"
        aria-invalid={!!errors.email}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <label htmlFor="date">Date</label>
      <input
        id="date"
        name="date"
        type="date"
        value={form.date}
        onChange={handleChange}
        aria-required="true"
      />
      {errors.date && <p className="error">{errors.date}</p>}

      <label htmlFor="time">Time</label>
      <input
        id="time"
        name="time"
        type="time"
        value={form.time}
        onChange={handleChange}
        aria-required="true"
      />
      {errors.time && <p className="error">{errors.time}</p>}

      <label htmlFor="guests">Number of Guests</label>
      <input
        id="guests"
        name="guests"
        type="number"
        min="1"
        max="10"
        value={form.guests}
        onChange={handleChange}
        aria-required="true"
      />
      {errors.guests && <p className="error">{errors.guests}</p>}

      <button type="submit">Confirm Booking</button>
    </form>
  );
}

export default BookingForm;
