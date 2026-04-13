import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  actions?: ReactNode;
};

export function PageHero({ eyebrow, title, description, image, actions }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-28">
      <div className="container-shell">
        <div className="glass-panel relative overflow-hidden">
          <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-hero-overlay" />
          <div className="relative grid gap-10 px-6 py-20 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-16 lg:py-24">
            <Reveal className="max-w-3xl">
              <span className="eyebrow">{eyebrow}</span>
              <h1 className="mt-6 font-display text-5xl leading-none text-ink sm:text-6xl lg:text-7xl">
                {title}
              </h1>
              <p className="body-copy mt-6 max-w-2xl text-base text-[#e9dcc8]">{description}</p>
              {actions ? <div className="mt-8 flex flex-wrap gap-4">{actions}</div> : null}
            </Reveal>
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="self-end justify-self-end rounded-[30px] border border-white/10 bg-white/10 p-6 backdrop-blur-md"
            >
              <p className="text-sm uppercase tracking-[0.35em] text-accentSoft">Signature Mood</p>
              <p className="mt-4 max-w-sm font-display text-3xl text-ink">
                Warm stone textures, velvet shadows, and detail-rich Delhi hospitality.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
