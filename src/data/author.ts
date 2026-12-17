/**
 * Sample author record. The name, dates, places and biography below are
 * placeholders written to show the page; replace them with the author's own.
 */

export const author = {
  name: 'Julian Reyes',
  role: 'Novelist & essayist',
  location: 'Santa Fe, New Mexico',
  email: 'hello@julianreyes.example',
  born: '1961 (sample detail)',
  languages: 'English, Spanish',
  standfirst:
    'Novelist, essayist and poet. Four books, published between 2003 and 2025, collected here to be read online or downloaded.',
  shortBio:
    'Julian Reyes writes fiction, essays and poetry. The four books gathered on this site span three decades, and all of them can be read here, free, online or as PDFs.',
  heroLede:
    'Essays, a novel and poems, published between 2003 and 2025. Read them here, page by page, or download the PDFs and keep them.',
  introduction: [
    'The books collected here were written over about twenty years. They are essays, a novel and two books of poems and prose, and they return to the same few subjects: the rooms we live in, the weather we remember, and the people who made those rooms possible.',
    'They are gathered on this site so that they can be read easily — on a phone on a train, or at a desk with the light on. There is nothing to buy and no account to create. If you would rather keep a book, each one is available as a PDF.',
  ],
  philosophy:
    'The books can be read online, page by page, with your place kept in the browser. They can also be downloaded as PDFs, free, and read elsewhere. The reader is designed to stay out of the way of the page.',
  biography: [
    'Julian Reyes is a placeholder name for this design. Born in San Antonio, Texas, he studied literature in New York and worked for several years as a newspaper reporter before turning to books.',
    'Letters from the Interior, a first collection of essays and short prose, appeared in 2003. The Glasshouse, a novel, followed in 2011, and A Language of Rivers, poems, in 2019. The Quiet Hours, essays, is the most recent book.',
    'He lives outside Santa Fe. This page is sample copy, written to show how a biography, a chronology and a press record will be set; the author’s own account will replace it.',
  ],
  timeline: [
    {
      year: '1994',
      title: 'A newspaper apprenticeship',
      text: 'Moves to New York to write for an evening paper, learning to report and to file before midnight.',
    },
    {
      year: '2003',
      title: 'A first collection',
      text: 'Letters from the Interior gathers a decade of essays and short prose.',
    },
    {
      year: '2011',
      title: 'A first novel',
      text: 'The Glasshouse is published.',
    },
    {
      year: '2019',
      title: 'Poems',
      text: 'A Language of Rivers appears. The following year he settles outside Santa Fe.',
    },
    {
      year: '2025',
      title: 'The Quiet Hours',
      text: 'A fourth book: essays on rooms, weather and attention.',
    },
  ],
  recognition: [
    { label: 'Literary fellowship', detail: 'To be confirmed' },
    { label: 'Book prize shortlist', detail: 'To be confirmed' },
    { label: 'Selected press & interviews', detail: 'To be added' },
  ],
  note: 'This is a sample site, made to show how the books, the reader and the author’s pages will work together.',
} as const;

export const portrait = {
  src: '/images/portrait.jpg',
  alt: 'Placeholder portrait of the author, seated beside a window in a library',
  caption: 'Placeholder portrait — to be replaced with the author’s own photograph.',
};
