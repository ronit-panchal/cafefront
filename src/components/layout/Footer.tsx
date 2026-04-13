import { MapPin, Phone, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contactDetails, navItems, socialLinks } from '../../data/site';

export function Footer() {
  return (
    <footer className="border-t border-white/5 pb-10 pt-16">
      <div className="container-shell">
        <div className="glass-panel overflow-hidden px-6 py-10 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.7fr_0.8fr]">
            <div>
              <p className="eyebrow">Grapi Cafe</p>
              <h3 className="mt-5 font-display text-4xl text-ink">
                Boutique Delhi dining, elegant coffee rituals, and unforgettable hosting.
              </h3>
              <p className="body-copy mt-4 max-w-xl">
                A premium New Delhi cafe experience built with a frontend-first architecture, ready for future reservations, CRM, and live menu integration.
              </p>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-accentSoft">Navigate</p>
              <div className="mt-5 grid gap-3">
                {navItems.map((item) => (
                  <Link key={item.path} to={item.path} className="text-sm text-muted transition hover:text-accentSoft">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-accentSoft">Contact</p>
              <div className="mt-5 space-y-4 text-sm text-muted">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-accent" />
                  <span>{contactDetails.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-accent" />
                  <span>{contactDetails.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Send className="h-4 w-4 text-accent" />
                  <span>{contactDetails.email}</span>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  {socialLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 px-3 py-2 text-[11px] uppercase tracking-[0.2em] transition hover:border-accent/50 hover:text-accentSoft sm:px-4 sm:text-xs sm:tracking-[0.25em]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
