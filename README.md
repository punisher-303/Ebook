# Julian Reyes — author website

A small website for a novelist and essayist. It shows four books, a page about
the author, and a built-in reader that opens each book as a PDF.

The name, books, covers, biography and PDFs are sample content. They are here
so you can see the design and test the reader. Replace them with the real
material when it arrives.

The site is built with React and TypeScript, bundled by Vite. You do not need
to know React to run it or to edit the text.

---

## 1. Run it on your computer

You need two things:

- **Node.js** version 20 or newer. Download it from https://nodejs.org and
  install it with the default options. It includes `npm`.
- A terminal. On Windows, open **Git Bash** or **PowerShell** in this folder.

Then run:

```bash
npm install     # downloads the packages, one time only
npm run dev     # starts the local server
```

Open the address the terminal prints, usually **http://127.0.0.1:5173/**.
Leave the terminal running while you work. Edits to files appear in the browser
straight away.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local server at `127.0.0.1:5173`. |
| `npm run build` | Type-checks the code and makes a production copy in `dist/`. |
| `npm run preview` | Serves the built `dist/` folder so you can test the real build. |
| `npm run generate:pdfs` | Rebuilds the four sample PDFs in `public/books/`. |

The sample PDFs are already in the folder. Run `generate:pdfs` only if you
change the file `scripts/generate-sample-pdfs.mjs`.

---

## 2. Pages in the site

| Address | Page | File |
| --- | --- | --- |
| `/` | Home: opening, featured book, note, shelf, new release, collections, quotations | `src/pages/HomePage.tsx` |
| `/books` | The library: search, filter by collection, sort | `src/pages/LibraryPage.tsx` |
| `/books/:slug` | One book: cover, description, details, read and download buttons | `src/pages/BookPage.tsx` |
| `/about` | Author: portrait, biography, timeline, press, contact | `src/pages/AboutPage.tsx` |
| `/read/:slug` | The reader, full screen | `src/pages/ReaderPage.tsx` |
| anything else | "Page not found" | `src/pages/NotFoundPage.tsx` |

The routes are listed in `src/App.tsx`. The reader page is loaded separately
from the rest of the site so the first visit stays light.

---

## 3. Folder map

```
public/                 Files served as they are
  books/                The four sample PDFs
  images/               Hero photos, covers, portrait
  favicon.svg           Small tab icon
scripts/
  generate-sample-pdfs.mjs   Makes the sample PDFs
src/
  main.tsx              Starts the app, loads fonts and styles
  App.tsx               List of pages and their addresses
  components/           Small pieces used on many pages
  pages/                One file per page
  data/                 The books and the author (edit the text here)
  lib/                  Small helper functions
  reader/               The PDF reader
  styles/               All CSS
index.html              The single HTML page
```

---

## 4. Where to change things

### Text and books

| What | File | Notes |
| --- | --- | --- |
| Book titles, descriptions, details, PDF path, cover path | `src/data/books.ts` | Each book is one object in the `books` list. Add a new object to add a new book. |
| Collections, quotations, the "forthcoming" note | `src/data/books.ts` | `collections`, `quotationSets`, `forthcoming`. |
| Author name, biography, timeline, contact details | `src/data/author.ts` | One object called `author`. The portrait caption is in `portrait`. |
| Menus and footer text | `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx` | |
| Text written directly on a page | the file in `src/pages/` | |
| The text in the browser tab | `src/lib/usePageTitle.ts`, `index.html` | Change both if the site name changes. |

Each book in `books.ts` has a `slug`. The slug is the last part of its address:
slug `the-glasshouse` opens at `/books/the-glasshouse` and reads at
`/read/the-glasshouse`. Keep slugs lowercase, with hyphens, and never reuse
one.

`pageCount` should match the number of pages in the PDF. It is used in the
details table before the reader opens the file.

### Images and PDFs

Put new files in `public/images/` or `public/books/`, then write the path
starting with `/images/` or `/books/` (for example `/images/cover-glasshouse.jpg`).

| File in `public/images/` | Used for |
| --- | --- |
| `hero-books.jpg` | Home page opening background |
| `study.webp` | Library page opening background, and the "new release" band |
| `desk.jpg` | Author page opening background, and the desk photograph on the home page |
| `portrait.jpg` | Portrait on the author page |
| `cover-quiet-hours.jpg` | Cover of *The Quiet Hours*, and the book page background |
| `cover-glasshouse.jpg` | Cover of *The Glasshouse*, and its book page background |
| `cover-rivers.jpg` | Cover of *A Language of Rivers* |
| `cover-letters.jpg` | Cover of *Letters from the Interior* |

The sample PDFs are `public/books/the-quiet-hours.pdf`,
`the-glasshouse.pdf`, `a-language-of-rivers.pdf` and
`letters-from-the-interior.pdf`. To use a real book, replace the PDF, keep the
same file name, and update `pageCount` in `books.ts`. Larger PDFs are best
hosted on a separate file server with the address written in the `pdf` field.

### Colours and fonts

Open `src/styles/tokens.css`. Every colour lives there as a named value, for
example `--paper` (the cream background), `--ink` (body text) and `--burgundy`
(links and accents). Change a value once and it changes everywhere.

Fonts are Fraunces for headings and Inter for body text. They are loaded in
`src/main.tsx` from packages, so the site does not call another website for
them.

---

## 5. Where the functions are

You do not need this list to edit text. Use it when you want to find the code
behind a behaviour.

### Starting point and routing

| File | Function | What it does |
| --- | --- | --- |
| `src/main.tsx` | (no named function) | Loads fonts and CSS, then mounts `App` into the `#root` element in `index.html`. |
| `src/App.tsx` | `App` | Declares every address. Wraps normal pages in `SiteLayout`; loads the reader on demand. |

### Shared components (`src/components/`)

| File | Function | What it does |
| --- | --- | --- |
| `SiteLayout.tsx` | `SiteLayout` | Puts the header, the page and the footer in order. Adds the "Skip to content" link. |
| `SiteHeader.tsx` | `SiteHeader` | Top bar, navigation links and mobile menu. |
| `SiteFooter.tsx` | `SiteFooter` | Footer links and the sample-content note. |
| `ScrollManager.tsx` | `ScrollManager` | Scrolls to the top on a new page, or to the section named after `#` in the address. |
| `Reveal.tsx` | `Reveal` | Fades a block in when it scrolls into view. Turns off for visitors who ask for less motion. |
| `SectionHead.tsx` | `SectionHead` | The small label, heading and lede above a page section. |
| `BookCard.tsx` | `BookCard` | One book in the catalogue grid. |
| `BookCover.tsx` | `BookCover` | Draws a cover from the image, title and author name. |
| `HeroWash.tsx` | `HeroWash` | The blurred photograph behind a page opening. Takes one prop, `src`, the image path. |
| `Icons.tsx` | `ArrowRightIcon`, `SearchIcon`, `DownloadIcon`, `BookmarkIcon`, and others | Small inline SVG icons. |

### Pages (`src/pages/`)

| File | Function | What it does |
| --- | --- | --- |
| `HomePage.tsx` | `HomePage` | Builds the home page from the data files. |
| `LibraryPage.tsx` | `LibraryPage` | Search, collection filter and sort. Keeps search and filter in the address bar so a filtered view can be shared. |
| `BookPage.tsx` | `BookPage` | Looks up one book by slug, shows its details, links to the reader and the PDF download, and lists related books. |
| `AboutPage.tsx` | `AboutPage` | Portrait, biography, timeline, press list and the contact section. |
| `NotFoundPage.tsx` | `NotFoundPage` | The "page not found" screen. Also used inside the site layout. |
| `ReaderPage.tsx` | `ReaderPage` | Runs the reader: opens the PDF, keeps the current page, zoom and bookmark, handles keys and full screen, saves the place. |

### Data and helpers

| File | Function or value | What it does |
| --- | --- | --- |
| `src/data/books.ts` | `books`, `collections`, `quotationSets`, `forthcoming` | The content lists. |
| `src/data/books.ts` | `getBook(slug)` | Finds one book by slug. |
| `src/data/books.ts` | `relatedBooks(book, limit)` | Picks books for the "related" row, same collection first. |
| `src/data/books.ts` | `collectionCount(collection)` | Number of books in a collection. |
| `src/data/author.ts` | `author`, `portrait` | Author text and portrait details. |
| `src/lib/usePageTitle.ts` | `usePageTitle(title)` | Sets the browser tab title for the current page. |

### The reader (`src/reader/`)

| File | Function | What it does |
| --- | --- | --- |
| `pdf.ts` | `openPdfDocument(url)` | Opens a PDF with pdf.js. |
| `pdf.ts` | `readPageAspect(doc)` | Reads the width and height of the first page. |
| `pdf.ts` | `loadPageCanvas(doc, page, width)` | Draws one page at a set width. Keeps the last 28 pages in memory. |
| `pdf.ts` | `prefetchPages(doc, pages, width)` | Draws the next and previous pages early so turning feels quick. |
| `pdf.ts` | `readOutline(doc)` | Reads the PDF's own table of contents, if it has one. |
| `readingRecord.ts` | `readRecord(bookId)` | Reads the saved place from the browser. |
| `readingRecord.ts` | `writeRecord(bookId, record)` | Saves the place and bookmark. |
| `readingRecord.ts` | `hasRecord(bookId)` | Says whether the book has been opened before. |
| `FlipReader.tsx` | `FlipReader` | The book itself: single page or two-page spread, page-turn motion, swipe and drag. |
| `PdfPageCanvas.tsx` | `PdfPageCanvas` | One page drawn on screen, with a blank sheet while it loads. |
| `ReadingToolbar.tsx` | `ReadingToolbar` | Top bar of the reader: page number, zoom, bookmark, contents, full screen. |
| `ContentsDrawer.tsx` | `ContentsDrawer` | Slide-out list of contents with page thumbnails. |

The saved place is kept in the browser under the key
`julian-reyes:reading:<book id>`. It is not sent anywhere. Clearing the site
data in the browser resets it.

### Reader keys

| Key | Action |
| --- | --- |
| `→` or `Page Down` | Next page |
| `←` or `Page Up` | Previous page |
| `+` / `-` | Zoom in / out |
| `B` | Add or remove a bookmark |
| `F` | Enter or leave full screen |
| `Esc` | Close the contents list, or leave full screen |

---

## 6. Styles

All CSS is in `src/styles/` and is loaded in this order by `src/main.tsx`:

1. `tokens.css` — colours, font sizes, spacing, shadows.
2. `base.css` — reset, basic elements, buttons, links, shared helpers.
3. `layout.css` — header, mobile menu, footer.
4. `books.css` — covers, cards, library, book detail.
5. `pages.css` — page openings (including the blurred hero backgrounds) and each home page section.
6. `reader.css` — the reader screen.

The hero backgrounds are made by `HeroWash`: the photo is blurred in CSS and a
soft cream layer sits over it so text stays readable. For home, library and the
author page, the text sits on a frosted plate. To tune the look, edit the
`.hero-wash__image` (blur strength) and `.hero-wash__glass` (cream layer) rules
near the top of `pages.css`. The book pages use their own cover with the same
component, set in `.book-hero` rules just below.

---

## 7. Files kept out of Git

The file `.gitignore` tells Git which files to skip. They are:

- `node_modules/` and `dist/` — downloaded packages and build output. Anyone
  can recreate them with `npm install` and `npm run build`.
- `*.log` — server logs.
- `.env`, `.env.*`, `*.pem`, `*.key` — private settings and keys. Never commit
  them. If the project needs public settings later, put them in `.env.example`
  with empty values.
- `.freebuff/` — Freebuff Desktop's project marker. It is personal to this
  computer.
- `.cloud-attachments/` — images pasted into chat.
- Editor and system files such as `.DS_Store` and `Thumbs.db`.

If you start using Git, run `git init` once in this folder. Then `git status`
shows only the files that belong to the site.

---

## 8. Putting the site online

Run `npm run build`. The folder `dist/` then holds the finished site: upload
its contents to any static web host.

The site uses real paths such as `/books/the-glasshouse`, so the host must send
unknown addresses to `index.html`. On Netlify this is a file called
`_redirects` with the line `/* /index.html 200`. On Vercel it is a rewrite
rule. Most hosts have a setting for "single page app" that does the same.

Before publishing, replace the sample content: the names, the biography, the
covers, the PDFs and the placeholder notes. Search the project for
"placeholder" and "sample" to find every spot that needs a real value.
