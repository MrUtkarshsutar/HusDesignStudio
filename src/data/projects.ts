import { FLAT_FRAMES } from './flatWalkthrough';

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  group?: string;
  span?: 'full' | 'half';
}

export interface Project {
  slug: string;
  title: string;
  folder: string;
  category: string;
  summary: string;
  cover: string;
  images: ProjectImage[];
}

const FLAT_GALLERY: Array<{ title: string; span: 'full' | 'half' }> = [
  { title: 'Living and dining', span: 'full' },
  { title: 'Sofa wall', span: 'half' },
  { title: 'Living toward dining', span: 'half' },
  { title: 'TV wall and mandir', span: 'full' },
  { title: 'Dining room', span: 'full' },
  { title: 'Kitchen entry', span: 'full' },
  { title: 'Fridge wall', span: 'half' },
  { title: 'Cooktop wall', span: 'half' },
  { title: 'Sink wall', span: 'full' },
  { title: 'Master bedroom', span: 'full' },
  { title: 'Bed and wardrobe', span: 'half' },
  { title: 'Wardrobe close view', span: 'half' },
  { title: 'Kids beds', span: 'full' },
  { title: 'Study and wardrobe', span: 'half' },
  { title: 'Wardrobe wall', span: 'half' },
];

export const PROJECTS: Project[] = [
  {
    slug: 'flat',
    title: 'Flat',
    folder: 'flat',
    category: 'Residential interior',
    summary:
      'A full apartment visualisation covering living, dining, kitchen, master bedroom, and kids room.',
    cover: FLAT_FRAMES[0].src,
    images: FLAT_GALLERY.map((item) => {
      const frame = FLAT_FRAMES.find((entry) => entry.title === item.title);
      if (!frame) {
        throw new Error(`Missing flat frame: ${item.title}`);
      }
      return {
        src: frame.src,
        alt: frame.alt,
        caption: `${frame.room} · ${frame.title}`,
        group: frame.room,
        span: item.span,
      };
    }),
  },
  {
    slug: 'banquet-hall',
    title: 'Banquet Hall',
    folder: 'bounquet hall',
    category: 'Hospitality interior',
    summary:
      'A banquet hall visualisation with stage, seating layouts, coffered ceiling, and arched wall detailing.',
    cover: '/bounquet hall/WhatsApp Image 2026-12-22 at 8.44.26 PM.jpeg',
    images: [
      {
        src: '/bounquet hall/WhatsApp Image 2026-12-22 at 8.44.26 PM.jpeg',
        alt: 'Wide banquet hall view with coffered ceiling and arched windows',
        caption: 'Hall overview',
        group: 'Hall',
        span: 'full',
      },
      {
        src: '/bounquet hall/WhatsApp Image 2026-12-22 at 8.44.30 PM.jpeg',
        alt: 'Banquet hall aisle looking toward the decorated stage',
        caption: 'Aisle to stage',
        group: 'Hall',
        span: 'full',
      },
      {
        src: '/bounquet hall/WhatsApp Image 2026-12-22 at 8.44.25 PM (1).jpeg',
        alt: 'Banquet hall side wall with balcony, blue door, and stage edge',
        caption: 'Side wall and balcony',
        group: 'Hall',
        span: 'full',
      },
      {
        src: '/bounquet hall/WhatsApp Image 2026-12-22 at 8.44.25 PM.jpeg',
        alt: 'Banquet hall stage with floral backdrop and lounge seating',
        caption: 'Stage and lounge',
        group: 'Stage',
        span: 'full',
      },
      {
        src: '/bounquet hall/WhatsApp Image 2026-12-22 at 8.44.25 PM (2).jpeg',
        alt: 'Banquet hall ceremony seating facing the stage',
        caption: 'Ceremony seating',
        group: 'Seating',
        span: 'half',
      },
      {
        src: '/bounquet hall/WhatsApp Image 2026-12-22 at 8.44.36 PM.jpeg',
        alt: 'Banquet hall seating facing a marble feature wall',
        caption: 'Feature wall seating',
        group: 'Seating',
        span: 'half',
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
