import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { getCdnImageSrcSet, getCdnImageUrl } from '@salla.sa/twilight-theme-engine/utils/cdn-image';
import { blockLinkUrl } from '../../lib/blockLink';

/**
 * Perfume showcase (واجهة العطور): the Ambrosa theme's own home block, declared in
 * twilight.json as `home.oud-hero` and registered in app/router.tsx.
 * Styling: app/styles/06-theme/_oud.scss.
 */

/** One item of the block's `highlights` collection (twilight.json `highlights.*`). */
export interface HeroHighlight {
  title?: string;
  text?: string;
  url?: string;
  url__type?: string;
}

export interface OudHeroData {
  image?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  button_text?: string;
  /** twilight.json `url`: where the button goes. */
  url?: string;
  url__type?: string;
  badge?: string;
  highlights?: HeroHighlight[];
  position?: number;
  [key: string]: unknown;
}

export interface OudHeroProps {
  data: OudHeroData;
}

/** CDN widths for the block's photo, so the browser never downloads the original upload. */
const WIDTHS = [480, 640, 828, 1080, 1280] as const;

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

export const OudHero = memo(function OudHero({ data }: OudHeroProps) {
  const title = text(data.title);
  const image = text(data.image);
  if (!title && !image) return null;

  const href = blockLinkUrl(data);
  const buttonText = text(data.button_text);
  const notes = (data.highlights ?? []).filter((note) => text(note.title) || text(note.text)).slice(0, 3);
  const eager = !data.position;

  return (
    <div className="oud-hero">
      <div className="container oud-hero__inner">
        <div className="oud-hero__text">
          {text(data.eyebrow) && <p className="oud-hero__eyebrow">{text(data.eyebrow)}</p>}
          {title && <h2 className="oud-hero__title">{title}</h2>}
          {text(data.description) && <p className="oud-hero__desc">{text(data.description)}</p>}
          {notes.length > 0 && (
            <dl className="oud-hero__notes">
              {notes.map((note, index) => (
                <div key={index} className="oud-hero__note">
                  <dt>{text(note.title)}</dt>
                  <dd>{text(note.text)}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="oud-hero__actions">
            {href && buttonText && (
              <Link to={href} className="theme-btn">
                {buttonText}
              </Link>
            )}
            {text(data.badge) && <span className="oud-hero__badge">{text(data.badge)}</span>}
          </div>
        </div>
        {image && (
          <div className="oud-hero__media">
            <img
              src={getCdnImageUrl(image, { width: 828 }) ?? image}
              srcSet={getCdnImageSrcSet(image, WIDTHS)}
              sizes="(min-width: 1024px) 40vw, 90vw"
              width="600"
              height="760"
              alt={title}
              loading={eager ? 'eager' : 'lazy'}
              decoding={eager ? 'sync' : 'async'}
            />
          </div>
        )}
      </div>
    </div>
  );
});
