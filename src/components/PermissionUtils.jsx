import React from 'react';
import {WellKnownUUID} from './WellKnownUUID';

/* A card for one permission. Same props as WellKnownUUID, with the type
 * defaulting to 'Permission'. */
export const Permission = ({type = 'Permission', ...props}) =>
    <WellKnownUUID type={type} {...props}/>;
