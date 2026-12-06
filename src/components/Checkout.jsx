import { useMemo, useState } from "react";
import { Check, Copy, LockKeyhole, X } from "lucide-react";

const localeByLanguage = { PT: "pt-BR", EN: "en-US", ES: "es-ES", FR: "fr-FR" };
const pixCode = "00020126580014BR.GOV.BCB.PIX0136ALVORA-COLLECTION-RESERVA-DEMONSTRACAO5204000053039865802BR5917ALVORA COLLECTION6009SAO PAULO62070503***6304DEMO";

export default function Checkout({ reservation, t, language, currency, formatPrice, onClose }) {
  const [method, setMethod] = useState("pix");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [confirmed, setConfirmed] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardError, setCardError] = useState("");
  const [installments, setInstallments] = useState("10");

  const nights = Math.max(1, Math.round(
    (new Date(`${reservation.checkOut}T00:00:00`) - new Date(`${reservation.checkIn}T00:00:00`)) / 86400000,
  ));
  const nightlyUsd = reservation.hotel.priceUsd * reservation.suite.priceFactor;
  const subtotalUsd = nightlyUsd * nights;
  const taxesUsd = subtotalUsd * 0.1;
  const discountUsd = method === "pix" && currency === "BRL" ? (subtotalUsd + taxesUsd) * 0.05 : 0;
  const totalUsd = subtotalUsd + taxesUsd - discountUsd;
  const dateFormatter = new Intl.DateTimeFormat(localeByLanguage[language], {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const stayDates = `${dateFormatter.format(new Date(`${reservation.checkIn}T12:00:00`))} — ${dateFormatter.format(new Date(`${reservation.checkOut}T12:00:00`))}`;
  const qrCells = useMemo(() => makeQrCells(`${reservation.hotel.id}-${reservation.checkIn}-${totalUsd}`), [
    reservation.hotel.id,
    reservation.checkIn,
    totalUsd,
  ]);
  const installmentCount = currency === "BRL" && method === "credit" ? Number(installments) : 1;
  const detectedBrand = getCardBrand(cardNumber);

  async function copyPixCode() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(pixCode);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  }

  function confirmPayment(event) {
    event.preventDefault();
    if (method !== "pix") {
      const digits = cardNumber.replace(/\D/g, "");
      if (digits.length < 13 || digits.length > 19) {
        setCardError(t.invalidCardNumber);
        return;
      }
    }
    setCardError("");
    setConfirmed(`ALV-${Date.now().toString(36).toUpperCase().slice(-6)}`);
  }

  return (
    <div className="dialog-backdrop checkout-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="checkout-dialog" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <button className="dialog-close checkout-close" type="button" onClick={onClose} aria-label={t.close}>
          <X size={20} />
        </button>
        {confirmed ? (
          <div className="confirmation">
            <div className="confirmation__icon"><Check size={26} /></div>
            <span className="eyebrow">{t.confirmationEyebrow}</span>
            <h2 id="checkout-title">{t.bookingConfirmed}</h2>
            <p>{t.confirmationMessage}</p>
            <div className="confirmation__reference">
              <span>{t.bookingReference}</span>
              <strong>{confirmed}</strong>
            </div>
            <div className="confirmation__details">
              <span>{reservation.hotel.name} · {t[reservation.suite.nameKey]}</span>
              <span>{stayDates} · {reservation.guests} {t.guestCount}</span>
              <span>{t.paymentMethod}: {t[`${method}Label`]}</span>
              <strong>{formatPrice(totalUsd, currency, 2)}</strong>
            </div>
            <p className="checkout-disclaimer">{t.demoPaymentNotice}</p>
            <button className="booking-submit confirmation__button" type="button" onClick={onClose}>{t.done}</button>
          </div>
        ) : (
          <div className="checkout-layout">
            <aside className="stay-summary">
              <span className="eyebrow">{t.yourStay}</span>
              <h2 id="checkout-title">{t.completeReservation}</h2>
              <div className="stay-summary__image">
                <img src={reservation.hotel.image} alt={reservation.hotel.imageAlt} />
              </div>
              <h3>{reservation.hotel.name}</h3>
              <p>{t[reservation.suite.nameKey]}</p>
              <div className="stay-summary__facts">
                <div><span>{t.dates}</span><strong>{stayDates}</strong></div>
                <div><span>{t.guests}</span><strong>{reservation.guests} {t.guestCount}</strong></div>
                <div><span>{t.nights}</span><strong>{nights} {t.nightLabel}</strong></div>
              </div>
              <div className="price-breakdown">
                <div><span>{t.roomSubtotal} · {nights} {t.nightLabel}</span><span>{formatPrice(subtotalUsd, currency)}</span></div>
                <div><span>{t.taxesAndFees}</span><span>{formatPrice(taxesUsd, currency)}</span></div>
                {discountUsd > 0 && <div className="price-discount"><span>{t.pixCourtesy}</span><span>−{formatPrice(discountUsd, currency)}</span></div>}
                <div className="price-total"><strong>{t.total}</strong><strong>{formatPrice(totalUsd, currency, 2)}</strong></div>
                {method === "credit" && currency === "BRL" && (
                  <small>{t.installmentCaption.replace("{count}", String(installmentCount)).replace("{amount}", formatPrice(totalUsd / installmentCount, currency, 2))}</small>
                )}
              </div>
            </aside>
            <div className="payment-panel">
              <div className="payment-panel__heading">
                <span className="eyebrow">{t.secureCheckout}</span>
                <span className="secure-mark"><LockKeyhole size={13} /> {t.securePayment}</span>
              </div>
              <div className="payment-tabs" role="tablist" aria-label={t.paymentMethod}>
                {["pix", "credit", "debit"].map((item) => (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={method === item}
                    className={method === item ? "payment-tab is-active" : "payment-tab"}
                    key={item}
                    onClick={() => { setMethod(item); setCardError(""); }}
                  >
                    {t[`${item}Label`]}
                  </button>
                ))}
              </div>
              {method === "pix" ? (
                <form onSubmit={confirmPayment}>
                  <div className="payment-intro">
                    <h3>{t.pixTitle}</h3>
                    <p>{currency === "BRL" ? t.pixInstantDiscount : t.pixForeignNote}</p>
                  </div>
                  <div className="pix-instructions">
                    <div className="fake-qr" role="img" aria-label={t.simulatedQrLabel}>
                      {qrCells.map((dark, index) => <span className={dark ? "is-dark" : ""} key={index} />)}
                    </div>
                    <div>
                      <strong>{t.pixScanTitle}</strong>
                      <p>{t.pixScanCopy}</p>
                      <span className="pix-simulation">{t.simulatedQrLabel}</span>
                    </div>
                  </div>
                  <label className="form-label" htmlFor="pix-copy-code">{t.pixCopyLabel}</label>
                  <div className="copy-code">
                    <input id="pix-copy-code" value={pixCode} readOnly aria-label={t.pixCopyLabel} />
                    <button type="button" onClick={copyPixCode} aria-label={t.copyPixCode}>
                      {copied ? <Check size={17} /> : <Copy size={17} />}
                    </button>
                  </div>
                  <p className="form-feedback" role="status">{copied ? t.pixCopied : copyError ? t.copyUnavailable : ""}</p>
                  <button className="booking-submit payment-submit" type="submit">{t.confirmPixPayment}</button>
                </form>
              ) : (
                <form onSubmit={confirmPayment}>
                  <div className="payment-intro">
                    <h3>{method === "credit" ? t.creditTitle : t.debitTitle}</h3>
                    <p>{method === "credit" ? t.creditDescription : t.debitDescription}</p>
                  </div>
                  <label className="form-label" htmlFor="card-number">{t.cardNumber}</label>
                  <div className="card-number-field">
                    <input
                      id="card-number"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      maxLength={23}
                      onChange={(event) => setCardNumber(formatCardNumber(event.target.value))}
                      required
                    />
                    <span>{detectedBrand}</span>
                  </div>
                  <label className="form-label" htmlFor="card-holder">{t.cardHolder}</label>
                  <input className="payment-input" id="card-holder" type="text" autoComplete="cc-name" placeholder={t.cardHolderPlaceholder} minLength={2} required />
                  <div className="form-row">
                    <div>
                      <label className="form-label" htmlFor="card-expiry">{t.cardExpiry}</label>
                      <input className="payment-input" id="card-expiry" type="text" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/AA" pattern="(0[1-9]|1[0-2])/[0-9]{2}" maxLength={5} required />
                    </div>
                    <div>
                      <label className="form-label" htmlFor="card-cvv">{t.cardSecurity}</label>
                      <input className="payment-input" id="card-cvv" type="password" inputMode="numeric" autoComplete="cc-csc" placeholder="•••" pattern="[0-9]{3,4}" maxLength={4} required />
                    </div>
                  </div>
                  {method === "credit" && currency === "BRL" && (
                    <label className="form-label installment-select" htmlFor="installments">
                      {t.installments}
                      <select id="installments" value={installments} onChange={(event) => setInstallments(event.target.value)}>
                        <option value="1">1x {formatPrice(totalUsd, currency, 2)} {t.noInterest}</option>
                        {[2, 3, 5, 10].map((count) => (
                          <option value={count} key={count}>
                            {count}x {formatPrice(totalUsd / count, currency, 2)} {t.noInterest}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  {method === "debit" && <p className="secure-note"><LockKeyhole size={15} /> {t.debitSecureNotice}</p>}
                  <p className="form-feedback" role="alert">{cardError}</p>
                  <button className="booking-submit payment-submit" type="submit">
                    {method === "credit" ? t.confirmCardPayment : t.confirmDebitPayment}
                  </button>
                </form>
              )}
              <p className="checkout-disclaimer">{t.demoPaymentNotice}</p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 19);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function getCardBrand(value) {
  const digits = value.replace(/\D/g, "");
  if (/^4/.test(digits)) return "VISA";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "MASTERCARD";
  if (/^3[47]/.test(digits)) return "AMEX";
  if (/^(6011|65|64[4-9])/.test(digits)) return "ELO";
  return "CARD";
}

function makeQrCells(seed) {
  return Array.from({ length: 441 }, (_, index) => {
    const row = Math.floor(index / 21);
    const column = index % 21;
    for (const [top, left] of [[0, 0], [0, 14], [14, 0]]) {
      if (row >= top && row < top + 7 && column >= left && column < left + 7) {
        const edge = row === top || row === top + 6 || column === left || column === left + 6;
        const centre = row >= top + 2 && row <= top + 4 && column >= left + 2 && column <= left + 4;
        return edge || centre;
      }
    }
    const charCode = seed.charCodeAt((row * 21 + column) % seed.length);
    return (charCode + row * 7 + column * 13) % 3 !== 0;
  });
}
