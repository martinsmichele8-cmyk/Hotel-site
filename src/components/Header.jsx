import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["navDestinations", "#collection"],
  ["navStays", "#collection"],
  ["navExperiences", "#experiences"],
  ["navOffers", "#newsletter"],
];

export default function Header({ t, language, setLanguage, currency, setCurrency }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Alvora Collection — home">
        <span className="brand__monogram">A</span>
        <span className="brand__wordmark">ALVORA</span>
        <span className="brand__caption">COLLECTION</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {links.map(([key, href]) => (
          <a href={href} key={key}>{t[key]}</a>
        ))}
      </nav>
      <div className="header-controls">
        <label className="select-control">
          <span className="sr-only">Language</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            {["PT", "EN", "ES", "FR"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="select-control select-control--currency">
          <span className="sr-only">Currency</span>
          <select value={currency} onChange={(event) => setCurrency(event.target.value)}>
            {["BRL", "USD", "EUR"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <a className="header-booking" href="#booking">{t.reserve}</a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            {links.map(([key, href]) => (
              <a href={href} key={key} onClick={closeMenu}>
                {t[key]} <ArrowUpRight size={16} />
              </a>
            ))}
            <a href="#booking" onClick={closeMenu}>{t.reserve}<ArrowUpRight size={16} /></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
