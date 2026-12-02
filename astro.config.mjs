// @ts-check
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import remarkDirective from 'remark-directive';
import {remarkAdmonitions} from './src/plugins/remark-admonitions.mjs';
import {remarkDocLinks} from './src/plugins/remark-doc-links.mjs';
import {rehypeTableWrap} from './src/plugins/rehype-table-wrap.mjs';
import {redirects} from './src/redirects.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const shim = name => fileURLToPath(new URL(`./src/shims/${name}`, import.meta.url));

export default defineConfig({
    site: 'https://factoryplus.app.amrc.co.uk',
    trailingSlash: 'ignore',
    redirects,
    integrations: [mdx(), react()],
    markdown: {
        remarkPlugins: [remarkDirective, remarkAdmonitions, remarkDocLinks],
        rehypePlugins: [rehypeTableWrap],
        syntaxHighlight: {type: 'shiki', excludeLangs: ['mermaid']},
        shikiConfig: {
            themes: {light: 'github-light', dark: 'github-dark-dimmed'},
            defaultColor: false,
        },
    },
    vite: {
        resolve: {
            alias: {
                /* The pages in docs/ were written for Docusaurus. These aliases
                 * keep their imports working without changing the pages. */
                '@site': root.replace(/\/$/, ''),
                '@docusaurus/useBaseUrl': shim('useBaseUrl.js'),
                '@docusaurus/Link': shim('Link.jsx'),
                '@docusaurus/router': shim('router.js'),
            },
        },
    },
});
