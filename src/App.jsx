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
import AuthDialog from "./components/AuthDialog";
import ReservationsDialog from "./components/ReservationsDialog";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut as firebaseSignOut } from "firebase/auth";

const pendingBookingKey = "alvora.pendingBooking";

export default function App() {
  const [language, setLanguage] = useState("PT");
  const [currency, setCurrency] = useState("BRL");
  const [reservation, setReservation] = useState(null);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(Boolean(auth));
  const [authOpen, setAuthOpen] = useState(false);
  const [authError, setAuthError] = useState("");
  const [myReservationsOpen, setMyReservationsOpen] = useState(false);
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = { PT: "pt-BR", EN: "en", ES: "es", FR: "fr" }[language];
  }, [language]);

  useEffect(() => {
    if (!auth) return undefined;

    return onAuthStateChanged(auth, (activeUser) => {
      setUser(activeUser);
      setAuthLoading(false);
    }, () => {
      setAuthError("Não foi possível verificar seu acesso. Recarregue a página e tente novamente.");
      setAuthLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!user || authLoading) return;
    try {
      const savedBooking = sessionStorage.getItem(pendingBookingKey);
      if (!savedBooking) return;
      sessionStorage.removeItem(pendingBookingKey);

      const pending = JSON.parse(savedBooking);
      const hotel = hotels.find((item) => item.id === pending.hotelId);
      const suite = hotel?.suites.find((item) => item.id === pending.suiteId);
      const checkIn = new Date(`${pending.checkIn}T00:00:00`);
      const checkOut = new Date(`${pending.checkOut}T00:00:00`);
      const validDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value);
      const isRealDate = (value, date) => validDate(value) && date.toISOString().slice(0, 10) === value;

      if (!hotel || !suite || !isRealDate(pending.checkIn, checkIn) || !isRealDate(pending.checkOut, checkOut)
        || Number.isNaN(checkIn.getTime()) || Number.isNaN(checkOut.getTime()) || checkOut <= checkIn) {
        setAuthError("Os dados da reserva expiraram. Selecione novamente o destino e as datas.");
        return;
      }

      openCheckout(hotel, suite, {
        checkIn: pending.checkIn,
        checkOut: pending.checkOut,
        guests: Math.min(8, Math.max(1, Number(pending.guests) || 2)),
      });
    } catch {
      setAuthError("Não foi possível restaurar a reserva. Selecione novamente o destino e as datas.");
    }
  }, [user, authLoading]);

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

  function requestBooking(hotel, suite, dates = {}) {
    if (authLoading) return false;
    if (!user) {
      if (auth) {
        try {
          sessionStorage.setItem(pendingBookingKey, JSON.stringify({
            hotelId: hotel.id,
            suiteId: suite.id,
            checkIn: dates.checkIn || localDateFromNow(7),
            checkOut: dates.checkOut || localDateFromNow(10),
            guests: dates.guests || 2,
          }));
        } catch {
          setAuthError("Não foi possível salvar temporariamente sua reserva neste navegador.");
        }
      }
      setAuthOpen(true);
      return false;
    }
    openCheckout(hotel, suite, dates);
    return true;
  }

  function handleSearch({ hotelId, checkIn, checkOut, guests }) {
    const hotel = hotels.find((item) => item.id === hotelId);
    if (!hotel) return false;
    return requestBooking(hotel, hotel.suites[0], { checkIn, checkOut, guests });
  }

  async function signOut() {
    if (!auth) return;
    try {
      await firebaseSignOut(auth);
    } catch {
      setAuthError("Não foi possível encerrar sua sessão. Tente novamente.");
    }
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
        user={user}
        onOpenAuth={() => { setAuthError(""); setAuthOpen(true); }}
        onSignOut={signOut}
        onMyReservations={() => setMyReservationsOpen(true)}
      />
      <main id="main-content" className="min-h-screen">
        <Hero t={t} />
        <BookingBar t={t} language={language} onSearch={handleSearch} />
        <section className="intro-section section-pad">
          <span className="eyebrow">ALVORA COLLECTION</span>
          <h2>{t.aboutLead} <em>{t.aboutEmphasis}</em><br />{t.aboutTail}</h2>
          <p>{t.aboutCopy}</p>
        </section>
        <Collection t={t} currency={currency} formatPrice={formatPrice} onBook={requestBooking} />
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
      {authOpen && (
        <AuthDialog
          language={language}
          onClose={() => setAuthOpen(false)}
          onMessage={setAuthError}
        />
      )}
      {myReservationsOpen && (
        <ReservationsDialog language={language} onClose={() => setMyReservationsOpen(false)} />
      )}
      {authError && <p className="auth-status" role="alert">{authError}</p>}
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
