export interface WalkFrame {
  src: string;
  room: string;
  title: string;
  alt: string;
}

export const FLAT_CHAPTERS = [
  'Living',
  'Dining',
  'Kitchen',
  'Master Bedroom',
  'Kids Room',
] as const;

export const FLAT_FRAMES: WalkFrame[] = [
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.19 PM (3).jpeg',
    room: 'Living',
    title: 'Living and dining',
    alt: 'Wide view of the living room with TV wall, mandir niche, and dining beyond the arch',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.18 PM.jpeg',
    room: 'Living',
    title: 'TV wall and mandir',
    alt: 'Close view of the marble TV wall, oak console, and arched mandir niche',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.17 PM (1).jpeg',
    room: 'Living',
    title: 'Living toward dining',
    alt: 'Living room looking through the timber arch to the dining table',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.20 PM.jpeg',
    room: 'Living',
    title: 'Sofa wall',
    alt: 'Living room sofa wall with horse artwork, oak panels, and dining to the left',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.19 PM (2).jpeg',
    room: 'Dining',
    title: 'Dining room',
    alt: 'Dining table with four chairs, sage walls, and kitchen visible through the arch',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.20 PM (2).jpeg',
    room: 'Kitchen',
    title: 'Kitchen entry',
    alt: 'Kitchen looking back to the living room, with sage cabinets and oak fridge housing',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.20 PM (1).jpeg',
    room: 'Kitchen',
    title: 'Fridge wall',
    alt: 'Kitchen fridge, coffee counter, and sage cabinetry',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.16 PM.jpeg',
    room: 'Kitchen',
    title: 'Cooktop wall',
    alt: 'Kitchen cooktop wall with chimney, grey uppers, and sage lowers',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.16 PM (1).jpeg',
    room: 'Kitchen',
    title: 'Sink wall',
    alt: 'Kitchen sink wall with black counter, timber niche, and window',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.18 PM (2).jpeg',
    room: 'Master Bedroom',
    title: 'Master bedroom',
    alt: 'Master bedroom with blush wardrobe, arched mirror, and study desk',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.19 PM.jpeg',
    room: 'Master Bedroom',
    title: 'Bed and wardrobe',
    alt: 'Master bedroom from the door, showing wardrobe, bed, and desk',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.18 PM (1).jpeg',
    room: 'Master Bedroom',
    title: 'Wardrobe close view',
    alt: 'Close view of the master bedroom wardrobe, arched mirror, and bed',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.22 PM.jpeg',
    room: 'Kids Room',
    title: 'Kids beds',
    alt: 'Kids bedroom with two beds, shared study, and space-themed wall',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.17 PM.jpeg',
    room: 'Kids Room',
    title: 'Study and wardrobe',
    alt: 'Kids bedroom study desk, wardrobe, and window seat wall',
  },
  {
    src: '/flat/WhatsApp Image 2026-12-22 at 7.26.19 PM (1).jpeg',
    room: 'Kids Room',
    title: 'Wardrobe wall',
    alt: 'Kids bedroom wardrobe with blue arch panels and window blinds',
  },
];

export function chapterIndexForFrame(frameIndex: number): number {
  const room = FLAT_FRAMES[frameIndex]?.room ?? FLAT_CHAPTERS[0];
  return Math.max(0, FLAT_CHAPTERS.indexOf(room as (typeof FLAT_CHAPTERS)[number]));
}

export function firstFrameForChapter(chapterIndex: number): number {
  const room = FLAT_CHAPTERS[chapterIndex];
  const index = FLAT_FRAMES.findIndex((frame) => frame.room === room);
  return index < 0 ? 0 : index;
}
