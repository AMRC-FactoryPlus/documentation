import React from 'react';

/* A small badge marking something as deprecated. Renders nothing for
 * any other status, so callers can pass their status prop straight in. */
export const StatusBadge = ({status}) => {
    if (status !== 'deprecated') return null;
    return <span className="fp-badge fp-badge--deprecated"
        title="Deprecated: kept for existing clients, not for new work">Deprecated</span>;
};
