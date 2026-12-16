import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './treeDesignBlocks.css';

function RichText({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => (
    part.startsWith('**')
      ? <strong key={index} className="font-semibold text-white/95">{part.slice(2, -2)}</strong>
      : part
  ));
}

function ArtworkCard({ item, primary = false }) {
  const hasCaption = Boolean(item.title || item.meta || item.role);
  return (
    <figure className={`porcelain-card ${primary ? 'porcelain-card-primary' : 'porcelain-card-secondary'}`}>
      <a
        href={item.fullSrc ?? item.src}
        target="_blank"
        rel="noopener noreferrer"
        className="porcelain-card-frame"
        aria-label={item.title ? `Open full-size artwork: ${item.title}` : `Open full-size artwork: ${item.alt}`}
      >
        <img
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
        />
      </a>
      {hasCaption && (
        <figcaption className="porcelain-card-caption">
          {item.title && <span className="porcelain-card-title">{item.title}</span>}
          {item.meta && <span className="porcelain-card-meta">{item.meta}</span>}
          {item.role && <span className="porcelain-card-role">{item.role}</span>}
        </figcaption>
      )}
    </figure>
  );
}

export function PorcelainArtworkStrip({ block }) {
  const trackRef = useRef(null);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(260, Math.round(el.clientWidth * 0.7));
    el.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  return (
    <div className="porcelain-showcase">
      <div className="porcelain-primary-section">
        <p className="porcelain-section-label">{block.primaryLabel ?? 'Primary Reference Works'}</p>
        <div className="porcelain-primary-grid">
          {block.primary.map((item) => (
            <ArtworkCard key={item.src} item={item} primary />
          ))}
        </div>
      </div>

      <div className="porcelain-secondary-section">
        <div className="porcelain-strip-bar">
          <p className="porcelain-section-label porcelain-section-label-muted">
            {block.secondaryLabel ?? 'Other Works by My Grandfather'}
          </p>
          <div className="porcelain-strip-controls">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              className="porcelain-strip-btn"
              aria-label="Scroll artworks left"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              className="porcelain-strip-btn"
              aria-label="Scroll artworks right"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="porcelain-strip-track"
          tabIndex={0}
          role="region"
          aria-label={block.label ?? 'Horizontal gallery of other porcelain works by Peng Rongxin'}
        >
          {block.secondary.map((item) => (
            <ArtworkCard key={item.src} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function NarrativeArcGrid({ block }) {
  return (
    <ol className="narrative-arc-grid">
      {block.items.map((item, index) => (
        <li key={item.id ?? index} className="narrative-arc-card">
          <a
            href={item.media.fullSrc ?? item.media.src}
            target="_blank"
            rel="noopener noreferrer"
            className="narrative-arc-thumb"
            aria-label={`Open full-size screenshot: ${item.title}`}
          >
            <img
              src={item.media.src}
              alt={item.media.alt}
              width={item.media.width}
              height={item.media.height}
              loading="lazy"
              decoding="async"
            />
          </a>
          <div className="narrative-arc-body">
            <div className="narrative-arc-header">
              <span className="narrative-arc-step">{String(index + 1).padStart(2, '0')}</span>
              {item.stage && <span className="narrative-arc-stage">{item.stage}</span>}
            </div>
            <h5 className="narrative-arc-title">{item.title}</h5>
            <p className="narrative-arc-text"><RichText text={item.text} /></p>
          </div>
        </li>
      ))}
    </ol>
  );
}
