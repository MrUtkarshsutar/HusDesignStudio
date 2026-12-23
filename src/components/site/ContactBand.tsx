import { Link } from 'react-router-dom';
import studioData from '../../data/studio.json';
import type { StudioConfig } from '../../types/portfolio';

const studio = studioData as StudioConfig;

export function ContactBand() {
  return (
    <section id="contact" className="border-t border-line bg-void px-6 py-24 md:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="ui-label text-gold">Contact</p>
          <h2 className="mt-4 font-display text-4xl text-ivory md:text-6xl">Talk to the studio</h2>
          <p className="mt-4 text-sand">
            {studio.address.line1}, {studio.address.line2}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${studio.whatsapp}`}
            className="ui-label border border-gold px-5 py-3 text-gold hover:bg-gold hover:text-void"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <a href={`tel:${studio.phone}`} className="ui-label border border-line px-5 py-3 text-ivory hover:border-sand">
            Call {studio.phone}
          </a>
          <Link to="/contact" className="ui-label border border-line px-5 py-3 text-sand hover:text-ivory">
            Contact page
          </Link>
        </div>
      </div>
    </section>
  );
}
