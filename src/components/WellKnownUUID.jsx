import React from 'react';
import {StatusBadge} from './StatusBadge';

/* A card for one well-known UUID: its kind, name, the UUID itself and a
 * description. `status` is 'current' (the default) or 'deprecated'. */
export const WellKnownUUID = ({name, description, uuid, type = 'Permission', status = 'current'}) => (
    <div className={'fp-uuid' + (status === 'deprecated' ? ' fp-uuid--deprecated' : '')}>
        <div className="fp-uuid__head">
            <span className="fp-uuid__type">{type}</span>
            <span className="fp-uuid__name">{name}</span>
            <StatusBadge status={status}/>
        </div>
        <code className="fp-uuid__value">{uuid}</code>
        {description && <div className="fp-uuid__desc">{description}</div>}
    </div>
);
