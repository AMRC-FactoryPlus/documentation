/*
 * Factory+ documentation
 * Layer diagrams of the framework's central services and edge functions.
 *
 * Central services: Identity wraps Authorisation, which wraps the eight
 * services, and every service sits on MQTT. Edge: the Edge Agent sits on
 * its drivers and device discovery, which talk to the devices.
 * `hilite` names the part the current page is about.
 */
import React from "react";

const D = "/docs";

const CENTRAL = [
    ["directory", "Directory", "services/directory"],
    ["configuration-store", "Configuration Store", "services/configuration-store"],
    ["command-escalation", "Command Escalation", "services/command-escalation"],
    ["historian", "Historian", "services/historian"],
    ["uns", "Unified Namespace", "data/uns"],
    ["files", "Files", "services/files"],
    ["data-access", "Data Access", "services/data-access"],
    ["i3x", "i3X", "services/i3x"],
];

function state (name, hilite) {
    if (!hilite) return undefined;
    return name === hilite ? "current" : "dim";
}

/* One box. A link when `to` is given. */
function Part ({ name, to, hilite, kind, className = "", children }) {
    const s = state(name, hilite);
    const cls = `fp-arch__part fp-arch__part--${kind} ${className}`
        + (s === "current" ? " is-current" : "") + (s === "dim" ? " is-dim" : "");
    return to
        ? <a href={`${D}/${to}`} className={cls} aria-current={s === "current" ? "page" : undefined}>{children}</a>
        : <div className={cls}>{children}</div>;
}

/* A layer that wraps other parts, with its name as a tab on the top edge. */
function Layer ({ name, to, hilite, kind, label, children }) {
    const s = state(name, hilite);
    return <div className={`fp-arch__layer fp-arch__layer--${kind}`
        + (s === "current" ? " is-current" : "") + (s === "dim" ? " is-dim" : "")}>
        <a href={`${D}/${to}`} className="fp-arch__tab"
            aria-current={s === "current" ? "page" : undefined}>{label}</a>
        {children}
    </div>;
}

function Frame ({ title, narrow, children }) {
    return <figure className={"fp-arch" + (narrow ? " fp-arch--narrow" : "")} aria-label={`${title} diagram`}>
        <figcaption className="fp-arch__title">{title}</figcaption>
        {children}
    </figure>;
}

export function CentralCluster ({ hilite }) {
    return <Frame title="Central services">
        <Layer name="identity" to="identity/principals" hilite={hilite} kind="identity" label="Identity">
            <Layer name="authorisation" to="identity/authorisation" hilite={hilite} kind="auth" label="Authorisation">
                <div className="fp-arch__grid">
                    {CENTRAL.map(([name, label, path]) =>
                        <Part key={name} name={name} to={path} hilite={hilite} kind="service">{label}</Part>)}
                </div>
                <Part name="mqtt" to="services/mqtt" hilite={hilite} kind="broker" className="fp-arch__bar">MQTT</Part>
            </Layer>
        </Layer>
    </Frame>;
}

export function EdgeCluster ({ hilite }) {
    return <Frame title="Edge" narrow>
        <Part name="edge-agent" to="edge/edge-agent" hilite={hilite} kind="edge" className="fp-arch__bar">Edge Agent</Part>
        <div className="fp-arch__row">
            <Part name="driver-protocol" to="edge/driver-protocol" hilite={hilite} kind="service">Driver</Part>
            <Part name="driver-protocol" to="edge/driver-protocol" hilite={hilite} kind="service">Driver</Part>
            <Part name="device-discovery" to="edge/device-discovery" hilite={hilite} kind="service">Device discovery</Part>
        </div>
        <Part name="devices" hilite={hilite} kind="ext" className="fp-arch__bar">Devices</Part>
    </Frame>;
}
