import { useState, type FormEvent } from 'react';
import studioData from '../data/studio.json';
import type { StudioConfig } from '../types/portfolio';
import { useDocumentTitle } from '../hooks/useMediaPreferences';
import { PageTransition } from '../components/ui/PageTransition';
import { SiteFooter } from '../components/site/SiteFooter';

const studio = studioData as StudioConfig;

export function Contact() {
  useDocumentTitle(`Contact — ${studio.name}`);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const text = `Hello ${studio.name}, I am ${name.trim() || 'a client'}. ${message.trim()}`;
    window.open(`https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <PageTransition transitionKey="contact">
      <main className="min-h-screen bg-void px-6 pb-16 pt-28 text-ivory md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="ui-label text-gold">Contact</p>
            <h1 className="mt-4 font-display text-5xl md:text-6xl">Start a conversation</h1>
            <div className="mt-8 space-y-3 text-sand">
              <p>{studio.founderName}</p>
              <p>
                {studio.address.line1}, {studio.address.line2}
              </p>
              <p>
                <a href={`tel:${studio.phone}`} className="hover:text-ivory">
                  {studio.phone}
                </a>
              </p>
              <p>
                <a href={`tel:${studio.phoneAlt}`} className="hover:text-ivory">
                  {studio.phoneAlt}
                </a>
              </p>
              <p>
                <a href={`https://wa.me/${studio.whatsapp}`} className="text-gold hover:text-ivory" target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </p>
              <p>
                <a href={studio.instagram} className="hover:text-ivory" target="_blank" rel="noreferrer">
                  @{studio.instagramHandle}
                </a>
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7">
            <label className="block">
              <span className="ui-label text-sand">Name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full border border-line bg-night px-4 py-3 text-ivory outline-none focus:border-gold"
              />
            </label>
            <label className="block">
              <span className="ui-label text-sand">Message</span>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={6}
                className="mt-2 w-full border border-line bg-night px-4 py-3 text-ivory outline-none focus:border-gold"
              />
            </label>
            <button type="submit" className="ui-label border border-gold px-5 py-3 text-gold hover:bg-gold hover:text-void">
              Send on WhatsApp
            </button>
          </form>
        </div>
      </main>
      <SiteFooter />
    </PageTransition>
  );
}
