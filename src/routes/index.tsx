import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  MessageCircle,
  Plane,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState, type FormEvent } from "react";

import { submitContactRequest } from "@/lib/contact.functions";
import heroImage from "@/assets/motova-nairobi-hero.jpg.asset.json";

const whatsappUrl = "https://wa.me/254768893142";
const emailLink = (subject: string) =>
  `mailto:info@motova.africa?subject=${encodeURIComponent(subject)}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Motova Africa | Executive Chauffeur Services in Nairobi" },
      {
        name: "description",
        content:
          "Thoughtfully planned executive chauffeur services in Nairobi and beyond. Airport transfers, corporate travel and discreet, attentive service from Motova Africa.",
      },
      { property: "og:title", content: "Motova Africa | Executive Chauffeur Services" },
      {
        property: "og:description",
        content:
          "Thoughtfully planned executive chauffeur services in Nairobi and beyond.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#top"
      className={`brand-lockup ${light ? "brand-lockup-light" : ""}`}
      aria-label="Motova Africa — home"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 42 42"
        className="brand-symbol"
        fill="none"
      >
        <path
          d="M8.5 31.5V10.5H13.7L21 22.1L28.3 10.5H33.5V31.5H27.9V20.1L22.5 28.7H19.5L14.1 20.1V31.5H8.5Z"
          fill="currentColor"
        />
      </svg>
      <span className="brand-wordmark">
        <span>MOTOVA</span>
        <span className="brand-subline">AFRICA</span>
      </span>
    </a>
  );
}

function Index() {
  const submitContact = useServerFn(submitContactRequest);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setFormMessage(null);

    try {
      const result = await submitContact({
        data: {
          fullName: String(formData.get("fullName") ?? ""),
          email: String(formData.get("email") ?? ""),
          service: String(formData.get("service") ?? ""),
          message: String(formData.get("message") ?? ""),
          website: String(formData.get("website") ?? ""),
        },
      });

      if (result.ok) {
        form.reset();
        setFormMessage({ kind: "success", text: "Thank you. Your enquiry has been received." });
      } else {
        setFormMessage({
          kind: "error",
          text: "We couldn’t send your enquiry just now. Please try WhatsApp instead.",
        });
      }
    } catch {
      setFormMessage({
        kind: "error",
        text: "We couldn’t send your enquiry just now. Please try WhatsApp instead.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="motova-site overflow-hidden bg-background text-foreground">
      <section id="top" className="hero-section relative isolate min-h-[min(900px,100svh)]">
        <img
          src={heroImage.url}
          alt=""
          fetchPriority="high"
          width={1792}
          height={1024}
          className="hero-image absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="hero-scrim absolute inset-0 -z-10" />

        <header className="site-header relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-5 md:px-12 md:py-7">
          <BrandMark light />
          <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#approach">Our approach</a>
            <a className="nav-link" href="#contact">Contact</a>
          </nav>
          <a className="header-cta" href={emailLink("Plan your journey with Motova")}>
            <span>Plan a journey</span>
            <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.7} />
          </a>
        </header>

        <div className="hero-content mx-auto flex w-full max-w-[1440px] flex-col px-5 pb-10 pt-20 md:px-12 md:pb-12 md:pt-28">
          <div className="hero-copy max-w-[750px]">
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-rule" />
              Nairobi · Kenya
              <span className="eyebrow-separator">/</span>
              Executive chauffeur services
            </p>
            <h1 className="hero-title mt-7">
              Arrive with
              <br />
              <em>intention.</em>
            </h1>
            <p className="hero-description mt-6 max-w-[480px]">
              Considered chauffeur travel for people whose time, comfort and
              privacy matter.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a className="button-light" href={emailLink("Plan your journey with Motova")}>
                <span>Plan your journey</span>
                <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.7} />
              </a>
              <a className="text-link-light" href="#services">
                Explore our services <ArrowDown aria-hidden="true" size={14} />
              </a>
            </div>
          </div>

          <div className="hero-bottom mt-auto flex flex-wrap items-end justify-between gap-6 pt-24">
            <p className="hero-caption">
              <span className="caption-dot" />
              A more considered way to move
            </p>
            <p className="hero-availability">
              <Clock3 aria-hidden="true" size={15} strokeWidth={1.6} />
              Operations desk · 24/7
            </p>
          </div>
        </div>
      </section>

      <section className="promise-strip" aria-label="Our service">
        <div className="promise-inner mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 md:gap-x-12 md:px-12">
          <span>Planned around you</span>
          <i aria-hidden="true" />
          <span>Attentive, vetted chauffeurs</span>
          <i aria-hidden="true" />
          <span>Monitored by our operations desk</span>
        </div>
      </section>

      <section id="approach" className="intro-section page-gutter">
        <div className="intro-grid mx-auto grid max-w-[1240px] gap-9 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
          <div>
            <p className="eyebrow eyebrow-dark">
              <span className="eyebrow-rule" />
              The Motova difference
            </p>
            <h2 className="section-title mt-6">
              Not a ride.
              <br />
              <em>A journey, thoughtfully planned.</em>
            </h2>
          </div>
          <div className="intro-aside self-end">
            <p>
              We plan each journey with you, then match the details to the
              service you need. Calm coordination, considered care and a clear
              written quote — from the first conversation to the final
              destination.
            </p>
            <a className="text-link-dark mt-6 inline-flex" href={emailLink("Enquiry for Motova")}>
              Talk to our team <ArrowRight aria-hidden="true" size={15} />
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="services-section page-gutter">
        <div className="mx-auto max-w-[1240px]">
          <div className="section-heading-row mb-9 flex flex-wrap items-end justify-between gap-5 md:mb-12">
            <div>
              <p className="eyebrow eyebrow-dark">
                <span className="eyebrow-rule" />
                Made for the way you travel
              </p>
              <h2 className="section-title mt-5">A service for every arrival.</h2>
            </div>
            <a className="text-link-dark" href={emailLink("Enquiry about chauffeur services")}>
              Find your service <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>

          <div className="service-grid grid gap-4 md:grid-cols-3 md:gap-5">
            <article className="service-card">
              <div className="card-topline">
                <span className="card-icon"><Plane aria-hidden="true" size={20} strokeWidth={1.5} /></span>
                <span className="card-index">01</span>
              </div>
              <p className="card-category">At the airport</p>
              <h3>Arrive, without the rush.</h3>
              <p className="card-description">
                Nairobi transfers from JKIA and Wilson Airport, with flight
                tracking and a chauffeur in position ahead of your scheduled time.
              </p>
              <a className="card-link" href={emailLink("Airport transfer enquiry")} aria-label="Enquire about airport transfers">
                Enquire about airport transfers <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </article>

            <article className="service-card service-card-featured">
              <div className="card-topline">
                <span className="card-icon"><Sparkles aria-hidden="true" size={20} strokeWidth={1.5} /></span>
                <span className="card-index">02</span>
              </div>
              <p className="card-category">Across your day</p>
              <h3>Space to focus on what matters.</h3>
              <p className="card-description">
                Point-to-point transfers, a chauffeur by the hour or a dedicated
                car and chauffeur for the day — planned around your schedule.
              </p>
              <a className="card-link" href={emailLink("Executive travel enquiry")} aria-label="Enquire about executive travel">
                Enquire about executive travel <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </article>

            <article className="service-card">
              <div className="card-topline">
                <span className="card-icon"><ShieldCheck aria-hidden="true" size={20} strokeWidth={1.5} /></span>
                <span className="card-index">03</span>
              </div>
              <p className="card-category">For your organisation</p>
              <h3>Travel that works as one.</h3>
              <p className="card-description">
                Corporate travel support with authorised bookers, one itemised
                monthly invoice and a named account manager.
              </p>
              <a className="card-link" href={emailLink("Corporate travel enquiry")} aria-label="Enquire about corporate travel">
                Enquire about corporate travel <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="principles-section page-gutter">
        <div className="principles-inner mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-rule" />
              The details matter
            </p>
            <h2 className="section-title section-title-light mt-6">
              Thoughtful from
              <br />
              <em>start to finish.</em>
            </h2>
          </div>
          <div className="principle-list">
            <div className="principle-row">
              <span>01</span>
              <div>
                <h3>A plan made with you</h3>
                <p>Every trip starts with the details that matter to your journey.</p>
              </div>
            </div>
            <div className="principle-row">
              <span>02</span>
              <div>
                <h3>Clarity before you travel</h3>
                <p>Your service is quoted in writing before a booking is confirmed.</p>
              </div>
            </div>
            <div className="principle-row">
              <span>03</span>
              <div>
                <h3>Care, with discretion</h3>
                <p>Vetted chauffeurs and an operations desk monitoring the journey.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section page-gutter">
        <div className="contact-card mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div className="max-w-[660px]">
            <p className="eyebrow eyebrow-dark">
              <span className="eyebrow-rule" />
              Contact us
            </p>
            <h2 className="section-title mt-6">Plan your journey.</h2>
            <p className="contact-copy mt-4">
              Tell our team where you need to be. We’ll plan the journey with you.
            </p>
          </div>
          <div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-field-grid">
                <div className="form-field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    name="fullName"
                    autoComplete="name"
                    maxLength={120}
                    required
                    disabled={isSubmitting}
                    className="contact-input"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={255}
                    required
                    disabled={isSubmitting}
                    className="contact-input"
                  />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="contact-service">What can we help with?</label>
                <input
                  id="contact-service"
                  name="service"
                  maxLength={120}
                  placeholder="Airport transfer, executive travel, corporate travel…"
                  required
                  disabled={isSubmitting}
                  className="contact-input"
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Journey details</label>
                <textarea
                  id="contact-message"
                  name="message"
                  maxLength={2000}
                  rows={4}
                  placeholder="Share your dates, locations and anything else we should know."
                  required
                  disabled={isSubmitting}
                  className="contact-input contact-textarea"
                />
              </div>
              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="form-submit-row">
                <button className="button-dark" type="submit" disabled={isSubmitting}>
                  <span>{isSubmitting ? "Sending…" : "Send your enquiry"}</span>
                  <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.7} />
                </button>
                <a className="contact-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle aria-hidden="true" size={14} strokeWidth={1.7} />
                  Prefer WhatsApp? Message us
                </a>
              </div>
              {formMessage && (
                <p
                  aria-live="polite"
                  className={`form-feedback ${formMessage.kind === "error" ? "form-feedback-error" : ""}`}
                >
                  {formMessage.text}
                </p>
              )}
            </form>
            <a className="contact-email-link" href={emailLink("Plan your journey with Motova")}>
              Or email Motova directly at info@motova.africa
            </a>
          </div>
        </div>
        <p className="request-note mx-auto max-w-[1240px]">
          A journey request is not a confirmed booking. Our team will share a quote for your review.
        </p>
      </section>

      <footer className="site-footer">
        <div className="footer-inner mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-12">
          <BrandMark />
          <div className="footer-contact">
            <span>Nairobi, Kenya</span>
            <span className="footer-divider">·</span>
            <a href="tel:+254768893142">+254 768 893 142</a>
            <span className="footer-divider">·</span>
            <span>Operations desk · 24/7</span>
          </div>
          <p className="footer-legal">© {new Date().getFullYear()} WezaLife Technologies Limited</p>
        </div>
      </footer>
    </main>
  );
}