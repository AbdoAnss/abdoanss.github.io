# abdoanss.github.io

Source code for [abdoanss.github.io](https://abdoanss.github.io/), the personal website and technical blog of Abdessamad Anssem.

## Architecture

Next.js exports the portfolio, Lab and blog as static files in English, French and German. Interactive controls run in the browser. Individual articles are available in their original language.

```mermaid
graph TD
    subgraph Source["Source Layer"]
        A["src/content/posts/*.md<br/>Markdown Articles"]
        B["src/data/*.json<br/>Structured Data & I18n"]
        C["src/app/**<br/>App Router Components"]
    end

    subgraph Build["Compilation (Turbopack)"]
        D["Next.js 16 Static Generator"]
        E["Shiki Dual-Theme Tokenizer"]
        F["KaTeX Math Compiler"]
    end

    subgraph Output["Edge Distribution"]
        G["out/ Static Artifacts"]
        H["GitHub Actions CI/CD"]
        I["GitHub Pages CDN"]
    end

    A --> D
    B --> D
    C --> D
    E --> D
    F --> D
    D --> G
    G --> H
    H --> I
```

## Technical Specifications

- **Zero Client Overhead Highlighting:** Code blocks are tokenized at build time via Shiki into CSS variables (`--shiki-light`, `--shiki-dark`), enabling instant dark/light switching without client-side highlighting libraries.
- **Pre-rendered Math:** Mathematical formulas are parsed into semantic MathML and HTML via KaTeX during build time.
- **Type-safe Internationalization:** Route-level multilingual dispatch (`/`, `/fr`, `/de`) with strict TypeScript dictionary validation.
- **Static Export Pipeline:** GitHub Actions builds and publishes the static export on pushes to main.

## Stack

- **Framework:** Next.js 16 (App Router, static HTML export)
- **Styling:** Tailwind CSS v4 (OKLCH color space)
- **Typography:** Newsreader, Geist and Geist Mono
- **Syntax Highlighting:** Shiki
- **Math Engine:** KaTeX
- **Icons:** React Icons and HugeIcons
- **Deployment:** GitHub Pages via GitHub Actions

## Development

```bash
npm install
npm run dev
```

Build static export to `./out`:

```bash
npm run build
```

## Adding a tool or demo

Add an entry to [src/data/lab.json](src/data/lab.json) in the order it should appear on `/lab`. Only `title`, `href` and `description` are required. Use an absolute HTTPS URL for an external site or a root-relative path for a local page. The copy button uses the same URL.

Optional `fr` and `de` descriptions fall back to English. Set `localized` to `true` only for Next.js routes that have French and German versions. Set `icon` to a WebP filename in `public/art` without the extension, or omit it for the computer icon.
