import React from 'react';
import {StatusBadge} from './StatusBadge';

/* Helpers and building blocks for rendering OpenAPI 3.0 and 3.1
 * documents. Every function that reads the document goes through
 * `deref`, so a $ref can appear anywhere a value is expected. */

const MAX_DEPTH = 4;

/* Follow a local JSON pointer such as #/components/schemas/uuid. */
function pointer (spec, ref) {
    if (typeof ref !== 'string' || !ref.startsWith('#/')) return undefined;
    return ref.slice(2).split('/')
        .map(p => decodeURIComponent(p).replace(/~1/g, '/').replace(/~0/g, '~'))
        .reduce((node, key) => node?.[key], spec);
}

/* Resolve a node that may be a $ref. Returns the target merged with
 * any sibling keys (OpenAPI 3.1 allows description and summary next to
 * a $ref), and the name of the last component the chain went through. */
export function deref (spec, node) {
    let name;
    const seen = new Set();
    let out = node;
    while (out && typeof out === 'object' && typeof out.$ref === 'string') {
        const ref = out.$ref;
        if (seen.has(ref)) break;
        seen.add(ref);
        const target = pointer(spec, ref);
        if (target === undefined) return {node: {...out, unresolved: ref}, name: ref};
        name = ref.split('/').pop();
        const {$ref, ...siblings} = out;
        out = {...target, ...siblings};
    }
    return {node: out, name};
}

/* A short, readable label for a schema's type. */
export function schemaLabel (spec, raw, depth = 0) {
    if (raw === undefined || raw === null) return '';
    if (raw === true) return 'any';
    if (raw === false) return 'never';
    if (depth > MAX_DEPTH) return '…';

    const {node: s, name} = deref(spec, raw);
    if (name) return name;
    if (s.unresolved) return s.unresolved;

    const sub = list => list.map(x => schemaLabel(spec, x, depth + 1));

    if (s.oneOf) return sub(s.oneOf).join(' | ');
    if (s.anyOf) return sub(s.anyOf).join(' | ');
    if (s.allOf) return sub(s.allOf).join(' & ');
    if ('const' in s) return JSON.stringify(s.const);
    if (s.enum) return s.enum.map(v => JSON.stringify(v)).join(' | ');

    const types = Array.isArray(s.type) ? s.type : (s.type ? [s.type] : []);
    if (s.nullable) types.push('null');

    const one = t => {
        if (t === 'array') {
            const items = s.items ? schemaLabel(spec, s.items, depth + 1) : 'any';
            return `array of ${items}`;
        }
        if (t === 'object' && s.additionalProperties && typeof s.additionalProperties === 'object'
                && !s.properties) {
            return `map of ${schemaLabel(spec, s.additionalProperties, depth + 1)}`;
        }
        return s.format ? `${t} (${s.format})` : t;
    };

    if (types.length) return types.map(one).join(' | ');
    if (s.properties) return 'object';
    if (s.items) return one('array');
    return 'any';
}

function inline (str, pk = 'i') {
    const parts = [];
    const re = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;
    let last = 0, m, i = 0;
    while ((m = re.exec(str)) !== null) {
        if (m.index > last) parts.push(str.slice(last, m.index));
        if (m[1] !== undefined)
            parts.push(<code key={`${pk}-${i++}`}>{m[1]}</code>);
        else
            parts.push(<a key={`${pk}-${i++}`} href={m[3]}>{m[2]}</a>);
        last = re.lastIndex;
    }
    if (last < str.length) parts.push(str.slice(last));
    return parts;
}

/* One line of text with `code` spans and [links](url). */
export function Inline ({children}) {
    if (typeof children !== 'string') return children ?? null;
    return <>{inline(children)}</>;
}

/* Plain text with paragraphs, `code` spans and [links](url). OpenAPI
 * descriptions are CommonMark, and this covers what our specs use. */
export function Text ({children, className}) {
    if (typeof children !== 'string' || !children.trim()) return null;

    const paras = children.trim().split(/\n\s*\n/);
    return <div className={className}>
        {paras.map((p, i) => <p key={i} className="mb-2 last:mb-0">{inline(p.replace(/\s*\n\s*/g, ' '), i)}</p>)}
    </div>;
}

/* ---- Building blocks -------------------------------------------------- */

export const RestRequest = ({type, url, summary, description, deprecated}) => (
    <div className="flex flex-col flex-1 mb-3">
        <div className="text-brand flex flex-wrap items-center">
            <div className="bg-brand-90 dark:bg-brand-20 dark:text-brand text-white px-2 py-1 font-bold tracking-wide uppercase">{type}</div>
            <div className={'bg-brand-70 dark:bg-brand-30 text-white dark:text-brand px-2 py-1 font-bold break-all'
                + (deprecated ? ' line-through' : '')}>{url}</div>
            {deprecated && <span className="ml-2"><StatusBadge status="deprecated"/></span>}
        </div>
        {summary && <div className="text-brand bg-brand-10 dark:text-white dark:bg-brand-90 px-4 py-1 font-bold"><Inline>{summary}</Inline></div>}
        {description && <Text className="text-brand bg-brand-10 dark:bg-brand-90 dark:text-white px-4 py-3">{description}</Text>}
    </div>
);

function Section ({title, children}) {
    return <div className="flex flex-col mb-3">
        <div className="text-brand dark:text-white font-bold tracking-wide uppercase text-sm mb-1">{title}</div>
        {children}
    </div>;
}

/* A table whose rows are [name, ...cells]. */
function Table ({head, rows}) {
    return <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse m-0 table">
            <thead>
                <tr className="bg-brand-10 dark:bg-brand-90">
                    {head.map(h => <th key={h} className="text-left p-2 font-bold border-0">{h}</th>)}
                </tr>
            </thead>
            <tbody>
                {rows.map((row, i) => <tr key={i} className="border-0 even:bg-brand-3 odd:bg-brand-5 dark:even:bg-brand-80 dark:odd:bg-brand-70">
                    {row.map((cell, j) => <td key={j} className="p-2 align-top border-0">{cell}</td>)}
                </tr>)}
            </tbody>
        </table>
    </div>;
}

const Required = ({required}) => required ? 'Yes' : 'No';

function NameCell ({name, deprecated}) {
    return <span className="inline-flex flex-wrap items-center gap-1">
        <code>{name}</code>
        <StatusBadge status={deprecated ? 'deprecated' : 'current'}/>
    </span>;
}

export const RestParameters = ({spec, details}) => {
    if (!details?.length) return null;
    const rows = details.map(raw => {
        const {node: p} = deref(spec, raw);
        return [
            <NameCell name={p.name} deprecated={p.deprecated}/>,
            p.in,
            <Required required={p.required || p.in === 'path'}/>,
            <code>{schemaLabel(spec, p.schema ?? Object.values(p.content ?? {})[0]?.schema)}</code>,
            <Text>{p.description}</Text>,
        ];
    });
    return <Section title="Parameters">
        <Table head={['Name', 'In', 'Required', 'Type', 'Description']} rows={rows}/>
    </Section>;
};

/* Properties of an object schema, nested in <details> for sub-objects. */
function SchemaProperties ({spec, schema, depth = 0}) {
    if (depth > MAX_DEPTH) return null;
    const {node: s} = deref(spec, schema);

    const merged = {properties: {...(s.properties ?? {})}, required: [...(s.required ?? [])]};
    for (const part of s.allOf ?? []) {
        const {node: p} = deref(spec, part);
        Object.assign(merged.properties, p.properties ?? {});
        merged.required.push(...(p.required ?? []));
    }
    if (s.type === 'array' || s.items) {
        return s.items ? <SchemaProperties spec={spec} schema={s.items} depth={depth + 1}/> : null;
    }

    const entries = Object.entries(merged.properties);
    if (!entries.length) return null;

    return <ul className="list-none pl-3 my-1 border-0 border-l-2 border-solid border-brand-20 dark:border-brand-70">
        {entries.map(([name, raw]) => {
            const {node: p} = deref(spec, raw);
            const child = <SchemaProperties spec={spec} schema={raw} depth={depth + 1}/>;
            const hasChild = (p.properties || p.allOf || (p.items && deref(spec, p.items).node.properties));
            return <li key={name} className="my-1">
                <code>{name}</code>
                {merged.required.includes(name) && <span className="text-xs font-bold ml-1">required</span>}
                <span className="text-brand-60 dark:text-brand-30 ml-2 text-sm">{schemaLabel(spec, raw)}</span>
                {p.deprecated && <span className="ml-2"><StatusBadge status="deprecated"/></span>}
                {p.description && <Text className="text-sm text-brand-80 dark:text-brand-20">{p.description}</Text>}
                {hasChild && <details className="my-1 text-sm">
                    <summary className="cursor-pointer">Fields</summary>
                    {child}
                </details>}
            </li>;
        })}
    </ul>;
}

function Content ({spec, content}) {
    if (!content) return null;
    return Object.entries(content).map(([type, media]) => {
        const label = schemaLabel(spec, media?.schema);
        return <div key={type} className="text-sm my-1">
            <code>{type}</code>
            {label && <span className="ml-2">{label}</span>}
            {media?.schema && <SchemaProperties spec={spec} schema={media.schema}/>}
        </div>;
    });
}

export const RestRequestBody = ({spec, body}) => {
    if (!body) return null;
    const {node: b} = deref(spec, body);
    return <Section title={`Request body${b.required ? ' (required)' : ''}`}>
        <div className="bg-brand-5 dark:bg-brand-90 p-2">
            <Text className="text-sm">{b.description}</Text>
            <Content spec={spec} content={b.content}/>
        </div>
    </Section>;
};

function Headers ({spec, headers}) {
    const entries = Object.entries(headers ?? {});
    if (!entries.length) return null;
    const rows = entries.map(([name, raw]) => {
        const {node: h} = deref(spec, raw);
        return [
            <NameCell name={name} deprecated={h.deprecated}/>,
            <Required required={h.required}/>,
            <code>{schemaLabel(spec, h.schema)}</code>,
            <Text>{h.description}</Text>,
        ];
    });
    return <div className="mt-2">
        <div className="text-xs font-bold uppercase tracking-wide mb-1">Response headers</div>
        <Table head={['Header', 'Required', 'Type', 'Description']} rows={rows}/>
    </div>;
}

export const RestResponses = ({spec, responses}) => {
    const entries = Object.entries(responses ?? {});
    if (!entries.length) return null;
    return <Section title="Responses">
        {entries.map(([code, raw]) => {
            const {node: r} = deref(spec, raw);
            return <div key={code} className="flex flex-col sm:flex-row mb-2 bg-brand-5 dark:bg-brand-90">
                <div className="px-3 py-2 font-bold bg-brand-30 dark:bg-brand-80 text-white sm:w-20 shrink-0">{code}</div>
                <div className="px-3 py-2 flex-1 min-w-0 dark:text-white">
                    <Text className="text-sm">{r.description}</Text>
                    <Headers spec={spec} headers={r.headers}/>
                    <Content spec={spec} content={r.content}/>
                </div>
            </div>;
        })}
    </Section>;
};

/* Older single-line response marker, kept for pages that use it directly. */
export const RestResponse = ({returns}) => (
    <div className="flex mb-4">
        <div className="flex items-start justify-between bg-brand-5 text-brand">
            <div className="px-2 py-1 font-bold tracking-wide uppercase bg-brand-30 dark:bg-brand-80 text-white">Returns</div>
            <div className="px-2 py-1 dark:text-white">{returns}</div>
        </div>
    </div>
);

/* Describe the security requirements that apply to an operation.
 * `requirements` is the operation's own list, or the document's. */
export const RestSecurity = ({spec, requirements}) => {
    if (!requirements) return null;

    const schemes = spec?.components?.securitySchemes ?? {};
    const describe = name => {
        const {node: s} = deref(spec, schemes[name] ?? {});
        if (s.type === 'http' && s.scheme) {
            const scheme = s.scheme.toLowerCase();
            if (scheme === 'basic') return 'HTTP Basic';
            if (scheme === 'bearer') return 'Bearer token';
            if (scheme === 'negotiate') return 'Negotiate (Kerberos)';
            return `HTTP ${s.scheme}`;
        }
        if (s.type === 'apiKey') return `API key in ${s.in} ${s.name}`;
        if (s.type === 'oauth2') return 'OAuth 2';
        if (s.type === 'openIdConnect') return 'OpenID Connect';
        if (s.type === 'mutualTLS') return 'Mutual TLS';
        return name;
    };

    const options = requirements.map(req => Object.keys(req ?? {}));
    const anonymous = options.length === 0 || options.some(o => o.length === 0);
    const named = options.filter(o => o.length > 0)
        .map(o => o.map(describe).join(' and '));

    let text;
    if (!named.length) text = 'None. Anyone can call this operation.';
    else {
        text = named.length === 1 ? named[0] : `Any one of: ${named.join(', ')}`;
        if (anonymous) text += ', or none';
    }

    return <div className="text-sm mb-3">
        <span className="font-bold uppercase tracking-wide">Authentication: </span>
        <span>{text}</span>
    </div>;
};

/* Merge path-level parameters into an operation's own. An operation's
 * parameter overrides a path parameter with the same name and location. */
export function mergeParameters (spec, pathParams = [], opParams = []) {
    const key = raw => {
        const {node: p} = deref(spec, raw);
        return `${p.in}:${p.name}`;
    };
    const own = new Set(opParams.map(key));
    return [...pathParams.filter(p => !own.has(key(p))), ...opParams];
}
