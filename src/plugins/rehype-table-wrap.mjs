/* Wraps every Markdown table in a scroll box, so a wide table scrolls
 * sideways on small screens while the table itself fills the width. */
import {visit, SKIP} from 'unist-util-visit';

export function rehypeTableWrap () {
    return tree => {
        visit(tree, 'element', (node, index, parent) => {
            if (node.tagName !== 'table' || !parent || index == null) return;
            if (parent.type === 'element' && parent.properties?.className?.includes?.('fp-table')) return;
            parent.children[index] = {
                type: 'element', tagName: 'div',
                properties: {className: ['fp-table']},
                children: [node],
            };
            return SKIP;
        });
    };
}
