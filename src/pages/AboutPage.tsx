import { motion } from 'framer-motion';
import { PageHero } from '../components/common/PageHero';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { galleryImages, pageHeroImages, storyHighlights, teamMembers, timeline } from '../data/site';

export function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Grapi"
        title="A Delhi luxury cafe brand built around ritual, design, and refined hospitality"
        description="The About page balances storytelling, team credibility, and visual richness to make Grapi Cafe feel rooted in New Delhi, bespoke, and ready for real business use."
        image={pageHeroImages.about}
      />

      <section className="section-space">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr]">
            <div>
              <SectionHeading
                eyebrow="Our Story"
                title="A boutique Delhi destination imagined for guests who love atmosphere as much as flavor"
                description="Grapi Cafe is presented as a modern New Delhi hospitality concept with enough structure and polish to feel credible, premium, and client-ready."
              />
              <div className="mt-8 space-y-4">
                {storyHighlights.map((item, index) => (
                  <Reveal key={item} delay={index * 0.08}>
                    <div className="glass-panel p-5">
                      <p className="body-copy">{item}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal className="glass-panel overflow-hidden">
              <img
                src={galleryImages[5].image}
                alt="Grapi Cafe story"
                className="h-full min-h-[460px] w-full object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="glass-panel p-6 sm:p-8">
              <p className="eyebrow">Mission</p>
              <h3 className="mt-6 font-display text-4xl text-ink">Make everyday dining feel like an occasion.</h3>
              <p className="body-copy mt-4">
                Our mission is to pair warm, intuitive Delhi hospitality with luxurious presentation and memorable flavours that invite guests to slow down and stay longer.
              </p>
            </Reveal>
            <Reveal className="glass-panel p-6 sm:p-8" delay={0.1}>
              <p className="eyebrow">Vision</p>
              <h3 className="mt-6 font-display text-4xl text-ink">Become Delhi's most loved boutique cafe destination.</h3>
              <p className="body-copy mt-4">
                We aim to be recognized for elevated coffee culture, intimate event hosting, and a visual identity that feels both timeless and distinctly New Delhi.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Chef & Team"
            title="A polished team showcase that adds personality and Delhi credibility"
            description="Each team member card can later map cleanly to CMS or staff profile data without altering the visual system."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {teamMembers.map((member, index) => (
              <Reveal key={member.name} delay={index * 0.08}>
                <motion.article whileHover={{ y: -8 }} className="glass-panel overflow-hidden">
                  <img src={member.image} alt={member.name} className="h-80 w-full object-cover" />
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-[0.3em] text-accentSoft">{member.role}</p>
                    <h3 className="mt-3 font-display text-3xl text-ink">{member.name}</h3>
                    <p className="body-copy mt-4">{member.bio}</p>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <SectionHeading
            eyebrow="History"
            title="A simple, elegant timeline for Grapi's Delhi evolution"
            description="The timeline reinforces heritage and can easily be extended with milestones, press, or awards."
          />
          <div className="mt-14 space-y-5">
            {timeline.map((item, index) => (
              <Reveal key={item.year} delay={index * 0.06}>
                <div className="glass-panel grid gap-4 p-6 md:grid-cols-[140px_1fr] md:items-start">
                  <div className="font-display text-4xl text-accentSoft">{item.year}</div>
                  <div>
                    <h3 className="text-2xl font-semibold text-ink">{item.title}</h3>
                    <p className="body-copy mt-3">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Interior Gallery"
            title="A premium visual gallery tailored for future Delhi brand photography"
            description="All images are placeholders and live in centralized data, making them easy to swap with real brand photography."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {galleryImages.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="group relative overflow-hidden rounded-[28px] border border-line">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-display text-3xl text-ink">{item.title}</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
