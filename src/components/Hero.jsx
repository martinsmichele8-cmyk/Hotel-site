import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=2200&q=85",
    locationKey: "rio",
    countryKey: "brazil",
  },
  {
    image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=2200&q=85",
    locationKey: "cancun",
    countryKey: "mexico",
  },
  {
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2200&q=85",
    locationKey: "paris",
    countryKey: "france",
  },
];

export default function Hero({ t }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const reduceMotion = useReducedMotion();
  const slide = slides[activeSlide];

  function moveSlide(direction) {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
    setVideoFailed(true);
  }

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__media" style={{ backgroundImage: `url("${slide.image}")` }}>
        {!reduceMotion && !videoFailed && activeSlide === 0 && (
          <video
            className="hero__video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={slide.image}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
          >
            <source
              src="https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4"
              type="video/mp4"
            />
          </video>
        )}
      </div>
      <div className="hero__overlay" />
      <div className="hero__content">
        <motion.p
          className="eyebrow eyebrow--light"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.15 }}
        >
          {t.heroEyebrow}
        </motion.p>
        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.25 }}
        >
          {t.heroTitle}<br /><em>{t.heroEmphasis}</em>
        </motion.h1>
        <p className="hero__subtitle">{t.heroSubtitle}</p>
        <a className="hero__explore" href="#collection">
          {t.explore}<span><ArrowDown size={16} strokeWidth={1.5} /></span>
        </a>
      </div>
      <div className="hero__location">{t[slide.locationKey].toUpperCase()}&nbsp; · &nbsp;{t[slide.countryKey].toUpperCase()}</div>
      <div className="hero__carousel" aria-label={t.destinationSlides}>
        <button type="button" onClick={() => moveSlide(-1)} aria-label={t.previousDestination}><ArrowLeft size={15} /></button>
        <span className="hero__index">{String(activeSlide + 1).padStart(2, "0")} / 03</span>
        <button type="button" onClick={() => moveSlide(1)} aria-label={t.nextDestination}><ArrowRight size={15} /></button>
      </div>
    </section>
  );
}
