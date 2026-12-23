import { Link } from 'react-router-dom';
import studioData from '../../data/studio.json';
import type { StudioConfig } from '../../types/portfolio';

const studio = studioData as StudioConfig;

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-void px-6 py-12 text-sand md:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl text-ivory">{studio.name}</p>
          <p className="mt-2 text-sm">{studio.founderName}</p>
          <p className="mt-1 text-sm">
            {studio.address.line1}, {studio.address.line2}
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <a href={`tel:${studio.phone}`} className="hover:text-ivory">
            {studio.phone}
          </a>
          <a href={`tel:${studio.phoneAlt}`} className="hover:text-ivory">
            {studio.phoneAlt}
          </a>
          <a href={studio.instagram} className="hover:text-ivory" target="_blank" rel="noreferrer">
            @{studio.instagramHandle}
          </a>
          <Link to="/contact" className="ui-label mt-2 text-gold">
            Start a project
          </Link>
        </div>
      </div>
    </footer>
  );
}
