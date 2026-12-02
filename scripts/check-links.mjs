/* Checks every internal link and #anchor in the built site (dist/).
 * Run after `yarn build`. Exits with an error if any link is broken,
 * as the Docusaurus build did with onBrokenLinks: 'throw'. */
import {readFileSync, readdirSync, existsSync, statSync} from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const files = [];
(function walk (dir) {
    for (const name of readdirSync(dir)) {
        const p = path.join(dir, name);
        if (statSync(p).isDirectory()) { if (name !== 'pagefind' && name !== '_astro') walk(p); }
        else if (name.endsWith('.html')) files.push(p);
    }
})(DIST);

const ids = new Map();
const htmlOf = new Map();
for (const f of files) {
    const html = readFileSync(f, 'utf8');
    htmlOf.set(f, html);
    ids.set(f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])));
}

function resolve (url) {
    const clean = url.replace(/\/$/, '');
    for (const c of [path.join(DIST, clean, 'index.html'), path.join(DIST, `${clean}.html`), path.join(DIST, clean)])
        if (existsSync(c) && statSync(c).isFile()) return c;
    return null;
}

const broken = [];
for (const [f, html] of htmlOf) {
    if (/http-equiv="refresh"/.test(html)) continue;
    for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
        if (/^(https?:|mailto:|data:)/.test(href) || href.startsWith('/_astro/')) continue;
        const [p, hash] = href.split('#');
        const target = p === '' ? f : (p.startsWith('/') ? resolve(p) : resolve(path.join(path.dirname(f).slice(DIST.length), p)));
        const where = path.relative(DIST, f);
        if (!target) { broken.push(`${where}: ${href} (no such page)`); continue; }
        if (hash && target.endsWith('.html') && !ids.get(target)?.has(decodeURIComponent(hash)))
            broken.push(`${where}: ${href} (no such anchor)`);
    }
}

if (broken.length) {
    console.error(`${broken.length} broken link(s):\n` + [...new Set(broken)].join('\n'));
    process.exit(1);
}
console.log(`Checked ${files.length} pages: no broken links.`);
