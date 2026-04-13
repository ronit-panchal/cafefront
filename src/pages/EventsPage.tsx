import { useMemo, useState } from 'react';
import { BookingModal } from '../components/common/BookingModal';
import { PageHero } from '../components/common/PageHero';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { eventCards, pageHeroImages, type EventType } from '../data/site';

type EventFormState = {
  eventType: EventType;
  packageName: string;
  name: string;
  email: string;
  phone: string;
  guests: string;
  notes: string;
};

export function EventsPage() {
  const [form, setForm] = useState<EventFormState>({
    eventType: 'Private Party',
    packageName: eventCards[0].packages[0],
    name: '',
    email: '',
    phone: '',
    guests: '20',
    notes: '',
  });
  const [isOpen, setIsOpen] = useState(false);

  const activeEvent = useMemo(
    () => eventCards.find((event) => event.type === form.eventType) ?? eventCards[0],
    [form.eventType],
  );

  return (
    <main>
      <PageHero
        eyebrow="Event Booking"
        title="Private celebrations and corporate hosting with premium Delhi package selection"
        description="This page combines event showcases, package switching, and polished confirmation flows, all ready for future CRM or booking system integration."
        image={pageHeroImages.events}
      />

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Event Showcase"
            title="Choose the celebration style that fits your Delhi occasion"
            description="Each event card offers visual storytelling and package structure that can later be backed by real pricing, availability, and custom add-ons."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {eventCards.map((event, index) => (
              <Reveal key={event.type} delay={index * 0.06}>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      eventType: event.type,
                      packageName: event.packages[0],
                    })
                  }
                  className={`group glass-panel overflow-hidden text-left transition ${
                    form.eventType === event.type ? 'ring-1 ring-accent/40' : ''
                  }`}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.type}
                      className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-0 p-5">
                      <p className="text-xs uppercase tracking-[0.28em] text-accentSoft">Event Type</p>
                      <h3 className="mt-2 font-display text-3xl text-ink">{event.type}</h3>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-sm font-semibold text-accentSoft">{event.tagline}</p>
                    <p className="body-copy mt-3">{event.description}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="glass-panel h-fit overflow-hidden">
              <img src={activeEvent.image} alt={activeEvent.type} className="h-80 w-full object-cover" />
              <div className="p-6 sm:p-8">
                <p className="eyebrow">{activeEvent.type}</p>
                <h3 className="mt-6 font-display text-4xl text-ink">{activeEvent.tagline}</h3>
                <p className="body-copy mt-4">{activeEvent.description}</p>
                <div className="mt-8 space-y-3">
                  {activeEvent.packages.map((pack) => (
                    <button
                      key={pack}
                      type="button"
                      onClick={() => setForm({ ...form, packageName: pack })}
                      className={`w-full rounded-2xl border px-4 py-4 text-left text-sm transition ${
                        form.packageName === pack
                          ? 'border-accent/40 bg-accent/10 text-accentSoft'
                          : 'border-line bg-white/5 text-muted hover:text-ink'
                      }`}
                    >
                      {pack}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow="Event Inquiry"
                title="A flexible enquiry flow for private dining and curated Delhi occasions"
                description="The form updates package options dynamically based on the chosen event type and uses frontend success feedback for a complete demo experience."
              />
              <Reveal className="mt-10 glass-panel p-6 sm:p-8">
                <form
                  className="grid gap-5 md:grid-cols-2"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setIsOpen(true);
                  }}
                >
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Event Type</span>
                    <select
                      className="field"
                      value={form.eventType}
                      onChange={(event) => {
                        const eventType = event.target.value as EventType;
                        const target = eventCards.find((item) => item.type === eventType) ?? eventCards[0];
                        setForm({
                          ...form,
                          eventType,
                          packageName: target.packages[0],
                        });
                      }}
                    >
                      {eventCards.map((event) => (
                        <option key={event.type} value={event.type}>
                          {event.type}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Package</span>
                    <select
                      className="field"
                      value={form.packageName}
                      onChange={(event) => setForm({ ...form, packageName: event.target.value })}
                    >
                      {activeEvent.packages.map((pack) => (
                        <option key={pack} value={pack}>
                          {pack}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Full Name</span>
                    <input
                      className="field"
                      value={form.name}
                      onChange={(event) => setForm({ ...form, name: event.target.value })}
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Email</span>
                    <input
                      type="email"
                      className="field"
                      value={form.email}
                      onChange={(event) => setForm({ ...form, email: event.target.value })}
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Phone</span>
                    <input
                      className="field"
                      value={form.phone}
                      onChange={(event) => setForm({ ...form, phone: event.target.value })}
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Estimated Guests</span>
                    <input
                      className="field"
                      value={form.guests}
                      onChange={(event) => setForm({ ...form, guests: event.target.value })}
                      required
                    />
                  </label>
                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-sm text-muted">Event Notes</span>
                    <textarea
                      className="field min-h-32 resize-none"
                      value={form.notes}
                      onChange={(event) => setForm({ ...form, notes: event.target.value })}
                      placeholder="Tell us about your theme, guest list, menu preferences, floral styling, or staging requests."
                    />
                  </label>
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="rounded-full bg-gradient-to-r from-accent to-[#9e7841] px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#1a140d]"
                    >
                      Submit Event Inquiry
                    </button>
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Event Request Sent"
        message="Your premium Delhi event enquiry has been submitted in this frontend demo. The interaction is structured to connect cleanly to a real events workflow later."
        summary={
          <div className="space-y-2 text-sm text-[#eadfce]">
            <p><span className="text-muted">Event:</span> {form.eventType}</p>
            <p><span className="text-muted">Package:</span> {form.packageName}</p>
            <p><span className="text-muted">Contact:</span> {form.name} - {form.email}</p>
            <p><span className="text-muted">Guests:</span> {form.guests}</p>
          </div>
        }
      />
    </main>
  );
}
