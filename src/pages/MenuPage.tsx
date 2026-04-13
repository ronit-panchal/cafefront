import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { ActionButton } from '../components/common/ActionButton';
import { MenuSkeleton } from '../components/common/MenuSkeleton';
import { PageHero } from '../components/common/PageHero';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { menuCategories, menuItems, pageHeroImages, type MenuCategory } from '../data/site';

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Coffee');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 500);
    return () => window.clearTimeout(timer);
  }, [activeCategory]);

  const filteredItems = useMemo(
    () => menuItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  return (
    <main>
      <PageHero
        eyebrow="Curated Menu"
        title="Crafted plates and signature pours for a distinctly elevated Delhi cafe menu"
        description="The menu architecture is built for easy replacement with live inventory or CMS data later while keeping the luxury presentation and Delhi-specific personality intact."
        image={pageHeroImages.menu}
        actions={
          <>
            <ActionButton to="/booking">Reserve a Table</ActionButton>
            <ActionButton to="/events" variant="secondary">
              Private Dining
            </ActionButton>
          </>
        }
      />

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Menu Categories"
            title="Elegant category filters with a premium Delhi cafe mix"
            description="Each tab uses frontend state and loading skeletons to mimic a polished, production-ready menu experience."
          />

          <div className="mt-12 flex flex-wrap gap-3">
            {menuCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition ${
                  category === activeCategory
                    ? 'border-accent/50 bg-accent/15 text-accentSoft'
                    : 'border-white/10 bg-white/5 text-muted hover:border-accent/30 hover:text-ink'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-12">
            {isLoading ? (
              <MenuSkeleton />
            ) : (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredItems.map((item, index) => (
                  <Reveal key={item.name} delay={index * 0.06}>
                    <motion.article whileHover={{ y: -10 }} className="glass-panel group overflow-hidden">
                      <div className="relative overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute left-5 top-5 rounded-full border border-accent/40 bg-black/45 px-3 py-1 text-xs uppercase tracking-[0.24em] text-accentSoft">
                          {item.category}
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-display text-3xl text-ink">{item.name}</h3>
                          <span className="text-lg font-semibold text-accentSoft">{item.price}</span>
                        </div>
                        <p className="body-copy mt-4">{item.description}</p>
                      </div>
                    </motion.article>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
