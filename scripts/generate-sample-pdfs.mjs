/**
 * Builds the four sample PDFs used by the prototype's reader.
 *
 * These files are deliberately labelled as sample editions: the prose is
 * placeholder copy written for design review, and every book will be replaced
 * by the author's real manuscript and page layout before publication.
 *
 * Run with: npm run generate:pdfs
 */
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { mkdir, writeFile } from 'node:fs/promises';

const PAGE_W = 432; // 6 in
const PAGE_H = 648; // 9 in
const MARGIN_X = 66;
const TOP = 84;
const BOTTOM = 72;
const FONT_SIZE = 12.5;
const LEADING = 21;
const CAPACITY = Math.floor((PAGE_H - TOP - BOTTOM) / LEADING); // 23 lines

const colors = {
  cream: rgb(0.984, 0.971, 0.945),
  ink: rgb(0.118, 0.102, 0.09),
  muted: rgb(0.404, 0.361, 0.31),
  soft: rgb(0.541, 0.494, 0.431),
  accent: rgb(0.431, 0.184, 0.165),
  gold: rgb(0.639, 0.514, 0.31),
};

/* ------------------------------------------------------------------ */
/* Placeholder prose — shared demo copy, ordered per book below.       */
/* ------------------------------------------------------------------ */

const PARAGRAPHS = [
  'The house kept its own calendar. It marked the seasons in the creak of the stair and the swell of the doors in summer, in the way the light arrived earlier in the kitchen and left the study later each week. I never hung a clock in the hall. If I needed the hour I could find it in the sound of the neighbour\'s gate, the bus that laboured up the hill at ten past, the birds that came to the sill and then did not. My father would have called this impractical. He kept three clocks in a house of four rooms, each of them a minute or so out of agreement with the others, as though he preferred to be told the time by a committee.',
  'There is a particular quality of silence in a room where someone has just stopped reading. Not the silence of an empty room, which is merely absence, but the silence of a mind still turning a sentence over, unwilling to let it go. My grandmother\'s house had that silence in the afternoons. She read with a finger under the line, moving her lips, and when she finished a chapter she would sit back and look at the ceiling as if the ceiling had written it. I learned more about attention from watching her than from any teacher who ever stood at the front of a room and asked us to concentrate.',
  'The river was not a river in the way the town had agreed to call it a river. In August it was a rumour of stones. In April it carried the whole hill down with it, fences and all, and the men came out to stand on the bridge and say what they always said, which was that it had been worse in their fathers\' time. I liked it best in October, when the water had gone quiet and the light lay across it like something set down and forgotten. You could walk the bank for an hour and meet no one. That was the whole ambition of the place, I think: to be left alone with the weather.',
  'My mother believed that a person should know how to leave a room. She meant it literally — to go without a production, without a speech, without making everyone else feel the door. She was very good at it herself. At parties she would be there, and then she would be in the car, and you would realise only afterwards that she had said goodbye to every single person in the house, quietly, one at a time. I have never managed it. I stay too long. I linger in doorways. I ask one more question. It is the same fault that keeps me at the desk, I suppose, refusing to believe that the sentence is finished.',
  'The glasshouse was not mine, and I was not supposed to be in it. It belonged to the couple at the end of the lane, who had built it out of salvage and optimism and never once managed to grow anything they could eat. They grew other things: a lemon tree that bore four fruit in a good year, ferns in old enamel jugs, a vine that had been trained into the shape of a question mark. When they were away I was allowed to water it. I went in the evenings and stood in the warm wet air and understood that a place can be built entirely out of someone else\'s patience.',
  'The letters came in a shoebox, tied with string, and for years I did not open it. I knew what they were. I had seen the box on the top shelf of the wardrobe in three different houses, and I had understood, without being told, that it was not for me yet. When I finally did open it I found that they were not love letters at all. They were reports — weather, mostly, and the price of coal, and who had died, and whether the roof had held. The last one was four lines long and ended with a sentence I have never been able to forget, though I have tried, and it was simply: Nothing more to report. All well here.',
  'I have never trusted a room that is too easy to be in. Give me a low ceiling and a window that faces the wrong way. Give me a chair that requires an opinion about posture. The best work I have done was done in a room above a garage in a town I would not now be able to find on a map, where the radiator knocked at intervals and the desk was a door on two filing cabinets. I complained about it at the time, at length, to anyone who would listen. I would give a good deal to sit there again for one afternoon with nothing in front of me but paper and the rain coming on.',
  'We are told that memory is a filing system, and that the work of remembering is a matter of retrieval, but I have never found it so orderly. My memories arrive by weather. The smell of a coat that has been in a cupboard all summer and a whole year comes back entire, including the person who wore it and the street outside and the particular quality of the light on that street at four in the afternoon in a month I could not otherwise name. The trick, if there is one, is not to reach for the memory but to stand still long enough for it to arrive of its own accord, the way a bird will come back to a feeder it has decided is safe.',
  'What I wanted from books, as a boy, was not escape exactly. It was company of a very particular kind: the company of someone who had been to the place I was going and had come back willing to describe it. I did not need the endings. I needed the descriptions of weather, of food, of the small procedures of a day. I read whole novels for two or three pages of that, and I still do. It seems to me now that this is most of what literature is for — to assure us that the ordinary has been survived before, by someone attentive enough to write it down.',
  'In the winter the town was a different town. The visitors left, the shutters came down, and the shops that sold nothing anyone needed closed for the season without apology. The people who stayed became, by necessity, more interesting. You learned who could repair a boat and who could be trusted with a key and who would tell you the truth about the weather. There is a kind of citizenship that only exists in the off-season, and it cannot be exported, and it cannot be explained to anyone who has only ever seen the place in July.',
  'I keep a notebook because I forget, and I keep it badly, in no order, so that the entries become a record of the order of my attention rather than of my days. On one page there is a sentence about the tide. On the next, forty pages later, there is the address of a man I meant to write to. I have never once gone back and found what I was looking for, and I have gone back many times and found something better: a note in my own hand that I cannot remember making, about a sound in the ceiling, or the name of a bird, or the fact that on that particular evening the light in the hall was the colour of weak tea.',
  'The last thing my father did before he died was to check the locks. He went round the house at nine o\'clock the way he always had, front door then back door then the windows on the ground floor, and when he came back into the room he said, as he always said, that everything was secure. I have thought about that more than about anything else he ever told me. It was not a metaphor. He meant the locks. But I have come to believe that it was also a kind of instruction: that the work of a life is mostly this, going round again, quietly, making sure the things you love are safe for the night.',
];

const BOOKS = [
  {
    slug: 'the-quiet-hours',
    title: 'The Quiet Hours',
    subtitle: 'Essays on attention, rooms and the weather',
    order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    opening: 'A house is a clock that runs on light.',
    closing: 'The work of a life is mostly this: going round again, quietly, making sure the things you love are safe for the night.',
    chapters: [
      { title: 'The House Keeps Its Own Calendar', epigraph: 'A house is a clock that runs on light.' },
      { title: 'A Quality of Silence', epigraph: 'Attention is a form of hospitality.' },
      { title: 'The Room Above the Garage', epigraph: 'The best work is done at a borrowed desk.' },
      { title: 'Nothing More to Report', epigraph: 'All well here. Nothing more to report.' },
    ],
  },
  {
    slug: 'a-language-of-rivers',
    title: 'A Language of Rivers',
    subtitle: 'Poems',
    order: [2, 9, 10, 4, 8, 1, 6, 7, 11, 3, 5, 0],
    opening: 'In August the river is a rumour of stones.',
    closing: 'The water has gone quiet, and the light lies across it like something set down and forgotten.',
    chapters: [
      { title: 'Water in August', epigraph: 'In August the river is a rumour of stones.' },
      { title: 'The Shoebox', epigraph: 'Some things are kept until they can be read.' },
      { title: 'Notes for the Tide', epigraph: 'I keep the tide in the margin.' },
      { title: 'The Off-Season', epigraph: 'The off-season is the honest season.' },
    ],
  },
  {
    slug: 'the-glasshouse',
    title: 'The Glasshouse',
    subtitle: 'A novel',
    order: [4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2, 3],
    opening: 'We built it out of what was left, and we called it enough.',
    closing: 'A place can be built entirely out of someone else\'s patience.',
    chapters: [
      { title: 'Salvage and Optimism', epigraph: 'We built it out of what was left.' },
      { title: 'Four Fruit in a Good Year', epigraph: 'We counted them like coins.' },
      { title: 'The Colour of Weak Tea', epigraph: 'The light in the hall was the colour of weak tea.' },
      { title: 'The Question Mark', epigraph: 'A vine trained into the shape of a question.' },
    ],
  },
  {
    slug: 'letters-from-the-interior',
    title: 'Letters from the Interior',
    subtitle: 'Selected writings',
    order: [6, 7, 8, 9, 10, 11, 0, 1, 2, 3, 4, 5],
    opening: 'Everything arrives by weather, and nothing by appointment.',
    closing: 'Nothing more to report. All well here.',
    chapters: [
      { title: 'Reports from the Interior', epigraph: 'Everything arrives by weather.' },
      { title: 'Weather and the Price of Coal', epigraph: 'Who had died; whether the roof had held.' },
      { title: 'A Kind of Citizenship', epigraph: 'Only the off-season tells the truth about a place.' },
      { title: 'All Well Here', epigraph: 'Nothing more to report.' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Drawing helpers                                                     */
/* ------------------------------------------------------------------ */

function trackedWidth(font, text, size, tracking) {
  const chars = Array.from(text);
  const widths = chars.map((c) => font.widthOfTextAtSize(c, size));
  return widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1);
}

function drawTracked(page, text, font, size, tracking, x, y, color) {
  let cursor = x;
  for (const char of Array.from(text)) {
    page.drawText(char, { x: cursor, y, size, font, color });
    cursor += font.widthOfTextAtSize(char, size) + tracking;
  }
}

function centeredTracked(page, text, font, size, tracking, y, color) {
  const total = trackedWidth(font, text, size, tracking);
  drawTracked(page, text, font, size, tracking, (PAGE_W - total) / 2, y, color);
}

function centered(page, text, font, size, y, color) {
  const width = font.widthOfTextAtSize(text, size);
  page.drawText(text, { x: (PAGE_W - width) / 2, y, size, font, color });
}

function hairline(page, y, width, color, thickness = 0.6) {
  page.drawLine({
    start: { x: (PAGE_W - width) / 2, y },
    end: { x: (PAGE_W + width) / 2, y },
    thickness,
    color,
  });
}

function wrap(text, font, size, width) {
  const spaceW = font.widthOfTextAtSize(' ', size);
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  let used = 0;
  for (const word of words) {
    const w = font.widthOfTextAtSize(word, size);
    const need = line ? spaceW + w : w;
    if (line && used + need > width) {
      lines.push(line);
      line = word;
      used = w;
    } else {
      line = line ? `${line} ${word}` : word;
      used += need;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCenteredBlock(page, text, font, size, leading, startY, width, color, tracking = 0) {
  const lines = wrap(text, font, size, width);
  let y = startY;
  for (const line of lines) {
    if (tracking) centeredTracked(page, line, font, size, tracking, y, color);
    else centered(page, line, font, size, y, color);
    y -= leading;
  }
  return y;
}

function newPage(doc) {
  const page = doc.addPage([PAGE_W, PAGE_H]);
  page.drawRectangle({ x: 0, y: 0, width: PAGE_W, height: PAGE_H, color: colors.cream });
  return page;
}

function ornament(page, y) {
  const gap = 9;
  for (const dx of [-gap, 0, gap]) {
    page.drawRectangle({
      x: PAGE_W / 2 + dx - 1.4,
      y: y - 1.4,
      width: 2.8,
      height: 2.8,
      color: colors.gold,
      rotate: { type: 'degrees', angle: 45 },
    });
  }
}

/* ------------------------------------------------------------------ */
/* Text flow                                                           */
/* ------------------------------------------------------------------ */

function buildLines(paragraphs, font, size, width, dropCap) {
  const spaceW = font.widthOfTextAtSize(' ', size);
  const lines = [];
  let capRemaining = dropCap ? 2 : 0;

  paragraphs.forEach((paragraph) => {
    const words = paragraph.split(/\s+/).filter(Boolean);
    let index = 0;
    let firstLine = true;

    while (index < words.length) {
      let startX = 0;
      let avail = width;
      if (capRemaining > 0) {
        startX = 27;
        avail = width - 27;
      } else if (firstLine) {
        startX = 14;
        avail = width - 14;
      }

      const line = [];
      let used = 0;
      while (index < words.length) {
        const word = words[index];
        const wordWidth = font.widthOfTextAtSize(word, size);
        const need = line.length ? spaceW + wordWidth : wordWidth;
        if (line.length && used + need > avail) break;
        line.push(word);
        used += need;
        index += 1;
      }

      lines.push({ words: line, startX, avail, last: index >= words.length });
      if (capRemaining > 0) capRemaining -= 1;
      firstLine = false;
    }
  });

  return lines;
}

function drawLines(page, lines, font, size) {
  const spaceW = font.widthOfTextAtSize(' ', size);
  let y = PAGE_H - TOP;

  for (const line of lines) {
    const widths = line.words.map((word) => font.widthOfTextAtSize(word, size));
    const natural = widths.reduce((a, b) => a + b, 0) + spaceW * Math.max(0, line.words.length - 1);
    let extra = 0;
    if (!line.last && line.words.length > 1) {
      extra = Math.max(0, Math.min((line.avail - natural) / (line.words.length - 1), 5.2));
    }
    let x = MARGIN_X + line.startX;
    line.words.forEach((word, i) => {
      page.drawText(word, { x, y, size, font, color: colors.ink });
      x += widths[i] + (i < line.words.length - 1 ? spaceW + extra : 0);
    });
    y -= LEADING;
  }
  return y;
}

/* ------------------------------------------------------------------ */
/* Page furniture                                                      */
/* ------------------------------------------------------------------ */

function runningHead(page, book, chapterTitle, isRecto) {
  const label = isRecto ? chapterTitle.toUpperCase() : book.title.toUpperCase();
  const small = page.__small;
  const size = 6.6;
  const tracking = 1.5;
  const total = trackedWidth(small, label, size, tracking);
  const x = isRecto ? PAGE_W - MARGIN_X - total : MARGIN_X;
  drawTracked(page, label, small, size, tracking, x, PAGE_H - 54, colors.soft);
  page.drawLine({
    start: { x: MARGIN_X, y: PAGE_H - 62 },
    end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 62 },
    thickness: 0.4,
    color: rgb(0.851, 0.812, 0.749),
  });
}

function folio(page, number) {
  centered(page, String(number), page.__numeral, 8.5, 46, colors.soft);
}

/* ------------------------------------------------------------------ */
/* Front and back matter                                               */
/* ------------------------------------------------------------------ */

function halfTitle(doc, book, font) {
  const page = newPage(doc);
  centeredTracked(page, book.title, font.bold, 15, 3.2, 402, colors.ink);
  hairline(page, 378, 46, colors.gold, 0.8);
  centeredTracked(page, 'Sample edition', font.roman, 8, 2.4, 352, colors.soft);
  centered(page, book.subtitle, font.italic, 10.5, 300, colors.muted);
}

function titlePage(doc, book, font) {
  const page = newPage(doc);
  centeredTracked(page, 'Placeholder Press', font.roman, 7.5, 2.8, 540, colors.soft);

  const lines = wrap(book.title, font.bold, 26, 288);
  let y = 452;
  lines.forEach((line) => {
    centered(page, line, font.bold, 26, y, colors.ink);
    y -= 32;
  });

  hairline(page, y - 6, 54, colors.gold, 1);
  y -= 40;

  centered(page, book.subtitle, font.italic, 12, y, colors.muted);
  y -= 96;

  centeredTracked(page, 'JULIAN REYES', font.roman, 11, 3.4, y, colors.ink);
  y -= 30;
  centeredTracked(page, 'Sample edition', font.roman, 7.2, 2.2, y, colors.soft);

  centered(page, 'Design prototype — not for distribution', font.roman, 7.5, 74, colors.soft);
}

function copyrightPage(doc, book, font) {
  const page = newPage(doc);
  const left = MARGIN_X;
  let y = 520;
  const size = 8.6;
  const leading = 13.4;
  const width = PAGE_W - MARGIN_X * 2;

  const blocks = [
    ['This is a sample edition', 'bold'],
    [
      'This PDF was generated for the design prototype of the author\u2019s website. It exists so that the online reader can be reviewed with a real, paginated document. Every word inside it is placeholder copy.',
      'roman',
    ],
    [
      'Titles, chapter names, page contents and the accompanying cover images will be replaced by the author\u2019s manuscript, typesetting and artwork before the site is published.',
      'roman',
    ],
    ['Placeholder Press', 'bold'],
    [
      'Typeset in Times at 12.5 point on 21 points, with 6 by 9 inch pages. Printed page numbers begin with the opening chapter.',
      'roman',
    ],
  ];

  for (const [text, style] of blocks) {
    const f = style === 'bold' ? font.bold : font.roman;
    for (const line of wrap(text, f, size, width)) {
      page.drawText(line, { x: left, y, size, font: f, color: style === 'bold' ? colors.ink : colors.muted });
      y -= leading;
    }
    y -= 8;
  }

  y -= 10;
  page.drawLine({ start: { x: left, y }, end: { x: left + 40, y }, thickness: 0.6, color: colors.gold });
  y -= 22;
  const note = `Sample file: ${book.slug}.pdf · ${book.title}`;
  page.drawText(note, { x: left, y, size: 7.6, font: font.roman, color: colors.soft });
}

function epigraphPage(doc, book, font) {
  const page = newPage(doc);
  ornament(page, 430);
  centeredTracked(page, 'EPIGRAPH', font.roman, 7.2, 2.6, 398, colors.soft);
  const end = drawCenteredBlock(page, book.opening, font.italic, 13.5, 21, 340, 268, colors.ink);
  hairline(page, end + 16, 34, colors.gold, 0.7);
  centeredTracked(page, 'FROM THE AUTHOR\u2019S NOTES', font.roman, 6.4, 1.8, end + 2, colors.soft);
}

function contentsPage(doc, book, font, chapterPages) {
  const page = newPage(doc);
  centeredTracked(page, 'CONTENTS', font.roman, 7.2, 2.6, 540, colors.soft);
  const lines = wrap(book.title, font.bold, 17, 300);
  let y = 502;
  lines.forEach((line) => {
    page.drawText(line, { x: MARGIN_X, y, size: 17, font: font.bold, color: colors.ink });
    y -= 21;
  });
  y -= 18;
  page.drawLine({ start: { x: MARGIN_X, y }, end: { x: PAGE_W - MARGIN_X, y }, thickness: 0.5, color: colors.gold });
  y -= 30;

  book.chapters.forEach((chapter, i) => {
    const numeral = ['ONE', 'TWO', 'THREE', 'FOUR'][i];
    drawTracked(page, numeral, font.roman, 6.8, 1.6, MARGIN_X, y + 11, colors.soft);
    page.drawText(chapter.title, { x: MARGIN_X, y, size: 11.2, font: font.roman, color: colors.ink });
    const pageNumber = String(chapterPages[i]);
    const pnWidth = font.roman.widthOfTextAtSize(pageNumber, 9.5);
    page.drawText(pageNumber, { x: PAGE_W - MARGIN_X - pnWidth, y, size: 9.5, font: font.roman, color: colors.muted });

    const titleWidth = font.roman.widthOfTextAtSize(chapter.title, 11.2);
    const leaderStart = MARGIN_X + titleWidth + 12;
    const leaderEnd = PAGE_W - MARGIN_X - pnWidth - 12;
    for (let x = leaderStart; x < leaderEnd; x += 5) {
      page.drawLine({ start: { x, y: y + 3 }, end: { x: x + 1.6, y: y + 3 }, thickness: 0.5, color: rgb(0.796, 0.757, 0.694) });
    }
    y -= 38;
  });

  y -= 4;
  ornament(page, y);
}

function chapterOpener(doc, book, chapter, index, font) {
  const page = newPage(doc);
  const numeral = ['CHAPTER ONE', 'CHAPTER TWO', 'CHAPTER THREE', 'CHAPTER FOUR'][index];
  centeredTracked(page, numeral, font.roman, 7.4, 2.8, 470, colors.accent);
  hairline(page, 456, 28, colors.gold, 0.7);

  const lines = wrap(chapter.title, font.bold, 21, 286);
  let y = 424;
  lines.forEach((line) => {
    centered(page, line, font.bold, 21, y, colors.ink);
    y -= 26;
  });

  drawCenteredBlock(page, chapter.epigraph, font.italic, 11.5, 18, y - 22, 248, colors.muted);
  ornament(page, 300);
}

function sampleNotePage(doc, book, font) {
  const page = newPage(doc);
  centeredTracked(page, 'A NOTE ON THIS SAMPLE EDITION', font.roman, 7, 2.2, 520, colors.accent);
  hairline(page, 508, 30, colors.gold, 0.7);

  const body = [
    'This document was prepared for design review. It is a real PDF, typeset and paginated, so that the reading experience on the author\u2019s website can be judged with the kind of file the author will eventually supply.',
    'The prose, chapter titles and epigraphs here are placeholder copy. They are not the author\u2019s work, and they do not describe any real events, people or publications.',
    'Before launch, each of the four books will be replaced by the author\u2019s own manuscript, set in the final typeface, and the online reader will open that file instead — with the same page-turn, bookmark and download behaviour shown in this prototype.',
  ];

  let y = 452;
  for (const para of body) {
    for (const line of wrap(para, font.roman, 10.4, PAGE_W - MARGIN_X * 2)) {
      page.drawText(line, { x: MARGIN_X, y, size: 10.4, font: font.roman, color: colors.muted });
      y -= 17.5;
    }
    y -= 12;
  }

  y -= 18;
  ornament(page, y);
  centeredTracked(page, book.title.toUpperCase(), font.roman, 6.8, 2, y - 34, colors.soft);
}

function closingPage(doc, book, font) {
  const page = newPage(doc);
  ornament(page, 424);
  drawCenteredBlock(page, book.closing, font.italic, 14, 22, 380, 262, colors.ink);
  hairline(page, 262, 30, colors.gold, 0.7);
  centeredTracked(page, 'END OF SAMPLE EDITION', font.roman, 6.8, 2.2, 232, colors.soft);
}

/* ------------------------------------------------------------------ */
/* Assemble a book                                                     */
/* ------------------------------------------------------------------ */

async function buildBook(definition) {
  const doc = await PDFDocument.create();
  doc.setTitle(`${definition.title} — sample edition`);
  doc.setAuthor('Julian Reyes (placeholder)');
  doc.setSubject('Sample edition prepared for design review. All text is placeholder copy.');
  doc.setKeywords(['sample edition', 'placeholder', 'design prototype']);
  doc.setCreator('Author library prototype');
  doc.setProducer('Author library prototype');

  const roman = await doc.embedFont(StandardFonts.TimesRoman);
  const bold = await doc.embedFont(StandardFonts.TimesRomanBold);
  const italic = await doc.embedFont(StandardFonts.TimesRomanItalic);
  const small = await doc.embedFont(StandardFonts.Helvetica);
  const numeral = bold;

  const font = { roman, bold, italic };

  halfTitle(doc, definition, font);
  titlePage(doc, definition, font);
  copyrightPage(doc, definition, font);
  epigraphPage(doc, definition, font);

  // Contents needs the chapter page numbers up front: 6 pages of front matter,
  // then each chapter occupies an opener plus two text pages.
  const chapterPages = definition.chapters.map((_, i) => 7 + i * 3);
  contentsPage(doc, definition, font, chapterPages);

  definition.chapters.forEach((chapter, chapterIndex) => {
    chapterOpener(doc, definition, chapter, chapterIndex, font);

    const source = definition.order.slice(chapterIndex * 3, chapterIndex * 3 + 3).map((i) => PARAGRAPHS[i]);
    const lines = buildLines(source, roman, FONT_SIZE, PAGE_W - MARGIN_X * 2, true);
    const pages = [];
    for (let i = 0; i < lines.length; i += CAPACITY) pages.push(lines.slice(i, i + CAPACITY));

    pages.forEach((pageLines, pageIndex) => {
      const page = newPage(doc);
      page.__small = small;
      page.__numeral = numeral;
      runningHead(page, definition, chapter.title, false);
      drawLines(page, pageLines, roman, FONT_SIZE);
      folio(page, chapterPages[chapterIndex] + pageIndex);

      if (pageIndex === 0 && pageLines.length) {
        const drop = pageLines[0].words[0][0];
        page.drawText(drop, {
          x: MARGIN_X,
          y: PAGE_H - TOP - 20,
          size: 40,
          font: bold,
          color: colors.accent,
        });
      }
    });
  });

  sampleNotePage(doc, definition, font);
  closingPage(doc, definition, font);

  const bytes = await doc.save();
  await writeFile(new URL(`../public/books/${definition.slug}.pdf`, import.meta.url), bytes);
  return { slug: definition.slug, title: definition.title, pages: doc.getPageCount(), bytes: bytes.length };
}

await mkdir(new URL('../public/books/', import.meta.url), { recursive: true });

const results = [];
for (const book of BOOKS) {
  results.push(await buildBook(book));
}

for (const result of results) {
  console.log(`${result.slug.padEnd(30)} ${String(result.pages).padStart(3)} pages  ${(result.bytes / 1024).toFixed(0)} KB`);
}
