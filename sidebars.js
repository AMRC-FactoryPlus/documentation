// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
    framework: [
        'index',
        'principles',
        'architecture',
        'implementations',
        {
            type: 'category',
            label: 'Identity and access',
            collapsed: false,
            items: [
                'identity/principals',
                'identity/authentication',
                'identity/authorisation',
            ],
        },
        {
            type: 'category',
            label: 'Data model',
            collapsed: false,
            items: [
                'data/object-model',
                'data/sparkplug',
                'data/schemas',
                'data/uns',
                'data/isa95',
                'data/engineering-units',
                'data/alerts-and-links',
            ],
        },
        {
            type: 'category',
            label: 'Edge',
            collapsed: false,
            items: [
                'edge/edge-agent',
                'edge/driver-protocol',
                'edge/device-discovery',
            ],
        },
        {
            type: 'category',
            label: 'Services',
            collapsed: false,
            items: [
                'services/specification',
                'services/notify',
                'services/directory',
                'services/configuration-store',
                'services/auth',
                'services/command-escalation',
                'services/mqtt',
                'services/historian',
                'services/files',
                'services/data-access',
                'services/i3x',
            ],
        },
        {
            type: 'category',
            label: 'Reference',
            collapsed: false,
            items: [
                'reference/well-known-uuids',
                'glossary',
            ],
        },
    ],
};

module.exports = sidebars;
