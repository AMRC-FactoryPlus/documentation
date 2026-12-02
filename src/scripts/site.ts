/* Client behaviour for every page: theme switch, phone menu, search
 * dialog, "On this page" scroll spy, Mermaid diagrams and code copy. */

const root = document.documentElement;

/* ── Theme ─────────────────────────────────────────────────────────── */
document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('fp-theme', dark ? 'dark' : 'light');
    renderMermaid();
});

/* ── Phone menu ───────────────────────────────────────────────────── */
const menu = document.querySelector<HTMLDialogElement>('.fp-menu');
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
menuBtn?.addEventListener('click', () => {
    menu?.showModal();
    menuBtn.setAttribute('aria-expanded', 'true');
    menu?.querySelector<HTMLElement>('[aria-current="page"]')?.scrollIntoView({block: 'center'});
});
menu?.addEventListener('close', () => menuBtn?.setAttribute('aria-expanded', 'false'));
document.querySelector('[data-menu-close]')?.addEventListener('click', () => menu?.close());

/* ── Left nav: show the current page without a jump ───────────────── */
const navScroll = document.querySelector<HTMLElement>('[data-nav-scroll]');
const navCurrent = navScroll?.querySelector<HTMLElement>('[aria-current="page"]');
if (navScroll && navCurrent) {
    const top = navCurrent.offsetTop - navScroll.clientHeight / 2;
    if (top > 0) navScroll.scrollTop = top;
}

/* ── Search (Pagefind, built after astro build) ────────────────────── */
type PagefindResult = {data: () => Promise<{url: string; excerpt: string; meta: {title?: string}}>};
type Pagefind = {search: (q: string) => Promise<{results: PagefindResult[]}>; init?: () => Promise<void>};

const search = document.querySelector<HTMLDialogElement>('.fp-search');
const searchInput = search?.querySelector('input');
const searchList = search?.querySelector<HTMLUListElement>('.fp-search__results');
const searchEmpty = search?.querySelector<HTMLParagraphElement>('.fp-search__empty');
let pagefind: Pagefind | null = null;
let searchToken = 0;
let active = -1;

async function loadPagefind (): Promise<Pagefind | null> {
    if (pagefind) return pagefind;
    try {
        const url = '/pagefind/pagefind.js';
        pagefind = await import(/* @vite-ignore */ url);
        await pagefind!.init?.();
    } catch {
        pagefind = null;
    }
    return pagefind;
}

function openSearch () {
    if (!search || search.open) return;
    search.showModal();
    searchInput?.focus();
    searchInput?.select();
    void loadPagefind();
}

function setActive (n: number) {
    const items = [...(searchList?.querySelectorAll('a') ?? [])];
    if (!items.length) return;
    active = (n + items.length) % items.length;
    items.forEach((a, i) => a.setAttribute('aria-selected', String(i === active)));
    items[active].scrollIntoView({block: 'nearest'});
}

async function runSearch (q: string) {
    const token = ++searchToken;
    if (!searchList || !searchEmpty) return;
    if (!q.trim()) {
        searchList.innerHTML = '';
        searchEmpty.hidden = true;
        return;
    }
    const pf = await loadPagefind();
    if (token !== searchToken) return;
    if (!pf) {
        searchList.innerHTML = '';
        searchEmpty.hidden = false;
        searchEmpty.textContent = 'Search works on the built site. Run yarn build, then yarn preview.';
        return;
    }
    const {results} = await pf.search(q);
    const data = await Promise.all(results.slice(0, 8).map(r => r.data()));
    if (token !== searchToken) return;
    searchList.innerHTML = '';
    active = -1;
    for (const d of data) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = d.url.replace(/\.html$/, '').replace(/\/index$/, '/');
        a.setAttribute('role', 'option');
        const title = document.createElement('span');
        title.className = 'fp-search__title';
        title.textContent = d.meta.title ?? d.url;
        const excerpt = document.createElement('span');
        excerpt.className = 'fp-search__excerpt';
        excerpt.innerHTML = d.excerpt; /* Pagefind escapes the text and adds only <mark>. */
        a.append(title, excerpt);
        li.append(a);
        searchList.append(li);
    }
    searchEmpty.hidden = data.length > 0;
    searchEmpty.textContent = data.length ? '' : `Nothing in the framework matches “${q}”.`;
    if (data.length) setActive(0);
}

document.querySelectorAll('[data-search-open]').forEach(b => b.addEventListener('click', openSearch));
searchInput?.addEventListener('input', () => void runSearch(searchInput.value));
searchInput?.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    if (e.key === 'Enter') {
        const a = searchList?.querySelectorAll('a')[active];
        if (a) { e.preventDefault(); a.click(); }
    }
});
search?.addEventListener('click', e => { if (e.target === search) search.close(); });
document.addEventListener('keydown', e => {
    const typing = (e.target as HTMLElement)?.closest?.('input, textarea, [contenteditable]');
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        openSearch();
    }
});

/* ── "On this page" scroll spy ─────────────────────────────────────── */
const tocLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-toc] a')];
if (tocLinks.length) {
    const targets = tocLinks
        .map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))))
        .filter((el): el is HTMLElement => !!el);
    const update = () => {
        const line = 120;
        let current = 0;
        targets.forEach((el, i) => { if (el.getBoundingClientRect().top <= line) current = i; });
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = targets.length - 1;
        tocLinks.forEach((a, i) => a.toggleAttribute('aria-current', i === current));
        tocLinks[current]?.setAttribute('aria-current', 'location');
    };
    addEventListener('scroll', update, {passive: true});
    update();
}
document.querySelectorAll('.fp-toc-dropdown a').forEach(a =>
    a.addEventListener('click', () => a.closest('details')?.removeAttribute('open')));

/* ── Heading anchors and code copy ─────────────────────────────────── */
document.querySelectorAll<HTMLElement>('.fp-prose :is(h2, h3, h4)[id]').forEach(h => {
    const a = document.createElement('a');
    a.className = 'fp-anchor';
    a.href = `#${h.id}`;
    a.setAttribute('aria-label', `Link to ${h.textContent}`);
    a.textContent = '#';
    h.append(a);
});

document.querySelectorAll<HTMLPreElement>('.fp-prose pre.astro-code').forEach(pre => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fp-copy';
    btn.textContent = 'Copy';
    btn.addEventListener('click', async () => {
        await navigator.clipboard.writeText(pre.querySelector('code')?.innerText ?? '');
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1500);
    });
    const wrap = document.createElement('div');
    wrap.className = 'fp-code';
    pre.replaceWith(wrap);
    wrap.append(pre, btn);
});

/* ── Mermaid ───────────────────────────────────────────────────────── */
const diagrams = [...document.querySelectorAll<HTMLElement>('pre > code.language-mermaid')]
    .map(code => code.parentElement as HTMLElement);
diagrams.forEach(pre => { pre.dataset.source = pre.textContent ?? ''; pre.classList.add('fp-mermaid'); });

async function renderMermaid () {
    if (!diagrams.length) return;
    const {default: mermaid} = await import('mermaid');
    const dark = root.dataset.theme === 'dark';
    mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        fontFamily: 'Geist Variable, system-ui, sans-serif',
        themeVariables: dark ? {
            background: '#181C20', primaryColor: '#1E2630', primaryTextColor: '#ECEAE5',
            primaryBorderColor: '#7FA3F0', lineColor: '#9A968E', secondaryColor: '#232A31',
            tertiaryColor: '#181C20', clusterBkg: '#1B2026', clusterBorder: '#363C43',
            edgeLabelBackground: '#181C20', noteBkgColor: '#232A31', noteTextColor: '#ECEAE5',
            actorBkg: '#1E2630', actorBorder: '#7FA3F0', actorTextColor: '#ECEAE5',
            signalColor: '#C9C5BD', signalTextColor: '#ECEAE5', labelBoxBkgColor: '#1E2630',
        } : {
            background: '#FFFFFF', primaryColor: '#EAF0FC', primaryTextColor: '#131E29',
            primaryBorderColor: '#3B6FD8', lineColor: '#5E5A53', secondaryColor: '#F3F1EC',
            tertiaryColor: '#FFFFFF', clusterBkg: '#FDFCFA', clusterBorder: '#DCD6CB',
            edgeLabelBackground: '#FFFFFF', noteBkgColor: '#F3F1EC', noteTextColor: '#131E29',
            actorBkg: '#EAF0FC', actorBorder: '#3B6FD8', actorTextColor: '#131E29',
            signalColor: '#3D3A35', signalTextColor: '#131E29', labelBoxBkgColor: '#EAF0FC',
        },
    });
    for (const [i, pre] of diagrams.entries()) {
        const {svg} = await mermaid.render(`fp-mermaid-${i}-${Date.now()}`, pre.dataset.source ?? '');
        pre.innerHTML = svg;
        pre.classList.add('is-rendered');
    }
}
void renderMermaid();
