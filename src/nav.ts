import {getCollection, type CollectionEntry} from 'astro:content';

/* The left nav, in reading order. Previous and Next follow this order.
 * Labels come from each page's sidebar_label. */
const GROUPS: {name: string | null; pages: string[]}[] = [
    {name: null, pages: ['index', 'principles', 'architecture', 'implementations']},
    {name: 'Identity and access', pages: ['identity/principals', 'identity/authentication', 'identity/authorisation']},
    {name: 'Data model', pages: [
        'data/object-model', 'data/sparkplug', 'data/schemas', 'data/uns',
        'data/isa95', 'data/engineering-units', 'data/alerts-and-links',
    ]},
    {name: 'Edge', pages: ['edge/edge-agent', 'edge/driver-protocol', 'edge/device-discovery']},
    {name: 'Services', pages: [
        'services/specification', 'services/notify', 'services/directory',
        'services/configuration-store', 'services/auth', 'services/command-escalation',
        'services/mqtt', 'services/historian', 'services/files',
        'services/data-access', 'services/i3x',
    ]},
    {name: 'Reference', pages: ['reference/well-known-uuids', 'glossary']},
];

export type NavPage = {id: string; href: string; label: string; title: string; group: string | null};
export type NavGroup = {name: string | null; pages: NavPage[]};

export const hrefFor = (id: string) => id === 'index' ? '/docs/' : `/docs/${id}`;

export async function loadNav (): Promise<{groups: NavGroup[]; flat: NavPage[]; entries: CollectionEntry<'docs'>[]}> {
    const entries = await getCollection('docs');
    const byId = new Map(entries.map(e => [e.id, e]));
    const groups = GROUPS.map(g => ({
        name: g.name,
        pages: g.pages.map(id => {
            const e = byId.get(id);
            if (!e) throw new Error(`nav.ts lists ${id}, but docs/${id}.mdx does not exist`);
            return {id, href: hrefFor(id), label: e.data.sidebar_label ?? e.data.title, title: e.data.title, group: g.name};
        }),
    }));
    const flat = groups.flatMap(g => g.pages);
    const missing = entries.filter(e => !flat.some(p => p.id === e.id));
    if (missing.length) throw new Error(`Pages missing from nav.ts: ${missing.map(e => e.id).join(', ')}`);
    return {groups, flat, entries};
}
