import path from 'node:path';
import {visit} from 'unist-util-visit';

const DOCS = path.resolve('docs');

/* Docusaurus lets a page link to another by its file (../data/uns.mdx).
 * This turns those links into the URL the page is served at. */
export function remarkDocLinks () {
    return (tree, file) => {
        const from = file.path ? path.dirname(file.path) : DOCS;
        visit(tree, 'link', node => {
            /* pathname:///spec/x.yaml is Docusaurus for "a plain file, not a page". */
            if (node.url.startsWith('pathname://')) {
                node.url = node.url.slice('pathname://'.length);
                return;
            }
            const m = /^([^:#?]+)\.mdx(#.*)?$/.exec(node.url);
            if (!m || node.url.startsWith('/')) return;
            const target = path.relative(DOCS, path.resolve(from, m[1]));
            const slug = target === 'index' ? '' : target.split(path.sep).join('/');
            node.url = `/docs/${slug}${m[2] ?? ''}`;
        });
    };
}
