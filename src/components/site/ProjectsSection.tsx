import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects';
import { publicUrl } from '../../utils/publicUrl';

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-void px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="max-w-3xl font-display text-4xl text-ivory md:text-6xl">
          Projects
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-sand">
          After the flat walkthrough, open each project to see the full set of images.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              to={`/project/${project.slug}`}
              className="group block overflow-hidden border border-line bg-night"
            >
              <div className="aspect-[16/10] overflow-hidden bg-panel">
                <img
                  src={publicUrl(project.cover)}
                  alt={
                    project.images.find((image) => image.src === project.cover)?.alt ??
                    project.title
                  }
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-end justify-between gap-4 px-5 py-5">
                <div>
                  <p className="ui-label text-gold">{project.category}</p>
                  <h3 className="mt-2 font-display text-3xl text-ivory">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sand">{project.summary}</p>
                </div>
                <span className="ui-label shrink-0 text-sand group-hover:text-ivory">Open</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
