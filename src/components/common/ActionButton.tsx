import { motion } from 'framer-motion';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';

type BaseProps = {
  variant?: 'primary' | 'secondary';
  className?: string;
};

type ButtonProps = PropsWithChildren<
  BaseProps &
    ButtonHTMLAttributes<HTMLButtonElement> & {
      href?: never;
      to?: never;
    }
>;

type LinkProps = PropsWithChildren<
  BaseProps & {
    href?: string;
    to?: string;
    target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'];
    rel?: AnchorHTMLAttributes<HTMLAnchorElement>['rel'];
  }
>;

const sharedClassName = (variant: 'primary' | 'secondary', className?: string) =>
  [
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-[0.16em] uppercase transition',
    variant === 'primary'
      ? 'bg-gradient-to-r from-accent to-[#9e7841] text-[#1a140d] shadow-glow hover:brightness-110'
      : 'border border-accent/40 bg-white/5 text-ink hover:border-accent/70 hover:bg-white/10',
    className ?? '',
  ].join(' ');

export function ActionButton({
  children,
  variant = 'primary',
  className,
  href,
  to,
  ...props
}: ButtonProps | LinkProps) {
  if (to) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
        <Link className={sharedClassName(variant, className)} to={to}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
        <a className={sharedClassName(variant, className)} href={href} {...(props as LinkProps)}>
          {children}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="inline-flex">
      <button className={sharedClassName(variant, className)} {...(props as ButtonProps)}>
        {children}
      </button>
    </motion.div>
  );
}
