import { useMemo, useState } from 'react';
import { ActionButton } from '../components/common/ActionButton';
import { BookingModal } from '../components/common/BookingModal';
import { PageHero } from '../components/common/PageHero';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { pageHeroImages } from '../data/site';

type BookingFormState = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
};

const initialForm: BookingFormState = {
  name: '',
  phone: '',
  email: '',
  date: '',
  time: '',
  guests: '2',
  requests: '',
};

export function BookingPage() {
  const [form, setForm] = useState<BookingFormState>(initialForm);
  const [isOpen, setIsOpen] = useState(false);

  const summary = useMemo(
    () => [
      { label: 'Guest', value: form.name || 'Your name' },
      { label: 'Date', value: form.date || 'Select date' },
      { label: 'Time', value: form.time || 'Select time' },
      { label: 'Party Size', value: `${form.guests} guests` },
      { label: 'Contact', value: form.email || form.phone || 'Add email or phone' },
    ],
    [form],
  );

  return (
    <main>
      <PageHero
        eyebrow="Table Booking"
        title="Reserve a refined table in Delhi with elegant frontend booking flows"
        description="Every field is ready for future backend integration while already offering premium client-ready UX, summary previews, and polished confirmation feedback."
        image={pageHeroImages.booking}
        actions={
          <>
            <ActionButton to="/menu">View Menu</ActionButton>
            <ActionButton to="/contact" variant="secondary">
              Contact Concierge
            </ActionButton>
          </>
        }
      />

      <section className="section-space">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <SectionHeading
                eyebrow="Reservation Form"
                title="Designed to feel like a premium Delhi hospitality concierge touchpoint"
                description="The layout is intentionally modular so validation, API calls, and real-time availability can be added without redesigning the experience."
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
                    <span className="mb-2 block text-sm text-muted">Name</span>
                    <input
                      className="field"
                      value={form.name}
                      onChange={(event) => setForm({ ...form, name: event.target.value })}
                      placeholder="Aarav Malhotra"
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Phone</span>
                    <input
                      className="field"
                      value={form.phone}
                      onChange={(event) => setForm({ ...form, phone: event.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Email</span>
                    <input
                      className="field"
                      type="email"
                      value={form.email}
                      onChange={(event) => setForm({ ...form, email: event.target.value })}
                      placeholder="aarav@email.com"
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Date</span>
                    <input
                      className="field"
                      type="date"
                      value={form.date}
                      onChange={(event) => setForm({ ...form, date: event.target.value })}
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Time</span>
                    <input
                      className="field"
                      type="time"
                      value={form.time}
                      onChange={(event) => setForm({ ...form, time: event.target.value })}
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Guests</span>
                    <select
                      className="field"
                      value={form.guests}
                      onChange={(event) => setForm({ ...form, guests: event.target.value })}
                    >
                      {['1', '2', '4', '6', '8', '10'].map((guest) => (
                        <option key={guest} value={guest}>
                          {guest} Guests
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-sm text-muted">Special Requests</span>
                    <textarea
                      className="field min-h-32 resize-none"
                      value={form.requests}
                      onChange={(event) => setForm({ ...form, requests: event.target.value })}
                      placeholder="Window seating, quiet corner, celebration setup, or tasting menu interest"
                    />
                  </label>
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="rounded-full bg-gradient-to-r from-accent to-[#9e7841] px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#1a140d]"
                    >
                      Confirm Reservation
                    </button>
                  </div>
                </form>
              </Reveal>
            </div>

            <Reveal className="glass-panel h-fit p-6 sm:p-8">
              <p className="eyebrow">Booking Summary</p>
              <h3 className="mt-6 font-display text-4xl text-ink">Preview your Delhi evening</h3>
              <div className="mt-8 space-y-4">
                {summary.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-white/5 px-4 py-4">
                    <span className="text-sm uppercase tracking-[0.2em] text-muted">{item.label}</span>
                    <span className="text-right text-sm font-semibold text-ink">{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-[28px] border border-accent/20 bg-accent/10 p-5">
                <p className="text-sm uppercase tracking-[0.22em] text-accentSoft">Luxury Note</p>
                <p className="mt-3 body-copy text-[#eadfce]">
                  In a real system, this panel can also display live slot availability, festive surcharges, and preferred seating for Delhi weekends.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Reservation Confirmed"
        message="Your Delhi table request has been captured with frontend-only logic. This modal is ready to be connected to a live booking API later."
        summary={
          <div className="space-y-2 text-sm text-[#eadfce]">
            <p><span className="text-muted">Name:</span> {form.name}</p>
            <p><span className="text-muted">Date:</span> {form.date}</p>
            <p><span className="text-muted">Time:</span> {form.time}</p>
            <p><span className="text-muted">Guests:</span> {form.guests}</p>
          </div>
        }
      />
    </main>
  );
}
