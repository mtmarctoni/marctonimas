# marctonimas.com

My personal website, in English and Spanish: who I am, what I build, and the way
from physics to solar energy to the web.

**[Open the website](https://marctonimas.com)**

## How it is built

Astro 7, TypeScript and Tailwind CSS 4, on Cloudflare Pages. Every page is plain
HTML, made at build time.

- **Two languages, side by side.** The English and the Spanish text of each part are in
  the same file, in `src/i18n`.
- **The browser loads only what the site allows.** A content security policy names the
  allowed sources, and no other website can show these pages in a frame.
- **Every pull request is checked:** types, style, tests, build, unused code, leaked
  secrets, packages with serious security problems, and Lighthouse for accessibility and
  search engines.

## Run it locally

You need Node.js 22 or newer and pnpm 12.

```bash
pnpm install
pnpm dev         # http://localhost:4321
pnpm check:all   # style, types, tests, build and unused code
```

## Where things are

| Folder                    | What is in it                                    |
| ------------------------- | ------------------------------------------------ |
| `src/pages`               | One file per page. The Spanish pages are in `es` |
| `src/i18n`                | The texts, in both languages                     |
| `src/components/sections` | The parts of a page, such as the projects        |
| `src/__tests__`           | The tests                                        |
| `public`                  | Files that go out as they are, such as pictures  |

## License

MIT, for the code. The pictures are not included, because some of them show the work of
other people.
