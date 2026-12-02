import {visit} from 'unist-util-visit';

/* Docusaurus admonitions (:::note[Title] … :::) as <aside> callouts.
 * remark-directive also reads ":word" in prose as a directive, so any
 * text or leaf directive is turned back into the text it came from. */
const KINDS = new Set(['note', 'info', 'tip', 'warning', 'caution', 'danger']);
const DEFAULT_TITLES = {
    note: 'Note', info: 'Info', tip: 'Tip', warning: 'Warning', caution: 'Caution', danger: 'Danger',
};

function asText (node) {
    const label = node.children?.length ? null : '';
    const attrs = node.attributes && Object.keys(node.attributes).length
        ? '{' + Object.entries(node.attributes).map(([k, v]) => v ? `${k}="${v}"` : k).join(' ') + '}'
        : '';
    const prefix = node.type === 'leafDirective' ? '::' : ':';
    if (label === '') return [{type: 'text', value: `${prefix}${node.name}${attrs}`}];
    return [
        {type: 'text', value: `${prefix}${node.name}[`},
        ...node.children,
        {type: 'text', value: `]${attrs}`},
    ];
}

export function remarkAdmonitions () {
    return tree => {
        visit(tree, (node, index, parent) => {
            if (!parent || index === undefined) return;
            if (node.type === 'textDirective' || node.type === 'leafDirective') {
                const replacement = asText(node);
                if (node.type === 'leafDirective')
                    parent.children.splice(index, 1, {type: 'paragraph', children: replacement});
                else
                    parent.children.splice(index, 1, ...replacement);
                return index;
            }
            if (node.type !== 'containerDirective') return;
            const kind = KINDS.has(node.name) ? node.name : 'note';

            let title = DEFAULT_TITLES[kind];
            const first = node.children[0];
            let titleChildren = [{type: 'text', value: title}];
            if (first?.data?.directiveLabel) {
                titleChildren = first.children;
                node.children.shift();
            }

            node.data = {
                hName: 'aside',
                hProperties: {className: ['fp-callout', `fp-callout--${kind}`]},
            };
            node.children.unshift({
                type: 'paragraph',
                data: {hName: 'p', hProperties: {className: ['fp-callout__title']}},
                children: titleChildren,
            });
        });
    };
}
