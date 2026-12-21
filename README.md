# Equal Horizons

The Equal Horizons website is a Next.js site for the California 501(c)(3)
nonprofit Equal Horizons. It shares the organization's mission, projects, and
ways to get involved.

## Prerequisites

- Node.js 20 or newer
- npm

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The
development server automatically reloads as files change.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/app/
├── about/             # About Equal Horizons
├── get-involved/      # Ways to contribute
├── projects/          # Project listing and project detail pages
├── Footer.tsx         # Site footer
├── Hero.tsx           # Homepage hero section
├── Navbar.tsx         # Site navigation
├── layout.tsx         # Root layout and metadata
├── page.tsx           # Homepage
└── globals.css        # Global styles
```

Page content and components live under `src/app`. Static assets are stored in
`public`.

## Technology

- [Next.js](https://nextjs.org/) 16 with the App Router
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Phosphor Icons](https://phosphoricons.com/)

## Production

Build and run the production version locally:

```bash
npm run build
npm run start
```

The site can be deployed to any platform that supports Next.js. For a
Vercel deployment, see the
[Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## How to add a course

1. Create `content/tutorials/<course-id>/` using a lowercase, hyphenated ID such as `reading-data-charts`.
2. Add `course.json` and a cover image in the same folder. Required fields are `title`, `description` (one sentence), and `cover` (the image filename). Optional fields are `order` (a number, lower first), `featured` (a boolean, featured courses first), and `category` (a label such as `Data literacy`, defaulting to `General`). Category filters appear when there are more than four courses across multiple categories. Reading time is estimated from lesson text at 200 words per minute. Covers may be PNG, JPEG, WebP, or GIF. A 16:9 image works best.
3. Add at least one lesson named `01-intro.mdx`, `02-next-lesson.mdx`, and so on. The numeric prefix determines order and must be unique. The remainder becomes the URL slug and must use lowercase letters, numbers, and hyphens.
4. Start each lesson with YAML frontmatter. `title` is required and `summary` is optional.

   ```yaml
   ---
   title: Read the axes
   summary: Start with the labels and units that give a chart meaning.
   ---
   ```

5. Write the lesson in Markdown or MDX. Use headings, links, fenced code blocks with a language, and images such as `![Chart](./cover.png)`. Place lesson images in `images/<lesson-number>-<lesson-slug>/`, such as `images/01-intro/`. Reference them from `01-intro.mdx` as `![Description](./images/01-intro/diagram.png)`. Use a separate folder for each lesson. Keep the course cover beside `course.json`. Use `<Callout title="Note">Your note here.</Callout>` for notes. For links between lessons, use the full lesson URL.
6. Run `npm run build` to validate and generate the pages. No route or navigation changes are needed.

### Formatting lessons

Lessons support GitHub Flavored Markdown, including tables, strikethrough, task lists, automatic links, and footnotes. For example

```md
| Item | Description |
| --- | --- |
| Axis | A labeled scale |
| Bar | A value shown by length |

- [x] Read the labels
- [ ] Compare the values

~~Earlier wording~~
```

Use standard Markdown for headings, lists, images, links, blockquotes, and fenced code blocks. Use `<Callout title="Note">Your note here.</Callout>` for a highlighted note. MDX also supports elements such as `<details>` and `<summary>` for expandable sections.

Use `<kbd>Ctrl</kbd> + <kbd>S</kbd>` to display keyboard shortcuts as keys in lesson text.
