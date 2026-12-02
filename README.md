# Factory+ documentation

This folder holds the documentation site for the Factory+ framework, which is published at [factoryplus.app.amrc.co.uk](https://factoryplus.app.amrc.co.uk). The site describes the framework itself: its services, data conventions, identity model and edge protocols. The AMRC Connectivity Stack (ACS), which implements the framework, keeps its own installation and operation guides in the repository's top-level `docs` folder.

The site is built with [Astro](https://astro.build) as a static site. The pages are MDX files in `docs`, the service API specifications are OpenAPI files in `public/spec`, and the React components the pages use are in `src/components`. The pages were written for Docusaurus, so the build keeps Docusaurus syntax working: admonitions such as `:::note[In ACS]`, links to other pages by file name such as `../data/uns.mdx`, and the `@site/...` and `@docusaurus/...` imports.

The rest of the site lives in `src`:

- `src/pages/index.astro` is the welcome page, with the system map and the "I'm technical" switch.
- `src/pages/docs/[...slug].astro` lays out every framework page, with the left nav, "On this page" and the Previous and Next links.
- `src/nav.ts` sets the order of the left nav. A new page in `docs` has to be added there, and the build stops with an error if one is missing.
- `src/styles/site.css` holds every style, with the light and dark colours at the top.

## Running the site locally

You need Node.js 22 or later and Yarn. From this folder, install the dependencies:

```bash
yarn install
```

Then start the development server, which serves the site at http://localhost:4321 and reloads pages as you edit them:

```bash
yarn dev
```

Search only works on a built site, because its index is made after the build. To build the static site into the `dist` folder, as the Docker image does, run:

```bash
yarn build
```

The build makes the search index with [Pagefind](https://pagefind.app) and then checks every internal link and anchor, so it fails on a broken link between pages. Run it before you open a pull request. To serve the built site, run:

```bash
yarn preview
```

## Docker image

The `Dockerfile` builds the site and serves the `dist` folder on port 80 with nginx, using `nginx.conf`.
