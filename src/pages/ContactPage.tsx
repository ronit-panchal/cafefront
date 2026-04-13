import { Facebook, Instagram, MapPinned, Phone, Send, Timer, Twitter } from 'lucide-react';
import { useState } from 'react';
import { BookingModal } from '../components/common/BookingModal';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { PageHero } from '../components/common/PageHero';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { contactDetails, faqs, pageHeroImages } from '../data/site';

export function ContactPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <main>
      <PageHero
        eyebrow="Contact Us"
        title="Connect with the Grapi concierge team in New Delhi for reservations, events, and enquiries"
        description="The contact page combines a high-end form, FAQ accordion, business information, and a map placeholder that can later be swapped for a live Khan Market map embed."
        image={pageHeroImages.contact}
      />

      <section className="section-space">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <SectionHeading
                eyebrow="Send a Message"
                title="A polished enquiry form designed for a premium Delhi hospitality brand"
                description="This demo uses frontend-only submission feedback while keeping the UI clean and realistic for later integration."
              />
              <Reveal className="mt-10 glass-panel p-6 sm:p-8">
                <form
                  className="grid gap-5"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setIsOpen(true);
                  }}
                >
                  <input
                    className="field"
                    placeholder="Full Name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                  <input
                    className="field"
                    placeholder="Email Address"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                  <input className="field" placeholder="Subject" required />
                  <textarea className="field min-h-36 resize-none" placeholder="Your message or booking enquiry" required />
                  <button
                    type="submit"
                    className="w-fit rounded-full bg-gradient-to-r from-accent to-[#9e7841] px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#1a140d]"
                  >
                    Submit Enquiry
                  </button>
                </form>
              </Reveal>
            </div>

            <div className="space-y-6">
              <Reveal className="glass-panel overflow-hidden">
                <div className="flex h-[320px] flex-col items-center justify-center bg-[linear-gradient(135deg,rgba(202,167,106,0.18),rgba(18,15,13,0.98))] text-center">
                  <MapPinned className="h-10 w-10 text-accentSoft" />
                  <h3 className="mt-5 font-display text-4xl text-ink">Map Placeholder</h3>
                  <p className="body-copy mt-3 max-w-sm">
                    Replace this panel with a Google Maps or Mapbox embed centered on Khan Market when live business coordinates are available.
                  </p>
                </div>
              </Reveal>

              <Reveal className="glass-panel p-6 sm:p-8" delay={0.08}>
                <p className="eyebrow">Visit Us</p>
                <div className="mt-6 space-y-4 text-sm text-muted">
                  <div className="flex gap-3">
                    <Phone className="mt-0.5 h-4 w-4 text-accent" />
                    <span>{contactDetails.phone}</span>
                  </div>
                  <div className="flex gap-3">
                    <Send className="mt-0.5 h-4 w-4 text-accent" />
                    <span>{contactDetails.email}</span>
                  </div>
                  <div className="flex gap-3">
                    <MapPinned className="mt-0.5 h-4 w-4 text-accent" />
                    <span>{contactDetails.address}</span>
                  </div>
                </div>
                <div className="mt-7 rounded-[28px] border border-line bg-white/5 p-5">
                  <div className="flex items-center gap-3">
                    <Timer className="h-4 w-4 text-accent" />
                    <p className="text-sm uppercase tracking-[0.24em] text-accentSoft">Business Hours</p>
                  </div>
                  <div className="mt-4 space-y-3 text-sm text-muted">
                    {contactDetails.hours.map((item) => (
                      <p key={item}>{item}</p>
                    ))}
                  </div>
                </div>
                <div className="mt-7 flex gap-3">
                  {[Instagram, Facebook, Twitter].map((Icon, index) => (
                    <a
                      key={index}
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted transition hover:border-accent/40 hover:text-accentSoft"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Clear answers for reservations, events, and the Delhi demo site structure"
            description="The accordion interaction is fully frontend-driven and designed to feel smooth and premium on every screen size."
          />
          <div className="mt-12">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Message Received"
        message="Your Delhi enquiry has been submitted with frontend-only logic. The experience is ready to connect to email or CRM workflows later."
        summary={
          <div className="space-y-2 text-sm text-[#eadfce]">
            <p><span className="text-muted">Name:</span> {name}</p>
            <p><span className="text-muted">Email:</span> {email}</p>
          </div>
        }
      />
    </main>
  );
}
