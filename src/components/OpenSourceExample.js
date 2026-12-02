import React from 'react';
import Link from '@docusaurus/Link';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faGithub} from '@fortawesome/free-brands-svg-icons/faGithub';

const ACS_TREE = 'https://github.com/AMRC-FactoryPlus/amrc-connectivity-stack/tree/main';

/* Links a framework page to the directory in the ACS monorepo that
 * implements it. `path` is relative to the monorepo root. */
export const OpenSourceExample = ({path = '', title}) => {
    const clean = path.replace(/^\/+|\/+$/g, '');
    const url = clean ? `${ACS_TREE}/${clean}` : 'https://github.com/AMRC-FactoryPlus/amrc-connectivity-stack';

    return (
        <div className="bg-brand-10 dark:bg-brand-90 p-6 mb-6 flex flex-row flex-wrap gap-6 items-center justify-between">
            <div className="flex flex-col grow-[6]">
                <span className="flex text-sm items-center gap-1 text-brand-70 dark:text-brand-30">
                    <FontAwesomeIcon icon={faGithub}/>
                    <span>ACS implementation</span>
                </span>
                <div className="flex-1 mb-3">
                    <div className="text-2xl font-semibold text-brand dark:text-white">
                        {title ?? clean}
                    </div>
                </div>
                <div className="text-sm text-brand-80 dark:text-brand-20">
                    See how the AMRC Connectivity Stack implements this.
                </div>
            </div>
            <Link className="hover:no-underline grow-[1]" href={url}>
                <div
                    className="flex whitespace-nowrap items-center justify-center py-2 px-4 ring-1 text-white dark:text-brand bg-brand dark:bg-white hover:bg-opacity-90 dark:hover:bg-brand-3 ring-brand dark:ring-white gap-2">
                    <FontAwesomeIcon icon={faGithub}/>
                    View on GitHub
                </div>
            </Link>
        </div>
    );
};
