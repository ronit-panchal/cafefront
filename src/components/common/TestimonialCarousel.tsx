import { AnimatePresence, motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useEffect, useState } from 'react';
import { testimonials } from '../../data/site';
import { ActionButton } from './ActionButton';

export function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const active = testimonials[activeIndex];

  return (
    <div className="glass-panel overflow-hidden p-6 sm:p-8 lg:p-10">
      <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
        <div className="relative min-h-[220px] sm:min-h-[260px]">
          <Quote className="mb-4 h-10 w-10 text-accent/70 sm:mb-5 sm:h-12 sm:w-12" />
          <AnimatePresence mode="wait">
            <motion.div
              key={active.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
            >
              <p className="font-display text-[2rem] leading-tight text-ink sm:text-3xl lg:text-4xl">
                "{active.quote}"
              </p>
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-accentSoft">{active.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted sm:text-sm sm:tracking-[0.25em]">
                  {active.role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex gap-3">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Show testimonial ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition ${
                  activeIndex === index ? 'w-10 bg-accent' : 'w-2.5 bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[24px] border border-white/10 sm:rounded-[28px]">
          <img src={active.image} alt={active.name} className="h-[300px] w-full object-cover sm:h-[360px]" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 sm:p-6">
            <ActionButton to="/contact" variant="secondary" className="w-full sm:w-auto">
              Reserve Your Experience
            </ActionButton>
          </div>
        </div>
      </div>
    </div>
  );
}
