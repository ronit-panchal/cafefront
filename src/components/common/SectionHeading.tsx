import { Reveal } from './Reveal';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: 'left' | 'center';
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <Reveal className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-5 font-display text-[2.2rem] leading-tight text-ink sm:mt-6 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="body-copy mt-5">{description}</p>
    </Reveal>
  );
}
