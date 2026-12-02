import React from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faCode} from '@fortawesome/free-solid-svg-icons';

/* A banner linking to the raw OpenAPI document. A plain <a> because
 * the target is a static file, not a route. */
export const OpenAPISpec = ({url, text}) => (
    <div className="bg-brand-10 dark:bg-brand-90 p-6 mb-6 flex flex-col sm:flex-row gap-6 sm:items-center justify-between">
        <div className="flex flex-col">
            <div className="text-2xl font-semibold text-brand dark:text-white">
                OpenAPI specification
            </div>
            <div className="text-sm text-brand-80 dark:text-brand-20">
                View the full OpenAPI specification for {text}
            </div>
        </div>
        <a className="hover:no-underline" href={url} target="_blank" rel="noopener noreferrer">
            <div
                className="flex whitespace-nowrap items-center justify-center py-2 px-4 ring-1 text-white dark:text-brand bg-brand dark:bg-white hover:bg-opacity-90 dark:hover:bg-brand-3 ring-brand dark:ring-white gap-2">
                <FontAwesomeIcon icon={faCode}/>
                View specification
            </div>
        </a>
    </div>
);
