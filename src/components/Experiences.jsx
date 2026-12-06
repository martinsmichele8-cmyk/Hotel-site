import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const experiences = [
  {
    key: "dining",
    titleKey: "diningTitle",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1500&q=85",
    alt: "An elegant candlelit dining room set for dinner",
  },
  {
    key: "spa",
    titleKey: "spaTitle",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85",
    alt: "A peaceful spa pool surrounded by lush greenery",
  },
];

export default function Experiences({ t }) {
  return (
    <section className="experiences" id="experiences">
      <div className="experiences__intro">
        <Reveal>
          <span className="eyebrow eyebrow--light">{t.experiencesEyebrow}</span>
          <h2>{t.experiencesTitle}<br /><em>{t.experiencesEmphasis}</em></h2>
          <p>{t.experiencesIntro}</p>
          <a className="light-link" href="#newsletter">{t.navExperiences}<ArrowUpRight size={15} /></a>
        </Reveal>
      </div>
      <div className="experiences__gallery">
        {experiences.map((item, index) => (
          <article className={`experience-card experience-card--${index + 1}`} key={item.key}>
            <img
              src={item.image}
              alt={item.alt}
              loading="lazy"
              onError={(event) => { event.currentTarget.hidden = true; }}
            />
            <div className="experience-card__copy">
              <span>{t[item.key]}</span>
              <h3>{t[item.titleKey]}</h3>
              <a href="#booking" aria-label={`${t[item.key]} — ${t.discover}`}>
                <ArrowUpRight size={18} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
