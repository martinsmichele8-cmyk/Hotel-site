import { useEffect, useState } from "react";
import BookingBar from "./components/BookingBar";
import Collection from "./components/Collection";
import Experiences from "./components/Experiences";
import Footer, { Newsletter } from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { currencies, translations } from "./data/translations";
import { hotels } from "./data/hotels";
import Checkout from "./components/Checkout";
import AiConcierge from "./components/AiConcierge";

export default function App() {
  const [language, setLanguage] = useState("PT");
  const [currency, setCurrency] = useState("BRL");
  const [reservation, setReservation] = useState(null);
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = { PT: "pt-BR", EN: "en", ES: "es", FR: "fr" }[language];
  }, [language]);

  function formatPrice(priceUsd, selectedCurrency, fractionDigits = 0) {
    const { rate } = currencies[selectedCurrency];
    const locale = { PT: "pt-BR", EN: "en-US", ES: "es-ES", FR: "fr-FR" }[language];
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: selectedCurrency,
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(priceUsd * rate);
  }

  function openCheckout(hotel, suite, dates = {}) {
    setReservation({
      hotel,
      suite,
      checkIn: dates.checkIn || localDateFromNow(7),
      checkOut: dates.checkOut || localDateFromNow(10),
      guests: dates.guests || 2,
    });
  }

  function handleSearch({ hotelId, checkIn, checkOut, guests }) {
    const hotel = hotels.find((item) => item.id === hotelId);
    if (!hotel) return;
    openCheckout(hotel, hotel.suites[0], { checkIn, checkOut, guests });
  }

  return (
    <>
      <a className="skip-link" href="#main-content">{t.skipContent}</a>
      <Header
        t={t}
        language={language}
        setLanguage={setLanguage}
        currency={currency}
        setCurrency={setCurrency}
      />
      <main id="main-content" className="min-h-screen">
        <Hero t={t} />
        <BookingBar t={t} language={language} onSearch={handleSearch} />
        <section className="intro-section section-pad">
          <span className="eyebrow">ALVORA COLLECTION</span>
          <h2>{t.aboutLead} <em>{t.aboutEmphasis}</em><br />{t.aboutTail}</h2>
          <p>{t.aboutCopy}</p>
        </section>
        <Collection t={t} currency={currency} formatPrice={formatPrice} onBook={openCheckout} />
        <Experiences t={t} />
        <Newsletter t={t} />
      </main>
      <Footer t={t} />
      {reservation && (
        <Checkout
          reservation={reservation}
          t={t}
          language={language}
          currency={currency}
          formatPrice={formatPrice}
          onClose={() => setReservation(null)}
        />
      )}
      <AiConcierge language={language} />
    </>
  );
}

function localDateFromNow(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
