import { motion } from 'framer-motion';
import { ArrowRight, CalendarRange, Clock3, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ActionButton } from '../components/common/ActionButton';
import { AnimatedCounter } from '../components/common/AnimatedCounter';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { TestimonialCarousel } from '../components/common/TestimonialCarousel';
import {
  featuredEvents,
  galleryImages,
  pageHeroImages,
  specialties,
  statistics,
  whyChooseUs,
} from '../data/site';

export function HomePage() {
  return (
    <main>
      <section className="relative min-h-screen overflow-hidden">
        <img
          src={pageHeroImages.home}
          alt="Grapi Cafe interior"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(202,167,106,0.18),transparent_35%)]" />
        <div className="container-shell relative flex min-h-screen items-center pt-32">
          <div className="grid w-full items-end gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal className="max-w-3xl">
              <span className="eyebrow">Delhi Luxury Cafe</span>
              <h1 className="headline mt-7 max-w-4xl">
                Experience Luxury Dining at Grapi Cafe
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[#eadfce] sm:text-lg">
                Discover a refined New Delhi destination where boutique coffee rituals, elevated Indian plates, and warm hospitality come together in a setting designed to impress.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <ActionButton to="/menu">View Menu</ActionButton>
                <ActionButton to="/booking" variant="secondary">
                  Book Table
                </ActionButton>
              </div>
              <div className="mt-12 flex flex-wrap gap-6 text-sm text-[#eadfce]">
                <div className="flex items-center gap-3">
                  <Clock3 className="h-4 w-4 text-accentSoft" />
                  Signature service from breakfast meetings to late Delhi evenings
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-accentSoft" />
                  Boutique ambience inspired by modern Khan Market luxury
                </div>
              </div>
            </Reveal>

            <motion.div
              className="glass-panel ml-auto max-w-md p-6 sm:p-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <p className="text-sm uppercase tracking-[0.35em] text-accentSoft">Tonight at Grapi</p>
              <div className="mt-5 space-y-5">
                {featuredEvents.map((event) => (
                  <div key={event.title} className="rounded-[24px] border border-line bg-black/20 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl text-ink">{event.title}</h3>
                        <p className="mt-2 text-sm text-muted">{event.date}</p>
                      </div>
                      <event.icon className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/events"
                className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-accentSoft transition hover:text-white"
              >
                Explore Events <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="specialties" className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Featured Specialties"
            title="Signature moments shaped by Delhi taste, craft, and atmosphere"
            description="Each specialty is presented with luxurious detail so guests experience more than a menu item; they experience a polished Delhi ritual."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {specialties.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <motion.div whileHover={{ y: -8 }} className="glass-panel h-full p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-3xl text-ink">{item.title}</h3>
                  <p className="body-copy mt-4">{item.description}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section-space pt-0">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal className="glass-panel overflow-hidden">
              <img
                src={galleryImages[0].image}
                alt={galleryImages[0].title}
                className="h-full min-h-[420px] w-full object-cover"
              />
            </Reveal>
            <div>
              <SectionHeading
                eyebrow="Why Choose Us"
                title="An atmosphere where every Delhi detail feels elevated"
                description="From the first pour to the final dessert, Grapi Cafe is shaped by refined aesthetics, modern Indian hospitality, and service that feels deeply personal."
              />
              <div className="mt-10 space-y-5">
                {whyChooseUs.map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.08}>
                    <div className="glass-panel flex gap-4 p-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                        <p className="body-copy mt-2">{item.description}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((item) => (
              <AnimatedCounter key={item.label} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="section-space pt-0">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Guest Reviews"
            title="Trusted by guests who expect Delhi luxury to feel effortless"
            description="A premium cafe brand is defined by repeat visits, word-of-mouth loyalty, and memorable moments guests want to return to across the city."
            align="center"
          />
          <div className="mt-14">
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      <section id="gallery" className="section-space pt-0">
        <div className="container-shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Gallery Preview"
              title="A glimpse into the textures, light, and atmosphere of Grapi Cafe Delhi"
              description="The visual language is intentionally rich, giving future brand photography, campaign content, or CMS integration a premium Delhi frame from day one."
            />
            <ActionButton to="/about" variant="secondary">
              Explore Brand Story
            </ActionButton>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {galleryImages.slice(0, 6).map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <motion.div whileHover={{ y: -8 }} className="group relative overflow-hidden rounded-[28px] border border-line">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-sm uppercase tracking-[0.28em] text-accentSoft">Preview</p>
                    <h3 className="mt-2 font-display text-3xl text-ink">{item.title}</h3>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <Reveal className="glass-panel overflow-hidden">
            <div className="grid gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-12">
              <div>
                <p className="eyebrow">Featured Event Series</p>
                <h2 className="mt-6 font-display text-4xl text-ink sm:text-5xl">
                  Host your next Delhi celebration in a cafe designed for luxury hospitality
                </h2>
                <p className="body-copy mt-4 max-w-2xl">
                  Private parties, executive dinners, birthdays, and anniversary evenings can all be staged with premium Delhi-ready packages and mock booking flows ready for backend wiring later.
                </p>
              </div>
              <ActionButton to="/events">Book an Event</ActionButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <Reveal className="glass-panel overflow-hidden px-6 py-10 sm:px-8 lg:px-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <span className="eyebrow">Newsletter</span>
                <h2 className="mt-6 font-display text-4xl text-ink sm:text-5xl">
                  Join the Grapi Circle for Delhi tastings, events, and seasonal launches
                </h2>
                <p className="body-copy mt-4 max-w-2xl">
                  This is a frontend-only subscription UI with polished feedback states, ideal for future email marketing, festive campaigns, and Delhi event invites.
                </p>
              </div>
              <NewsletterForm />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <form
      className="glass-panel border-white/10 bg-white/[0.03] p-5"
      onSubmit={(event) => {
        event.preventDefault();
        if (!email.trim()) return;
        setSubmitted(true);
        setEmail('');
        window.setTimeout(() => setSubmitted(false), 2800);
      }}
    >
      <div className="flex flex-col gap-4 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email address"
          className="field flex-1"
        />
        <button
          type="submit"
          className="rounded-full bg-gradient-to-r from-accent to-[#9e7841] px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#1a140d]"
        >
          Subscribe
        </button>
      </div>
      <div className="mt-4 flex items-center gap-3 text-sm text-muted">
        <CalendarRange className="h-4 w-4 text-accent" />
        Members receive event previews, festive menus, and chef's table invitations.
      </div>
      {submitted ? (
        <p className="mt-4 rounded-2xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accentSoft">
          Thank you. Your subscription has been recorded in this frontend demo.
        </p>
      ) : null}
    </form>
  );
}
