# Baby Kattackal — author website

This is the website for the author Baby Kattackal. It has a home page, a
library of books, an about page, and a reader that opens each book as a PDF.

The author's name and biography are real. The four books, their covers, the
portrait and the PDFs are still sample content. Replace them before the site
goes public.

The site is made with React, TypeScript and Vite. You do not need to know
React to run it or to change the text.

## 1. Run the site on your computer

You need two things:

- **Node.js** version 20 or newer. Get it from https://nodejs.org and install
  it with the default options. It also installs `npm`.
- A terminal, opened in this folder.

Then type these two commands:

```bash
npm install
npm run dev
```

`npm install` downloads the packages. You only do it once.
`npm run dev` starts the site. Open the address it prints, usually
**http://127.0.0.1:5173/**.

Keep the terminal open while you work. When you save a file, the browser
updates by itself. To stop the site, press `Ctrl+C` in the terminal.

## 2. Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site on your computer. |
| `npm run build` | Checks the code and makes the finished site in `dist/`. |
| `npm run preview` | Opens the built site from `dist/` so you can test it. |
| `npm run generate:pdfs` | Rebuilds the four sample PDFs in `public/books/`. |

You only need `generate:pdfs` if you edit `scripts/generate-sample-pdfs.mjs`.

## 3. Pages

| Address | Page | File |
| --- | --- | --- |
| `/` | Home page | `src/pages/HomePage.tsx` |
| `/books` | Library: search, filter and sort | `src/pages/LibraryPage.tsx` |
| `/books/:slug` | One book's page | `src/pages/BookPage.tsx` |
| `/about` | About the author | `src/pages/AboutPage.tsx` |
| `/read/:slug` | The PDF reader | `src/pages/ReaderPage.tsx` |
| anything else | Page not found | `src/pages/NotFoundPage.tsx` |

All addresses are listed in `src/App.tsx`.

## 4. Folders and files

This diagram shows how the site is put together.

```
                        Browser address
                (for example /books/the-glasshouse)
                              |
                              v
                 +--------------------------+
                 |        index.html        |
                 |   the one HTML page      |
                 +------------+-------------+
                              |
                              v
                 +--------------------------+
                 |      src/main.tsx        |
                 |  loads fonts and styles  |
                 +------------+-------------+
                              |
                              v
                 +--------------------------+
                 |       src/App.tsx        |
                 |  picks the page to show  |
                 +------------+-------------+
                              |
          +-------------------+-------------------+
          |                   |                   |
          v                   v                   v
  +---------------+   +---------------+   +---------------+
  |  SiteLayout   |   |   pages/      |   |  ReaderPage   |
  | header + page |   | HomePage      |   | full-screen   |
  |   + footer    |   | LibraryPage   |   | PDF reader    |
  +-------+-------+   | BookPage      |   +-------+-------+
          |           | AboutPage     |           |
          |           +-------+-------+           |
          |                   |                   |
          +--------+----------+-------------+-----+
                   |                        |
                   v                        v
        +---------------------+  +---------------------+
        | components/         |  | data/               |
        | header, footer,     |  | books.ts, author.ts |
        | cover, hero image   |  | (all the text)      |
        +---------------------+  +---------------------+
                   |
                   v
        +---------------------+       +---------------------+
        | styles/             |       | public/             |
        | all the CSS         |       | images/ and books/  |
        +---------------------+       +---------------------+
```

In short: the address picks a page in `App.tsx`. The page takes its text from
`src/data/` and its look from `src/styles/`. Photos and PDFs come from
`public/`.

The same folders as a list:

```
public/               Files used as they are
  books/              The PDF files
  images/             Photos, covers and portrait
scripts/              Helper scripts, such as the PDF maker
src/
  main.tsx            Starts the app
  App.tsx             Lists the pages and their addresses
  components/         Reusable pieces: header, footer, book cover, hero image
  pages/              One file for each page
  data/               Text content: books and author
  lib/                Small helpers
  reader/             The PDF reader
  styles/             All CSS files
index.html            The single HTML page
```

## 5. Where to change things

### Text

| What to change | File |
| --- | --- |
| Books: titles, descriptions, years, PDF and cover paths | `src/data/books.ts` |
| Collections, quotations, the "next book" note | `src/data/books.ts` |
| Author: name, biography, facts, press list, contact email | `src/data/author.ts` |
| Menu links and footer text | `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx` |
| Text written inside a page | the page file in `src/pages/` |
| Text in the browser tab | `src/lib/usePageTitle.ts` and `index.html` |

Each book in `src/data/books.ts` has a `slug`. The slug is the last part of
its web address. For example, the slug `the-glasshouse` opens the book page
at `/books/the-glasshouse` and the reader at `/read/the-glasshouse`. Use
lowercase letters and hyphens, and do not reuse a slug.

The `pageCount` value should match the number of pages in the PDF.

### Images and PDFs

Put new files in `public/images/` or `public/books/`. Then write the path in
the data file, starting with `/images/` or `/books/`, for example
`/images/cover-glasshouse.jpg`.

| Image in `public/images/` | Where it is used |
| --- | --- |
| `hero-books.jpg` | Background of the home page opening |
| `study.webp` | Background of the library opening |
| `desk.jpg` | Background of the about page, and the desk photo on the home page |
| `portrait.jpg` | Portrait on the home page and about page |
| `cover-quiet-hours.jpg` | Cover and background of *The Quiet Hours* |
| `cover-glasshouse.jpg` | Cover and background of *The Glasshouse* |
| `cover-rivers.jpg` | Cover of *A Language of Rivers* |
| `cover-letters.jpg` | Cover of *Letters from the Interior* |

To use a real book, put its PDF in `public/books/`. Keep the same file name,
or change the `pdf` path in `books.ts`. Then update `pageCount`.

### Colours and fonts

All colours are in `src/styles/tokens.css`. Each colour has a name, such as
`--paper` for the cream background, `--ink` for the text and `--burgundy` for
links. Change a value there and it changes on every page.

The fonts are Fraunces for headings and Inter for body text. They are
installed with the project, so the site does not load them from another
website.

## 6. Where the code is

You do not need this part to change the text. Use it when you want to find
the code behind something you see on the site.

### Main files

| File | Function | What it does |
| --- | --- | --- |
| `src/main.tsx` | — | Loads the fonts and styles, then starts the app. |
| `src/App.tsx` | `App` | Sets every address and picks the page for it. |

### Shared parts (`src/components/`)

| File | Function | What it does |
| --- | --- | --- |
| `SiteLayout.tsx` | `SiteLayout` | Puts the header, page and footer together. |
| `SiteHeader.tsx` | `SiteHeader` | Top bar, menu links and the mobile menu. |
| `SiteFooter.tsx` | `SiteFooter` | Footer links and notes. |
| `HeroWash.tsx` | `HeroWash` | The blurred photo behind a page opening. |
| `BookCard.tsx`, `BookCover.tsx` | `BookCard`, `BookCover` | One book in the library, and a book cover. |
| `SectionHead.tsx` | `SectionHead` | The small label, heading and short text above a section. |
| `Reveal.tsx` | `Reveal` | Fades a block in as you scroll to it. |
| `ScrollManager.tsx` | `ScrollManager` | Scrolls to the top of a new page, or to the part after `#`. |
| `Icons.tsx` | icon functions | Small arrow, search, download and bookmark icons. |

### Pages (`src/pages/`)

| File | Function | What it does |
| --- | --- | --- |
| `HomePage.tsx` | `HomePage` | Builds the home page. |
| `LibraryPage.tsx` | `LibraryPage` | Search, filter and sort the books. The choice is kept in the address bar. |
| `BookPage.tsx` | `BookPage` | Shows one book and links to its reader and PDF. |
| `AboutPage.tsx` | `AboutPage` | Shows the biography, facts, press list and contact section. |
| `ReaderPage.tsx` | `ReaderPage` | Runs the reader: opens the PDF, keeps your page, zoom and bookmark. |
| `NotFoundPage.tsx` | `NotFoundPage` | The "page not found" page. |

### Data and helpers

| File | Name | What it does |
| --- | --- | --- |
| `src/data/books.ts` | `books`, `collections`, `quotationSets`, `forthcoming` | All book text and lists. |
| `src/data/books.ts` | `getBook(slug)` | Finds one book by its slug. |
| `src/data/author.ts` | `author`, `portrait` | Author text and portrait details. |
| `src/lib/usePageTitle.ts` | `usePageTitle(title)` | Sets the title in the browser tab. |

### The reader (`src/reader/`)

| File | Function | What it does |
| --- | --- | --- |
| `pdf.ts` | `openPdfDocument`, `loadPageCanvas`, `prefetchPages` | Opens the PDF and draws its pages on screen. |
| `FlipReader.tsx` | `FlipReader` | The book view: one page or two pages, page turn, swipe. |
| `ReadingToolbar.tsx` | `ReadingToolbar` | The reader's top bar: page number, zoom, bookmark, contents. |
| `ContentsDrawer.tsx` | `ContentsDrawer` | The slide-out contents list with page thumbnails. |
| `PdfPageCanvas.tsx` | `PdfPageCanvas` | Draws one page and shows a blank sheet while it loads. |
| `readingRecord.ts` | `readRecord`, `writeRecord` | Saves and reads your place in the browser. |

Your reading place is stored only in your own browser, under the name
`baby-kattackal:reading:<book id>`. It is not sent anywhere.

Reader keys: `→` or `Page Down` for the next page, `←` or `Page Up` for the
page before, `+` and `-` to zoom, `B` for a bookmark, `F` for full screen,
and `Esc` to close the contents list or leave full screen.

## 7. Styles

All CSS files are in `src/styles/` and are loaded in this order:

1. `tokens.css` — colours, sizes, spacing.
2. `base.css` — basic elements, buttons and links.
3. `layout.css` — header, mobile menu and footer.
4. `books.css` — covers, cards, library and book pages.
5. `pages.css` — page openings and home page sections.
6. `reader.css` — the reader.

The blurred hero backgrounds come from `HeroWash`. The photo is blurred in
CSS, with a soft cream layer on top so the text stays easy to read. To change
the strength, edit `.hero-wash__image` and `.hero-wash__glass` near the top of
`pages.css`.

## 8. Git and ignored files

This folder is a Git repository, and the main branch is called `main`.
`.gitignore` lists files Git should skip:

- `node_modules/` and `dist/` — packages and build output. Anyone can make
  them again with `npm install` and `npm run build`.
- `*.log` — log files.
- `.env`, `.env.*`, `*.pem`, `*.key` — private settings and keys. Never commit
  them.
- `.freebuff/` and `.cloud-attachments/` — folders made by desktop tools.
- Editor and system files such as `.DS_Store` and `Thumbs.db`.

### How to contribute: step by step

Follow these steps to send a change to the project on GitHub. You do not
need special rights for this. You work on your own copy, then ask the owner
to add it with a pull request.

1. **Get the code.** On your computer, open a terminal in the folder where
you want the project, then run:

   ```bash
   git clone https://github.com/punisher-303/Ebook.git
   cd Ebook
   ```

   If you already have the folder, go inside it and run `git pull` first.

2. **Install the packages** (once per computer):

   ```bash
   npm install
   ```

3. **Make a new branch.** Give it a short name for your change:

   ```bash
   git switch -c fix-typo-about-page
   ```

4. **Make your change.** Start the site with `npm run dev` and edit the
   files. Save each file as you go.

5. **Check that it still builds.** This must finish with no errors:

   ```bash
   npm run build
   ```

6. **Look at what you changed:**

   ```bash
   git status
   git diff
   ```

7. **Save your change** with a short message that says what you did:

   ```bash
   git add .
   git commit -m "Fix the spelling of a name on the about page"
   ```

8. **Send your branch to GitHub:**

   ```bash
   git push -u origin fix-typo-about-page
   ```

9. **Open a pull request.** Go to https://github.com/punisher-303/Ebook in
   your browser. Click **Compare & pull request**, write one or two lines
   about your change, and click **Create pull request**.

10. **Wait for review.** The owner can read your change, ask a question, or
    merge it into `main`.

If you have write access and make a small change directly on `main`, run
`git pull`, make the change, run `npm run build`, then `git add .`,
`git commit -m "Your message"` and `git push`.

## 9. Publishing the site

Run `npm run build`. The folder `dist/` then holds the finished site. Upload
what is inside `dist/` to any static web host.

The site uses real addresses such as `/books/the-glasshouse`. The host must
send unknown addresses to `index.html`. On Netlify you do this with a file
named `_redirects` that contains the line `/* /index.html 200`. On Vercel you
add a rewrite rule. Many hosts have a setting for this; it is often called
"single page app".

Before you publish, replace the sample books, covers, portrait and PDFs.
Search the files for "sample" and "placeholder" to find what is left.
