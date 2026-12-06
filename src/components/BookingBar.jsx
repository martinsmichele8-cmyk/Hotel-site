import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";

export default function BookingBar({ t, language, onSearch }) {
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  function submitBooking(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const hotelId = form.get("destination");
    const arrival = form.get("arrival");
    const departure = form.get("departure");
    if (!hotelId || !arrival || !departure) {
      setMessage(t.chooseDates);
      return;
    }
    if (new Date(departure) <= new Date(arrival)) {
      setMessage(t.invalidDates);
      return;
    }
    const hotel = ["rio", "cancun", "paris"].find((id) => id === hotelId);
    setMessage(t.searchReady.replace("{destination}", t[hotel]));
    onSearch({ hotelId, checkIn: arrival, checkOut: departure, guests });
  }

  return (
    <div className="booking-wrap" id="booking">
      <form className="booking-bar" onSubmit={submitBooking}>
        <label className="booking-field booking-field--destination">
          <span>{t.destination}</span>
          <select name="destination" defaultValue="" aria-required="true">
            <option value="" disabled>{t.chooseDestination}</option>
            {["rio", "cancun", "paris"].map((id) => (
              <option value={id} key={id}>{t[id]}</option>
            ))}
          </select>
        </label>
        <label className="booking-field">
          <span>{t.checkIn}</span>
          <input type="date" name="arrival" min={today} aria-label={t.checkIn} aria-required="true" />
        </label>
        <label className="booking-field">
          <span>{t.checkOut}</span>
          <input type="date" name="departure" min={today} aria-label={t.checkOut} aria-required="true" />
        </label>
        <div className="booking-field booking-guests">
          <span>{t.guests}</span>
          <div className="guest-control">
            <button type="button" aria-label={t.removeGuest} onClick={() => setGuests((n) => Math.max(1, n - 1))}>
              <Minus size={13} />
            </button>
            <output aria-live="polite">{guests} {t.guestCount}</output>
            <button type="button" aria-label={t.addGuest} onClick={() => setGuests((n) => Math.min(8, n + 1))}>
              <Plus size={13} />
            </button>
          </div>
        </div>
        <button className="booking-submit" type="submit">
          {t.search}<ArrowRight size={17} strokeWidth={1.5} />
        </button>
        {message && <p className="booking-message" role="status" lang={language}>{message}</p>}
      </form>
    </div>
  );
}
