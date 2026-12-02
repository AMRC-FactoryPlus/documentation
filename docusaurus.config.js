// @ts-check

const {themes: prismThemes} = require('prism-react-renderer');

const ACS_REPO = 'https://github.com/AMRC-FactoryPlus/amrc-connectivity-stack';

/* Old URLs from the previous version of the site, kept working so that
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

const redirects = [
    {from: '/docs/preface', to: '/docs/'},
    {from: '/docs/introduction', to: '/docs/principles'},
    {from: '/docs/overview', to: '/docs/principles'},
    {from: '/docs/schemas', to: '/docs/data/schemas'},
    {from: '/docs/framework-components/component-overview', to: '/docs/architecture'},
    {from: '/docs/framework-components/specification', to: '/docs/services/specification'},
    {from: '/docs/framework-components/central/identity', to: '/docs/identity/principals'},
    {from: '/docs/framework-components/central/authorisation', to: '/docs/identity/authorisation'},
    {from: '/docs/framework-components/central/configuration-store', to: '/docs/services/configuration-store'},
    {from: '/docs/framework-components/central/directory', to: '/docs/services/directory'},
    {from: '/docs/framework-components/central/commands', to: '/docs/services/command-escalation'},
    {from: '/docs/framework-components/central/mqtt', to: '/docs/services/mqtt'},
    {from: '/docs/framework-components/central/uns', to: '/docs/data/uns'},
    {from: '/docs/framework-components/central/manager', to: '/docs/edge/edge-agent'},
    {from: '/docs/framework-components/central/data-warehouse', to: '/docs/services/historian'},
    {from: '/docs/framework-components/edge/edge-agent', to: '/docs/edge/edge-agent'},
    ...OLD_IMPLEMENTATION_PAGES.map(from => ({from, to: '/docs/implementations'})),
];

/** @type {import('@docusaurus/types').Config} */
const config = {
    title: 'Factory+',
    tagline: 'An open framework for sharing manufacturing data, with conventions and service interfaces that any implementation can follow.',
    favicon: 'img/favicon.png',

    url: 'https://factoryplus.app.amrc.co.uk',
    baseUrl: '/',

    organizationName: 'AMRC-FactoryPlus',
    projectName: 'documentation',

    onBrokenLinks: 'throw',
    onBrokenAnchors: 'warn',

    markdown: {
        mermaid: true,
        hooks: {
            onBrokenMarkdownLinks: 'warn',
        },
    },

    i18n: {
        defaultLocale: 'en',
        locales: ['en'],
    },

    clientModules: [require.resolve('./src/client-modules/d3-transition.js')],

    themes: [
        '@docusaurus/theme-mermaid',
        [
            require.resolve('@easyops-cn/docusaurus-search-local'),
            /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
            ({
                hashed: true,
                language: ['en'],
                indexBlog: false,
                indexPages: false,
                docsRouteBasePath: ['/docs'],
            }),
        ],
    ],

    presets: [
        [
            'classic',
            /** @type {import('@docusaurus/preset-classic').Options} */
            ({
                docs: {
                    routeBasePath: 'docs',
                    sidebarPath: require.resolve('./sidebars.js'),
                    editUrl: 'https://github.com/AMRC-FactoryPlus/documentation/tree/main/',
                },
                blog: false,
                theme: {
                    customCss: require.resolve('./src/css/custom.css'),
                },
            }),
        ],
    ],

    plugins: [
        ['@docusaurus/plugin-client-redirects', {redirects}],
        function tailwindPlugin () {
            return {
                name: 'docusaurus-tailwindcss',
                configurePostCss (postcssOptions) {
                    postcssOptions.plugins.push(require('tailwindcss'));
                    postcssOptions.plugins.push(require('autoprefixer'));
                    return postcssOptions;
                },
            };
        },
    ],

    themeConfig:
        /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
        ({
            mermaid: {
                theme: {light: 'neutral', dark: 'dark'},
            },
            navbar: {
                logo: {
                    alt: 'AMRC Logo',
                    src: 'img/logo.png',
                },
                items: [
                    {
                        type: 'docSidebar',
                        sidebarId: 'framework',
                        label: 'Framework',
                        position: 'left',
                    },
                    /* Plain links rather than 'doc' items: a 'doc' item shows
                     * as active on every page of its sidebar, and all our
                     * pages share one sidebar. */
                    {
                        to: '/docs/services/specification',
                        label: 'Specification',
                        position: 'left',
                    },
                    {
                        to: '/docs/glossary',
                        label: 'Glossary',
                        position: 'left',
                    },
                    {
                        href: ACS_REPO,
                        label: 'AMRC Connectivity Stack',
                        position: 'right',
                    },
                ],
            },
            footer: {
                logo: {
                    alt: 'AMRC Logo',
                    src: 'img/logo.png',
                    href: 'https://amrc.co.uk',
                    height: 40,
                },
                links: [
                    {
                        title: 'The Team',
                        items: [
                            {
                                label: 'Alex Godbehere',
                                href: 'https://www.linkedin.com/in/alex-godbehere',
                            },
                            {
                                label: 'Arturs Grigals',
                                href: 'https://www.linkedin.com/in/grigals/',
                            },
                            {
                                label: 'Jon Hall',
                                href: 'https://www.linkedin.com/in/jon-adam-hall/',
                            },
                            {
                                label: 'Ben Morrow',
                                href: 'mailto:factoryplus@amrc.co.uk',
                            },
                        ],
                    },
                    {
                        title: 'Factory+',
                        items: [
                            {
                                label: 'Framework',
                                to: '/docs/',
                            },
                            {
                                label: 'Specification',
                                to: '/docs/services/specification',
                            },
                            {
                                label: 'AMRC Connectivity Stack',
                                href: ACS_REPO,
                            },
                        ],
                    },
                    {
                        title: 'The AMRC',
                        items: [
                            {
                                label: 'Website',
                                href: 'https://amrc.co.uk',
                            },
                            {
                                label: 'Twitter',
                                href: 'https://twitter.com/TheAMRC',
                            },
                        ],
                    },
                ],
                copyright: `Copyright © ${new Date().getFullYear()} University of Sheffield AMRC. Released under the MIT licence.`,
            },
            prism: {
                theme: prismThemes.github,
                darkTheme: prismThemes.dracula,
                additionalLanguages: ['bash', 'http', 'protobuf'],
            },
        }),
};

module.exports = config;
