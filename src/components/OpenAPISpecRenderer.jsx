import React from 'react';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {load as loadYaml} from 'js-yaml';
import {OpenAPISpec} from './OpenAPISpec';
import {
    RestParameters, RestRequest, RestRequestBody, RestResponses,
    RestSecurity, Text, Inline, deref, mergeParameters,
} from './RestUtils';

const METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace'];

function Operation ({spec, server, path, method, op, pathItem}) {
    const params = mergeParameters(spec, pathItem.parameters ?? [], op.parameters ?? []);
    const security = op.security ?? spec.security;

    return <div className="fp-api__op">
        <RestRequest
            type={method}
            url={server + path}
            summary={op.summary}
            description={op.description}
            deprecated={op.deprecated}/>
        <div className="fp-api__op-body">
            <RestSecurity spec={spec} requirements={security}/>
            <RestParameters spec={spec} details={params}/>
            <RestRequestBody spec={spec} body={op.requestBody}/>
            <RestResponses spec={spec} responses={op.responses}/>
        </div>
    </div>;
}

function PathItem ({spec, server, path, raw}) {
    const {node: item} = deref(spec, raw);
    const ops = METHODS.filter(m => item[m]);

    return <div className="fp-api__path">
        {(item.summary || item.description) && <div className="fp-api__path-head">
            {item.summary && <div className="fp-api__path-summary"><code>{path}</code> <Inline>{item.summary}</Inline></div>}
            <Text>{item.description}</Text>
        </div>}
        {ops.map(m => <Operation
            key={m} spec={spec} server={server} path={path}
            method={m} op={item[m]} pathItem={item}/>)}
    </div>;
}

/* Fetches an OpenAPI 3.0 or 3.1 YAML (or JSON) document and renders
 * every operation in it. The document loads in the browser, so the
 * static build shows the loading state until the page hydrates. */
/* Reads an OpenAPI 3.0 or 3.1 YAML (or JSON) document from public/ when
 * the site is built and renders every operation in it, so the page is
 * complete without JavaScript and the operations are searchable. */
const OpenAPISpecRenderer = ({url, text}) => {
    let spec, error;
    try {
        const parsed = loadYaml(readFileSync(path.join(process.cwd(), 'public', url), 'utf8'));
        if (!parsed || typeof parsed !== 'object' || !parsed.paths)
            throw new Error('not an OpenAPI document with paths');
        spec = parsed;
    }
    catch (e) {
        error = e.message;
    }

    if (error) {
        return <div className="fp-callout fp-callout--warning">
            <p className="fp-callout__title">Could not load the OpenAPI specification</p>
            <p>{url}: {error}</p>
        </div>;
    }

    const first = spec.servers?.[0]?.url;
    const server = !first || first === '/' ? '' : first.replace(/\/$/, '');

    return <div className="fp-api">
        <OpenAPISpec url={url} text={text}/>
        {Object.entries(spec.paths).map(([p, raw]) =>
            <PathItem key={p} spec={spec} server={server} path={p} raw={raw}/>)}
    </div>;
};

export default OpenAPISpecRenderer;
