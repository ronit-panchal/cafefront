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
    <section className="relative overflow-hidden pt-24 sm:pt-28">
      <div className="container-shell">
        <div className="glass-panel relative overflow-hidden">
          <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-hero-overlay" />
          <div className="relative grid gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-16 lg:py-24">
            <Reveal className="max-w-3xl">
              <span className="eyebrow">{eyebrow}</span>
              <h1 className="mt-5 font-display text-[2.8rem] leading-none text-ink sm:mt-6 sm:text-5xl lg:text-7xl">
                {title}
              </h1>
              <p className="body-copy mt-5 max-w-2xl text-sm text-[#e9dcc8] sm:mt-6 sm:text-base">
                {description}
              </p>
              {actions ? <div className="mt-8 flex flex-wrap gap-4">{actions}</div> : null}
            </Reveal>
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full self-end justify-self-stretch rounded-[24px] border border-white/10 bg-white/10 p-5 backdrop-blur-md sm:justify-self-end sm:rounded-[30px] sm:p-6 lg:max-w-sm"
            >
              <p className="text-sm uppercase tracking-[0.35em] text-accentSoft">Signature Mood</p>
              <p className="mt-3 max-w-sm font-display text-2xl text-ink sm:mt-4 sm:text-3xl">
                Warm stone textures, velvet shadows, and detail-rich Delhi hospitality.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
