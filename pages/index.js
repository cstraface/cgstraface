import Head from "next/head";
import Link from "next/link";
import ContactForm from "@/src/components/ContactForm";
import { ObfEmail, ObfPhone } from "@/src/components/ContactInfo";
import Rotator from "@/src/components/Rotator";
import SiteLayout from "@/src/components/SiteLayout";
import {
  about,
  clientLogos,
  experience,
  hero,
  services,
  testimonials,
} from "@/src/content/site";

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Brick Enterprises LLC",
  description:
    "Shopify expert and e-commerce consultant based in Meridian, Idaho. Specializing in store setup, theme development, automation, and ongoing e-commerce administration for D2C brands.",
  url: "https://cgstraface.com",
  founder: {
    "@type": "Person",
    name: "Chris Straface",
    jobTitle: "Shopify Expert & E-Commerce Consultant",
    sameAs: "https://linkedin.com/in/cstraface",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Meridian",
    addressRegion: "ID",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Meridian" },
    { "@type": "City", name: "Boise" },
    { "@type": "City", name: "Nampa" },
    { "@type": "AdministrativeArea", name: "Treasure Valley" },
    { "@type": "State", name: "Idaho" },
  ],
  knowsAbout: [
    "Shopify",
    "E-Commerce",
    "D2C",
    "Shopify Theme Development",
    "Shopify Automations",
    "Product Management",
  ],
  sameAs: ["https://linkedin.com/in/cstraface"],
};

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <SiteLayout>
      <Head>
        <title>Shopify Expert — Meridian, Idaho | Brick Enterprises LLC</title>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      {/* HERO */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <p className="eyebrow">Hi, I&rsquo;m Chris</p>
            <h1>
              Shopify <Rotator words={hero.rotating} />
              <br />
              based in Idaho.
            </h1>
            <p className="lead">{hero.subtitle}</p>
            <div className="actions">
              <a className="btn" href="#contact">
                Get started
              </a>
              <a className="btn btn--ghost" href="#services">
                Shopify services
              </a>
            </div>
            <p className="hero__location">📍 Meridian, Idaho</p>
          </div>
          <div className="hero__art">
            <img src="/img/about/2.png" alt="" width="545" height="621" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="container">
          <div className="about">
            <div>
              <p className="eyebrow">Nice to meet you</p>
              <h2>Chris Straface</h2>
              <p className="about__role">
                Product Manager &amp; <Rotator words={about.rotating} />
              </p>
              <dl className="about__contact">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <ObfEmail />
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <ObfPhone />
                  </dd>
                </div>
              </dl>
            </div>
            <div className="about__body">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </div>

          <ul className="stats">
            {about.stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>

          <div className="experience">
            <SectionHeading eyebrow="Experience" title="My past few years" />
            <ol className="timeline">
              {experience.map((job) => (
                <li key={job.company}>
                  <p className="timeline__date">{job.date}</p>
                  <div>
                    <h3>
                      {job.role} <span>· {job.company}</span>
                    </h3>
                    <p>{job.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section section--tint">
        <div className="container">
          <SectionHeading eyebrow="Services" title="How I can help your store" />
          <ul className="cards">
            {services.map((s, i) => (
              <li key={s.name} className="card">
                <span className="card__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CLIENTS + TESTIMONIALS */}
      <section id="clients" className="section">
        <div className="container">
          <SectionHeading eyebrow="Clients" title="Customers & clients" />
          <ul className="logos">
            {clientLogos.map((src) => (
              <li key={src}>
                <img src={src} alt="Client logo" width="289" height="180" loading="lazy" />
              </li>
            ))}
          </ul>

          <div className="testimonials">
            <SectionHeading eyebrow="Testimonials" title="What clients say" />
            <div className="quotes">
              {testimonials.map((t) => (
                <figure key={t.name} className="quote">
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <span className="avatar" aria-hidden="true">
                      {t.name[0]}
                    </span>
                    <span>
                      <strong>{t.name}</strong>
                      <span>{t.title}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <a
              className="btn btn--ghost center"
              href="https://linkedin.com/in/cstraface"
              target="_blank"
              rel="noopener noreferrer"
            >
              More recommendations on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section section--tint">
        <div className="container contact">
          <div>
            <SectionHeading eyebrow="Let's connect" title="Get in touch" />
            <p>
              You can use the contact form to contact me regarding my services and pricing.
            </p>
            <p>
              Have a new project in mind? <Link href="/intake">Fill out a project brief</Link>{" "}
              and I&rsquo;ll get back to you within 1&ndash;2 business days.
            </p>
            <ul className="contact__info">
              <li>
                <ObfEmail />
              </li>
              <li>
                <ObfPhone />
              </li>
              <li>Meridian, Idaho</li>
            </ul>
            <iframe
              className="map"
              title="Map of Meridian, Idaho"
              src="https://maps.google.com/maps?q=Meridian%20Idaho&t=&z=7&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
            />
          </div>
          <ContactForm />
        </div>
      </section>
    </SiteLayout>
  );
}
