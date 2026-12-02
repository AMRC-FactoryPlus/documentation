import React from 'react';

/* A banner linking to the raw OpenAPI document. */
export const OpenAPISpec = ({url, text}) => (
    <a className="fp-oss" href={url} target="_blank" rel="noopener noreferrer">
        <span className="fp-oss__icon"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg></span>
        <span className="fp-oss__text">
            <span className="fp-oss__title">OpenAPI specification</span>
            <span className="fp-oss__desc">View the full OpenAPI specification for {text}</span>
        </span>
        <span className="fp-oss__cta">View specification <span aria-hidden="true">↗</span></span>
    </a>
);
