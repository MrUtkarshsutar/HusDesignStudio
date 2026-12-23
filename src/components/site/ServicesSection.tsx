import studioData from '../../data/studio.json';
import type { StudioConfig } from '../../types/portfolio';

const studio = studioData as StudioConfig;

export function ServicesSection() {
  return (
    <section id="services" className="border-t border-line bg-night px-6 py-24 md:px-10">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="ui-label text-gold">Practice</p>
          <h2 className="mt-4 font-display text-4xl text-ivory md:text-5xl">What the studio does</h2>
          <p className="mt-5 text-base leading-relaxed text-sand">
            Interior, exterior, space planning, and renovation, from first layout to 3D visualisation.
          </p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {studio.disciplines.map((item, index) => (
            <li key={item} className="border border-line px-5 py-5">
              <span className="ui-label text-gold">{String(index + 1).padStart(2, '0')}</span>
              <p className="mt-3 text-lg text-ivory">{item}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
