import studioData from '../data/studio.json';
import type { StudioConfig } from '../types/portfolio';
import { useDocumentTitle } from '../hooks/useMediaPreferences';
import { PageTransition } from '../components/ui/PageTransition';
import { SiteFooter } from '../components/site/SiteFooter';

const studio = studioData as StudioConfig;

export function About() {
  useDocumentTitle(`About — ${studio.name}`);

  return (
    <PageTransition transitionKey="about">
      <main className="min-h-screen bg-void px-6 pb-16 pt-28 text-ivory md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="ui-label text-gold">
              {studio.founderName} · {studio.founderRole}
            </p>
            <h1 className="mt-5 font-display text-4xl leading-tight md:text-6xl">{studio.aboutHeadline}</h1>
            <div className="mt-10 max-w-2xl space-y-6 text-base leading-relaxed text-sand md:text-lg">
              {studio.aboutBio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="border-t border-line pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="ui-label text-gold">Studio</p>
            <p className="mt-4 font-display text-3xl">{studio.name}</p>
            <p className="mt-3 text-sand">
              {studio.address.line1}, {studio.address.line2}
            </p>
            <ul className="mt-8 space-y-3">
              {studio.disciplines.map((item) => (
                <li key={item} className="border-b border-line pb-3 text-sand">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <SiteFooter />
    </PageTransition>
  );
}
