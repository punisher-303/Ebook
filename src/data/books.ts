/**
 * Sample catalogue. Titles, covers, dates, descriptions and PDFs are all
 * placeholders for design review and are all replaceable in one place.
 */

export type BookStatus = 'published' | 'new' | 'upcoming';

export type Book = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  collection: string;
  year: string;
  shortDescription: string;
  description: string[];
  coverImage: string;
  coverTone: 'olive' | 'ink' | 'amber' | 'oxblood';
  pdf: string;
  pageCount: number;
  language: string;
  format: string;
  featured: boolean;
  status: BookStatus;
  epigraph: string;
  details: { label: string; value: string }[];
};

export const books: Book[] = [
  {
    id: 'the-quiet-hours',
    slug: 'the-quiet-hours',
    title: 'The Quiet Hours',
    subtitle: 'Essays on attention, rooms and the weather',
    category: 'Essays',
    collection: 'Essays & Reflections',
    year: '2025',
    shortDescription: 'Essays about rooms, weather and the habit of paying attention.',
    description: [
      'The essays in The Quiet Hours were written over several years, most of them in the early morning. They are about rooms and weather more than arguments: a radiator, a notebook, a house that keeps its own calendar.',
      'The book is in four parts. It moves from a house that runs on light, through the silence after a finished chapter, to a borrowed desk and a father checking the locks at nine.',
    ],
    coverImage: '/images/cover-quiet-hours.jpg',
    coverTone: 'olive',
    pdf: '/books/the-quiet-hours.pdf',
    pageCount: 19,
    language: 'English',
    format: 'PDF · sample edition',
    featured: false,
    status: 'new',
    epigraph: 'A house is a clock that runs on light.',
    details: [
      { label: 'Published', value: '2025' },
      { label: 'Category', value: 'Essays' },
      { label: 'Collection', value: 'Essays & Reflections' },
      { label: 'Language', value: 'English' },
      { label: 'Pages', value: '19 (sample edition)' },
      { label: 'Format', value: 'PDF · read online or download' },
    ],
  },
  {
    id: 'the-glasshouse',
    slug: 'the-glasshouse',
    title: 'The Glasshouse',
    subtitle: 'A novel',
    category: 'Fiction',
    collection: 'Fiction',
    year: '2011',
    shortDescription: 'A novel about a glasshouse at the end of a lane, and the neighbour trusted with its key.',
    description: [
      'At the end of a lane, a couple build a glasshouse out of salvage and grow nothing they can eat. A neighbour is given the key, and with it the care of a lemon tree, a vine trained into a question mark, and a patience he has not yet learned.',
      'The Glasshouse is a short novel about the places we are allowed into, and the difference between building a life and tending one.',
    ],
    coverImage: '/images/cover-glasshouse.jpg',
    coverTone: 'amber',
    pdf: '/books/the-glasshouse.pdf',
    pageCount: 19,
    language: 'English',
    format: 'PDF · sample edition',
    featured: true,
    status: 'published',
    epigraph: 'We built it out of what was left, and we called it enough.',
    details: [
      { label: 'Published', value: '2011' },
      { label: 'Category', value: 'Fiction' },
      { label: 'Collection', value: 'Fiction' },
      { label: 'Language', value: 'English' },
      { label: 'Pages', value: '19 (sample edition)' },
      { label: 'Format', value: 'PDF · read online or download' },
    ],
  },
  {
    id: 'a-language-of-rivers',
    slug: 'a-language-of-rivers',
    title: 'A Language of Rivers',
    subtitle: 'Poems',
    category: 'Poetry',
    collection: 'Poetry',
    year: '2019',
    shortDescription: 'Poems from a river town, written in plain speech and arranged in four sections.',
    description: [
      'The poems in A Language of Rivers are written in the plain speech of a river town: what the water was doing, who was on the bridge, what the light did to the surface in October after the visitors had gone.',
      'They are short, quiet poems, arranged in four sections, about the weather of a place and the people who stay for it.',
    ],
    coverImage: '/images/cover-rivers.jpg',
    coverTone: 'ink',
    pdf: '/books/a-language-of-rivers.pdf',
    pageCount: 19,
    language: 'English',
    format: 'PDF · sample edition',
    featured: false,
    status: 'published',
    epigraph: 'In August the river is a rumour of stones.',
    details: [
      { label: 'Published', value: '2019' },
      { label: 'Category', value: 'Poetry' },
      { label: 'Collection', value: 'Poetry' },
      { label: 'Language', value: 'English' },
      { label: 'Pages', value: '19 (sample edition)' },
      { label: 'Format', value: 'PDF · read online or download' },
    ],
  },
  {
    id: 'letters-from-the-interior',
    slug: 'letters-from-the-interior',
    title: 'Letters from the Interior',
    subtitle: 'Selected writings',
    category: 'Selected writings',
    collection: 'Essays & Reflections',
    year: '2003',
    shortDescription: 'Essays and short prose from a decade of notebooks and letters.',
    description: [
      'Letters from the Interior collects essays, reports and short prose written between 1994 and 2002: weather, the price of coal, who had died, whether the roof had held.',
      'It is the earliest of the four books, and the one that set out the subjects the later work returns to — memory, landscape and the ordinary procedures of a day.',
    ],
    coverImage: '/images/cover-letters.jpg',
    coverTone: 'oxblood',
    pdf: '/books/letters-from-the-interior.pdf',
    pageCount: 19,
    language: 'English',
    format: 'PDF · sample edition',
    featured: false,
    status: 'published',
    epigraph: 'Everything arrives by weather, and nothing by appointment.',
    details: [
      { label: 'Published', value: '2003' },
      { label: 'Category', value: 'Selected writings' },
      { label: 'Collection', value: 'Essays & Reflections' },
      { label: 'Language', value: 'English' },
      { label: 'Pages', value: '19 (sample edition)' },
      { label: 'Format', value: 'PDF · read online or download' },
    ],
  },
];

export const forthcoming = {
  title: 'Untitled fifth book',
  label: 'Forthcoming',
  teaser:
    'A fifth book is being written. Nothing is announced until the manuscript is finished and the author is ready to share it.',
  note: 'Title, cover, page count and publication details will be confirmed by the author. No date has been set.',
  detail: 'Details to be confirmed',
};

export type Collection = {
  id: string;
  name: string;
  description: string;
  bookIds: string[];
};

export const collections: Collection[] = [
  {
    id: 'essays',
    name: 'Essays & Reflections',
    description: 'The essay collections: attention, rooms, weather and the ordinary work of a day.',
    bookIds: ['the-quiet-hours', 'letters-from-the-interior'],
  },
  {
    id: 'fiction',
    name: 'Fiction',
    description: 'The novel, and the imagined interiors it is built from.',
    bookIds: ['the-glasshouse'],
  },
  {
    id: 'poetry',
    name: 'Poetry',
    description: 'Short poems in the plain speech of a river town.',
    bookIds: ['a-language-of-rivers'],
  },
];

export const quotationSets = [
  {
    text: 'A house is a clock that runs on light. I never hung one in the hall.',
    source: 'The Quiet Hours',
    context: 'Sample excerpt',
  },
  {
    text: 'Attention is a form of hospitality.',
    source: 'The Quiet Hours',
    context: 'Sample excerpt',
  },
  {
    text: 'In August the river is a rumour of stones.',
    source: 'A Language of Rivers',
    context: 'Sample excerpt',
  },
  {
    text: 'We built it out of what was left, and we called it enough.',
    source: 'The Glasshouse',
    context: 'Sample excerpt',
  },
];

export function getBook(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}

export function relatedBooks(book: Book, limit = 3): Book[] {
  const sameCollection = books.filter((item) => item.id !== book.id && item.collection === book.collection);
  const others = books.filter((item) => item.id !== book.id && item.collection !== book.collection);
  return [...sameCollection, ...others].slice(0, limit);
}

export function collectionCount(collection: Collection): number {
  return collection.bookIds.length;
}
