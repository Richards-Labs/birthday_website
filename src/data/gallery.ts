export type GalleryCategory =
  | 'All'
  | 'The Man of the Day'
  | 'Book Club Moments'
  | 'Friends and Family'
  | 'Beautiful Memories'
  | 'Behind the Scenes';

export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspectClass: string;
  objectPosition?: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'The Man of the Day',
  'Book Club Moments',
  'Friends and Family',
  'Beautiful Memories',
  'Behind the Scenes',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    src: '/src/assets/images/real/goodluck_09_cover_seated.jpg',
    alt: 'Mr. Goodluck Azemobor seated in a cognac armchair wearing a tailored black suit',
    caption: 'The Man of the Day — poised, warm, and celebrating another remarkable year.',
    category: 'The Man of the Day',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
  {
    id: 2,
    src: '/src/assets/images/real/goodluck_03_podium_black.jpg',
    alt: 'Mr. Goodluck Azemobor speaking into a microphone at a wooden podium in a black suit',
    caption: 'More than a seat at the table — commanding the room with clarity and conviction.',
    category: 'Book Club Moments',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
  {
    id: 3,
    src: '/src/assets/images/real/goodluck_06_podium_blue_1.jpg',
    alt: 'Mr. Goodluck Azemobor in a royal blue double-breasted suit speaking at the podium',
    caption: 'Sharing reflections and stories that keep every audience leaning in.',
    category: 'Book Club Moments',
    aspectClass: 'aspect-square',
    objectPosition: 'object-top',
  },
  {
    id: 4,
    src: '/src/assets/images/real/goodluck_01_conference.jpg',
    alt: 'Mr. Goodluck Azemobor in a cream double-breasted suit standing with colleagues at MindCode Conference',
    caption: 'MindCode Conference — standing shoulder-to-shoulder with inspiring thinkers.',
    category: 'Friends and Family',
    aspectClass: 'aspect-square',
    objectPosition: 'object-top',
  },
  {
    id: 5,
    src: '/src/assets/images/real/goodluck_05_sunday_native.jpg',
    alt: 'Mr. Goodluck Azemobor smiling outdoors in blush native attire and red coral beads',
    caption: 'Sunday radiance — effortless grace, warmth, and cultural pride.',
    category: 'The Man of the Day',
    aspectClass: 'aspect-square',
    objectPosition: 'object-top',
  },
  {
    id: 6,
    src: '/src/assets/images/real/goodluck_02_welcome_party.jpg',
    alt: 'Mr. Goodluck Azemobor in a navy suit standing with a friend at the Welcome Party backdrop',
    caption: 'Evening fellowship — celebrating good company and unforgettable nights.',
    category: 'Friends and Family',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
  {
    id: 7,
    src: '/src/assets/images/real/goodluck_04_symposium_vip.jpg',
    alt: 'Mr. Goodluck Azemobor smiling in a black suit wearing a VIP pass at Symposium 2026',
    caption: 'VIP presence — stepping up with excellence at every gathering.',
    category: 'Behind the Scenes',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
  {
    id: 8,
    src: '/src/assets/images/real/goodluck_07_podium_blue_2.jpg',
    alt: 'Mr. Goodluck Azemobor smiling brightly at the podium in a royal blue suit',
    caption: 'That unmistakable smile between talks — bringing joy into every room.',
    category: 'Beautiful Memories',
    aspectClass: 'aspect-square',
    objectPosition: 'object-top',
  },
  {
    id: 9,
    src: '/src/assets/images/real/goodluck_08_campus_duo.jpg',
    alt: 'Mr. Goodluck Azemobor in a navy suit and red tie smiling outdoors beside a close friend',
    caption: 'True camaraderie — brotherhood, loyalty, and shared milestones.',
    category: 'Friends and Family',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
  {
    id: 10,
    src: '/src/assets/images/real/goodluck_10_stage_sweater.jpg',
    alt: 'Mr. Goodluck Azemobor presenting on stage in a navy and tan sweater beside a display screen',
    caption: 'Driving value beyond the pages — teaching, mentoring, and leading by example.',
    category: 'Behind the Scenes',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
];
