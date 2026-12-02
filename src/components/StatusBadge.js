import React from 'react';

/* A small badge marking something as deprecated. Renders nothing for
 * any other status, so callers can pass their status prop straight in. */
export const StatusBadge = ({status}) => {
    if (status !== 'deprecated') return null;

    return <span
        className="inline-flex items-center px-2 py-0.5 text-xs font-bold uppercase tracking-wide bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-100"
        title="Deprecated: kept for existing clients, not for new work">
        Deprecated
    </span>;
};
