import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { hotels } from "../data/hotels";
import Reveal from "./Reveal";

export default function Collection({ t, currency, formatPrice, onBook }) {
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [selectedSuite, setSelectedSuite] = useState(null);

  function showHotel(hotel) {
    setSelectedHotel(hotel);
    setSelectedSuite(hotel.suites[0]);
  }

  function reserveSuite() {
    if (onBook(selectedHotel, selectedSuite)) setSelectedHotel(null);
  }

  return (
    <section className="collection section-pad" id="collection">
      <div className="section-heading">
        <Reveal>
          <span className="eyebrow">{t.collectionEyebrow}</span>
          <h2>{t.collectionTitle}<em>.</em></h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p>{t.collectionIntro}</p>
        </Reveal>
      </div>
      <div className="hotel-grid">
        {hotels.map((hotel, index) => (
          <Reveal className={`hotel-card hotel-card--${index + 1}`} delay={index * 0.1} key={hotel.id}>
            <button className="hotel-card__trigger" type="button" onClick={() => showHotel(hotel)} aria-label={`${t.discover}: ${hotel.name}`}>
              <div className="hotel-card__image">
                <img
                  src={hotel.image}
                  alt={hotel.imageAlt}
                  loading="lazy"
                  onError={(event) => { event.currentTarget.hidden = true; }}
                />
                <span className="hotel-card__arrow"><ArrowUpRight size={19} /></span>
              </div>
              <div className="hotel-card__meta">
                <span>{t[hotel.cityKey]} · {t[hotel.countryKey]}</span>
                <span>{t.from} {formatPrice(hotel.priceUsd, currency)} / {t.perNight}</span>
              </div>
              <h3>{hotel.name}</h3>
              <p>{t[hotel.descriptionKey]}</p>
              <span className="text-link">{t.discover}<ArrowUpRight size={14} /></span>
            </button>
          </Reveal>
        ))}
      </div>
      {selectedHotel && (
        <div className="dialog-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedHotel(null);
        }}>
          <section className="hotel-dialog" role="dialog" aria-modal="true" aria-labelledby="hotel-dialog-title">
            <button className="dialog-close" type="button" onClick={() => setSelectedHotel(null)} aria-label={t.close}>
              <span aria-hidden="true">×</span>
            </button>
            <div className="hotel-dialog__image">
              <img src={selectedHotel.image} alt={selectedHotel.imageAlt} />
            </div>
            <div className="hotel-dialog__content">
              <span className="eyebrow">{t[ selectedHotel.cityKey ]} · {t[selectedHotel.countryKey]}</span>
              <h2 id="hotel-dialog-title">{selectedHotel.name}</h2>
              <p>{t[selectedHotel.atmosphereKey]}</p>
              <div className="suite-picker">
                <label htmlFor="suite-choice">{t.chooseSuite}</label>
                <select
                  id="suite-choice"
                  value={selectedSuite.id}
                  onChange={(event) => setSelectedSuite(selectedHotel.suites.find((suite) => suite.id === event.target.value))}
                >
                  {selectedHotel.suites.map((suite) => (
                    <option key={suite.id} value={suite.id}>{t[suite.nameKey]}</option>
                  ))}
                </select>
              </div>
              <div className="hotel-dialog__rate">
                <span>{t.from} {formatPrice(selectedHotel.priceUsd * selectedSuite.priceFactor, currency)}</span>
                <small>{t.perNight}</small>
              </div>
              <button className="booking-submit hotel-dialog__book" type="button" onClick={reserveSuite}>
                {t.chooseThisStay}<ArrowUpRight size={17} />
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
