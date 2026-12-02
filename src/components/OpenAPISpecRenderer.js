import React, {useEffect, useState} from 'react';
import yaml from 'js-yaml';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faCircleNotch, faTriangleExclamation} from '@fortawesome/free-solid-svg-icons';
import {OpenAPISpec} from './OpenAPISpec';
import {
    RestParameters, RestRequest, RestRequestBody, RestResponses,
    RestSecurity, Text, Inline, deref, mergeParameters,
} from './RestUtils';

const METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace'];

function Operation ({spec, server, path, method, op, pathItem}) {
    const params = mergeParameters(spec, pathItem.parameters ?? [], op.parameters ?? []);
    const security = op.security ?? spec.security;

    return <div className="mb-6">
        <RestRequest
            type={method}
            url={server + path}
            summary={op.summary}
            description={op.description}
            deprecated={op.deprecated}/>
        <div className="pl-4">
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

    return <div className="mb-6 pb-3 border-0 border-b border-solid border-brand-10 dark:border-brand-80">
        {(item.summary || item.description) && <div className="mb-3">
            {item.summary && <div className="font-bold"><code>{path}</code> <Inline>{item.summary}</Inline></div>}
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
const OpenAPISpecRenderer = ({url, text}) => {
    const [spec, setSpec] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        let live = true;
        setSpec(null);
        setError(null);
        (async () => {
            try {
                const response = await fetch(url);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const parsed = yaml.load(await response.text());
                if (!parsed || typeof parsed !== 'object' || !parsed.paths)
                    throw new Error('not an OpenAPI document with paths');
                if (live) setSpec(parsed);
            }
            catch (e) {
                console.error(`Error fetching OpenAPI spec from ${url}: ${e.message}`);
                if (live) setError(e.message);
            }
        })();
        return () => { live = false; };
    }, [url]);

    if (error) {
        return <div className="bg-brand-10 dark:bg-brand-90 p-3 flex gap-2 items-center mb-6">
            <FontAwesomeIcon className="w-10" icon={faTriangleExclamation}/>
            <div className="flex flex-col">
                <div className="font-bold">Could not load the OpenAPI specification</div>
                <div className="text-brand-60 dark:text-brand-30 text-sm">{url}: {error}</div>
            </div>
        </div>;
    }

    if (!spec) {
        return <div className="bg-brand-10 dark:bg-brand-90 p-3 animate-pulse flex gap-2 items-center mb-6">
            <FontAwesomeIcon className="fa-spin w-10" icon={faCircleNotch}/>
            <div className="flex flex-col">
                <div className="font-bold">Loading OpenAPI specification</div>
                <div className="text-brand-60 dark:text-brand-30 text-sm">From: {url}</div>
            </div>
        </div>;
    }

    const first = spec.servers?.[0]?.url;
    const server = !first || first === '/' ? '' : first.replace(/\/$/, '');

    return <div>
        <OpenAPISpec url={url} text={text}/>
        {Object.entries(spec.paths).map(([path, raw]) =>
            <PathItem key={path} spec={spec} server={server} path={path} raw={raw}/>)}
    </div>;
};

export default OpenAPISpecRenderer;
