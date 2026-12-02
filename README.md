# Factory+ documentation

This folder holds the documentation site for the Factory+ framework, which is published at [factoryplus.app.amrc.co.uk](https://factoryplus.app.amrc.co.uk). The site describes the framework itself: its services, data conventions, identity model and edge protocols. The AMRC Connectivity Stack (ACS), which implements the framework, keeps its own installation and operation guides in the repository's top-level `docs` folder.

The site is built with [Docusaurus 3](https://docusaurus.io). The pages are MDX files in `docs`, the service API specifications are OpenAPI files in `static/spec`, and the React components the pages use are in `src/components`.

## Running the site locally

You need Node.js 20 or later and Yarn. From this folder, install the dependencies:

```bash
yarn install
```

Then start the development server, which serves the site at http://localhost:3000 and reloads pages as you edit them:

```bash
yarn start
```

To build the static site into the `build` folder, as the Docker image does, run:

```bash
yarn build
```

The build fails on a broken link between pages, so run it before you open a pull request.

## Docker image

The `Dockerfile` builds the site and serves it on port 80 with `docusaurus serve`.
