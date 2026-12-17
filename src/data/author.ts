/**
 * Author record. The name and biography come from the author.
 * The books, covers and PDFs on this site are still sample material.
 */

export const author = {
  name: 'Baby Kattackal',
  role: 'Lawyer, novelist & journalist',
  email: 'hello@babykattackal.example',
  standfirst:
    'Lawyer by profession and writer by choice. Author of three published novels, and a freelance journalist.',
  shortBio:
    'Baby Kattackal is a lawyer by profession and a writer by choice. He is also a freelance journalist and has published three novels.',
  heroLede:
    'Three published novels, two more in the publication stage, and journalism for The Woman’s Era, Alive and The New Indian Express. Read the books here, page by page, or download the PDFs.',
  introduction: [
    'The books shown on this site are a sample edition, made to show how the library and the reader will work. They will be replaced by the author’s own novels before the site is published.',
    'Three of the author’s novels have been published: The Crusaders, The Guardians of Evil and The Divine Lust. Two more, The Mother of All Battles and The Echo of Lost Inheritance, are in the publication stage.',
  ],
  philosophy:
    'The books can be read online, page by page, with your place kept in the browser. They can also be downloaded as PDFs, free, and read elsewhere. The reader is designed to stay out of the way of the page.',
  biography: [
    'The author Baby Kattackal is a lawyer by profession and a writer by choice. He is also a freelance journalist who contributes to The Woman’s Era, Alive, published from New Delhi, and The New Indian Express, a leading Indian daily.',
    'Three of his novels, The Crusaders, The Guardians of Evil and The Divine Lust, have been published. His two other novels, The Mother of All Battles and The Echo of Lost Inheritance, are in the publication stage.',
    'The author is a singer, an oil painter of landscapes and a tennis player during his college days.',
  ],
  facts: [
    { label: 'Profession', value: 'Lawyer and writer' },
    { label: 'Also', value: 'Freelance journalist' },
    { label: 'Writes for', value: 'The Woman’s Era, Alive · The New Indian Express' },
  ],
  timeline: [
    {
      year: 'Published',
      title: 'Three novels',
      text: 'The Crusaders, The Guardians of Evil and The Divine Lust have been published.',
    },
    {
      year: 'Forthcoming',
      title: 'Two novels in the publication stage',
      text: 'The Mother of All Battles and The Echo of Lost Inheritance are in the publication stage.',
    },
    {
      year: 'Journalism',
      title: 'Freelance journalist',
      text: 'Contributes to The Woman’s Era, Alive, published from New Delhi, and The New Indian Express, a leading Indian daily.',
    },
    {
      year: 'Also',
      title: 'Singer, painter and tennis player',
      text: 'A singer and an oil painter of landscapes, and a tennis player during his college days.',
    },
  ],
  recognition: [
    { label: 'The Woman’s Era, Alive', detail: 'Freelance contributor · New Delhi' },
    { label: 'The New Indian Express', detail: 'Freelance contributor · Indian daily' },
  ],
  note: 'The biography on this page was given by the author. The books, covers and PDFs on the site are sample material, to be replaced before publication.',
} as const;

export const portrait = {
  src: '/images/portrait.jpg',
  alt: 'Placeholder portrait of the author, seated beside a window in a library',
  caption: 'Placeholder portrait — to be replaced with the author’s own photograph.',
};
