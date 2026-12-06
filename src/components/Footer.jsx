import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Reveal from "./Reveal";

export function Newsletter({ t }) {
  const [submitted, setSubmitted] = useState(false);

  function submit(event) {
    event.preventDefault();
    if (event.currentTarget.reportValidity()) setSubmitted(true);
  }

  return (
    <section className="newsletter section-pad" id="newsletter">
      <Reveal>
        <span className="eyebrow eyebrow--light">{t.newsletterEyebrow}</span>
        <h2>{t.newsletterTitle}</h2>
        <p>{t.newsletterIntro}</p>
        <form className="newsletter-form" onSubmit={submit}>
          <label className="sr-only" htmlFor="newsletter-email">{t.emailPlaceholder}</label>
          <input id="newsletter-email" type="email" placeholder={t.emailPlaceholder} required disabled={submitted} />
          <button type="submit" disabled={submitted}>
            {submitted ? <>{t.subscribed}<Check size={16} /></> : <>{t.subscribe}<ArrowRight size={16} /></>}
          </button>
        </form>
        <p className="newsletter-status" role="status">{submitted ? t.thankYou : ""}</p>
      </Reveal>
    </section>
  );
}

export default function Footer({ t }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <a className="brand brand--footer" href="#home">
            <span className="brand__monogram">A</span>
            <span className="brand__wordmark">ALVORA</span>
            <span className="brand__caption">COLLECTION</span>
          </a>
          <p>{t.footerTagline}</p>
        </div>
        <div className="site-footer__column">
          <span>{t.exploreLinks}</span>
          <a href="#collection">{t.navDestinations}</a>
          <a href="#collection">{t.navStays}</a>
          <a href="#experiences">{t.navExperiences}</a>
          <a href="#newsletter">{t.navOffers}</a>
        </div>
        <div className="site-footer__column">
          <span>{t.contact}</span>
          <a href="mailto:reservations@alvoracollection.com">{t.reservations}</a>
          <a href="mailto:concierge@alvoracollection.com">{t.concierge}</a>
        </div>
        <div className="site-footer__column site-footer__column--address">
          <span>{t.findUs}</span>
          <p>{t.footerPlaces}</p>
          <a className="footer-reserve" href="#booking">{t.planStay}<ArrowUpRight size={15} /></a>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>{t.copyright}</span>
        <a href="#home">{t.backToTop}</a>
      </div>
    </footer>
  );
}
