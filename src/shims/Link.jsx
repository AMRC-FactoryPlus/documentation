import React from 'react';

export default function Link ({to, href, children, ...props}) {
    return <a href={href ?? to} {...props}>{children}</a>;
}
