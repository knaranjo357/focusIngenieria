import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { useSite } from '../../lib/site-context';

interface VideoHeroProps {
  videoSrc: string;
  posterSrc: string;
  title: string;
  subtitle?: string;
  className?: string;
  children?: ReactNode;
}

export const VideoHero = ({
  posterSrc,
  title,
  subtitle,
  className,
  children,
}: VideoHeroProps) => {
  const { locale } = useSite();
  return (
  <section className={cn('page-hero', className)}>
    <div className="absolute inset-0">
      <img src={posterSrc} alt="" className="page-hero-image" />
      <div className="page-hero-wash" />
      <div className="page-hero-grid" />
    </div>

    <div className="page-hero-content">
      <div className="page-hero-index" aria-hidden="true">
        <span>FOCUS / FIELD NOTE</span><span>REV. 2026</span>
      </div>
      <div className="page-hero-kicker">
        <span />
        <span>{locale === 'es' ? 'Focus Ingeniería · Integración tecnológica' : 'Focus Ingeniería · Technology integration'}</span>
      </div>
      <h1>
        {title}
      </h1>
      {subtitle && <p className="page-hero-subtitle">{subtitle}</p>}
      {children && <div className="page-hero-actions">{children}</div>}
    </div>
  </section>
  );
};
