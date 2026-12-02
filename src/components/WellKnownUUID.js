import React from 'react';
import {StatusBadge} from './StatusBadge';

/* A card for one well-known UUID: its kind, name, the UUID itself and a
 * description. `status` is 'current' (the default) or 'deprecated'. */
export const WellKnownUUID = ({name, description, uuid, type = 'Permission', status = 'current'}) => (
    <div className={'flex flex-col flex-1 mb-6' + (status === 'deprecated' ? ' opacity-80' : '')}>
        <div className="text-brand flex flex-wrap items-end justify-between gap-y-1">
            <div className="flex flex-wrap items-center">
                <div className="bg-brand-90 dark:bg-brand-10 dark:text-brand text-white px-2 py-1 font-bold tracking-wide">{type}</div>
                <div className="bg-brand-70 dark:bg-brand-30 dark:text-brand text-white px-2 py-1 font-bold tracking-wide">{name}</div>
                <span className="ml-2"><StatusBadge status={status}/></span>
            </div>
            <code className="bg-brand-10 dark:bg-brand-80 text-brand-80 dark:text-brand-20 px-2 py-1 text-sm font-bold select-all break-all">{uuid}</code>
        </div>
        {description && <div
            className="text-brand flex items-center flex-1 w-full bg-brand-10 dark:bg-brand-90 dark:text-white p-4">
            {description}
        </div>}
    </div>
);
