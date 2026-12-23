import { Link, Navigate, useParams } from 'react-router-dom';
import studioData from '../data/studio.json';
import { getProject, type ProjectImage } from '../data/projects';
import type { StudioConfig } from '../types/portfolio';
import { useDocumentTitle } from '../hooks/useMediaPreferences';
import { PageTransition } from '../components/ui/PageTransition';
import { SiteFooter } from '../components/site/SiteFooter';
import { publicUrl } from '../utils/publicUrl';

const studio = studioData as StudioConfig;

function groupedImages(images: ProjectImage[]) {
  const groups: Array<{ name: string; images: ProjectImage[] }> = [];
  for (const image of images) {
    const name = image.group ?? '';
    const last = groups[groups.length - 1];
    if (last && last.name === name) last.images.push(image);
    else groups.push({ name, images: [image] });
  }
  return groups;
}

export function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;

  useDocumentTitle(project ? `${project.title} — ${studio.name}` : studio.name);

  if (!project) return <Navigate to="/works" replace />;

  const groups = groupedImages(project.images);

  return (
    <PageTransition transitionKey={project.slug}>
      <main className="min-h-screen bg-void px-6 pb-16 pt-28 text-ivory md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <Link to="/#projects" className="ui-label text-sand hover:text-ivory">
            Back to projects
          </Link>
          <p className="ui-label mt-8 text-gold">{project.category}</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-sand">{project.summary}</p>

          <div className="mt-12 flex flex-col gap-14">
            {groups.map((group) => (
              <section key={group.name || group.images[0]?.src}>
                {group.name && <h2 className="ui-label mb-5 text-gold">{group.name}</h2>}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {group.images.map((image) => (
                    <figure
                      key={image.src}
                      className={`border border-line bg-night ${
                        image.span === 'full' ? 'md:col-span-2' : ''
                      }`}
                    >
                      <img
                        src={publicUrl(image.src)}
                        alt={image.alt}
                        className={`w-full object-cover ${
                          image.span === 'full' ? 'max-h-[78vh] object-contain md:object-cover' : 'h-full object-cover'
                        }`}
                      />
                      {image.caption && (
                        <figcaption className="px-4 py-3 text-sm text-sand">{image.caption}</figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </PageTransition>
  );
}
