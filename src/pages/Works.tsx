import { Link } from 'react-router-dom';
import studioData from '../data/studio.json';
import { PROJECTS } from '../data/projects';
import type { StudioConfig } from '../types/portfolio';
import { useDocumentTitle } from '../hooks/useMediaPreferences';
import { PageTransition } from '../components/ui/PageTransition';
import { SiteFooter } from '../components/site/SiteFooter';
import { publicUrl } from '../utils/publicUrl';

const studio = studioData as StudioConfig;

export function Works() {
  useDocumentTitle(`Works — ${studio.name}`);

  return (
    <PageTransition transitionKey="works">
      <main className="min-h-screen bg-void px-6 pb-16 pt-28 text-ivory md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <p className="ui-label text-gold">Archive</p>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">Works</h1>
          <p className="mt-4 max-w-2xl text-sand">
            Open a project to view the full image set.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {PROJECTS.map((project) => (
              <Link key={project.slug} to={`/project/${project.slug}`} className="group border border-line bg-night">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={publicUrl(project.cover)}
                    alt={
                      project.images.find((image) => image.src === project.cover)?.alt ??
                      project.title
                    }
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-5 py-5">
                  <p className="ui-label text-gold">{project.category}</p>
                  <h2 className="mt-2 font-display text-3xl">{project.title}</h2>
                  <p className="mt-2 text-sm text-sand">{project.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </PageTransition>
  );
}
