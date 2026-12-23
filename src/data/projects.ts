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
  {
    slug: 'garva-hotel',
    title: 'Garva Hotel',
    folder: 'garva hotel',
    category: 'Hospitality interior',
    summary:
      'A Garva hotel interior with reception, lounge seating, dining hall, and wash area.',
    cover: '/garva hotel/garva v1.png',
    images: [
      {
        src: '/garva hotel/garva v11.png',
        alt: 'Garva reception desk with marble front, timber stair, and display niches',
        caption: 'Reception',
        group: 'Reception',
        span: 'full',
      },
      {
        src: '/garva hotel/garva v10.png',
        alt: 'Garva reception from the side, showing the stair, niches, and marble counter',
        caption: 'Reception and stair',
        group: 'Reception',
        span: 'full',
      },
      {
        src: '/garva hotel/garva v9.png',
        alt: 'Garva lounge with teal sectional sofa, arched Garva wall, and glass entrance',
        caption: 'Lounge and entrance',
        group: 'Lounge',
        span: 'half',
      },
      {
        src: '/garva hotel/garva v8.png',
        alt: 'Garva lounge looking through the timber arch into the dining hall',
        caption: 'Lounge toward dining',
        group: 'Lounge',
        span: 'half',
      },
      {
        src: '/garva hotel/garva v1.png',
        alt: 'Wide Garva dining hall with teal banquettes, marble tables, and the Garva feature wall',
        caption: 'Dining hall',
        group: 'Dining',
        span: 'full',
      },
      {
        src: '/garva hotel/garva v2.png',
        alt: 'Garva dining tables along the window wall with teal chairs and indoor planting',
        caption: 'Window dining',
        group: 'Dining',
        span: 'half',
      },
      {
        src: '/garva hotel/garva v3.png',
        alt: 'Garva dining hall looking toward the reception desk and window seating',
        caption: 'Dining toward reception',
        group: 'Dining',
        span: 'half',
      },
      {
        src: '/garva hotel/garva v5.png',
        alt: 'Long view of the Garva dining room with teal banquette, marble tables, and patterned floor',
        caption: 'Dining length',
        group: 'Dining',
        span: 'half',
      },
      {
        src: '/garva hotel/garva v4.png',
        alt: 'Garva dining banquette beside cream tables, with the entrance doors beyond',
        caption: 'Banquette seating',
        group: 'Dining',
        span: 'half',
      },
      {
        src: '/garva hotel/garva v6.png',
        alt: 'Garva wash area with three vessel basins, arched mirrors, and green tile',
        caption: 'Wash basins',
        group: 'Wash area',
        span: 'half',
      },
      {
        src: '/garva hotel/garva v7.png',
        alt: 'Angled view of the Garva wash area with oval mirrors and stone counter',
        caption: 'Wash area',
        group: 'Wash area',
        span: 'half',
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
