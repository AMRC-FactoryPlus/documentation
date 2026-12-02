/* Old URLs from earlier versions of the site, kept working so that
 * existing links land on the page that now covers the same ground. */
const OLD_IMPLEMENTATION_PAGES = [
    '/docs/framework-components/central/cluster-manager',
    '/docs/framework-components/central/git',
    '/docs/framework-components/central/monitor',
    '/docs/framework-components/edge/edge-sync',
    '/docs/framework-components/edge/flux',
    '/docs/framework-components/edge/sealed-secrets',
    '/docs/framework-components/edge/monitor',
];

const list = [
    ['/docs/preface', '/docs/'],
    ['/docs/introduction', '/docs/principles'],
    ['/docs/overview', '/docs/principles'],
    ['/docs/schemas', '/docs/data/schemas'],
    ['/docs/framework-components/component-overview', '/docs/architecture'],
    ['/docs/framework-components/specification', '/docs/services/specification'],
    ['/docs/framework-components/central/identity', '/docs/identity/principals'],
    ['/docs/framework-components/central/authorisation', '/docs/identity/authorisation'],
    ['/docs/framework-components/central/configuration-store', '/docs/services/configuration-store'],
    ['/docs/framework-components/central/directory', '/docs/services/directory'],
    ['/docs/framework-components/central/commands', '/docs/services/command-escalation'],
    ['/docs/framework-components/central/mqtt', '/docs/services/mqtt'],
    ['/docs/framework-components/central/uns', '/docs/data/uns'],
    ['/docs/framework-components/central/manager', '/docs/edge/edge-agent'],
    ['/docs/framework-components/central/data-warehouse', '/docs/services/historian'],
    ['/docs/framework-components/edge/edge-agent', '/docs/edge/edge-agent'],
    ...OLD_IMPLEMENTATION_PAGES.map(from => [from, '/docs/implementations']),
];

export const redirects = Object.fromEntries(list);
