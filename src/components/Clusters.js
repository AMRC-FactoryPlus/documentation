/*
 * Factory+ documentation
 * Brick diagrams of the framework's central services and edge functions.
 */
import React from "react";
import { useHistory } from "@docusaurus/router";
import useBaseUrl from "@docusaurus/useBaseUrl";

const Fill = {
    dark:   "fp-brick fp-dark",
    mid:    "fp-brick fp-mid",
    light:  "fp-brick fp-light",
    frame:  "fp-frame",
};
const Text = {
    dark:   "fp-text-dark",
    mid:    "fp-text-mid",
    light:  "fp-text-light",
};

const W = 760;      /* drawing width */
const G = 8;        /* gap between bricks */
const T = 44;       /* band and brick thickness */
const PAD = 16;     /* frame padding */
const HEAD = 40;    /* frame title height */

function Shape (props) {
    const { name, to, hilite, style, d, rect, label, children } = props;
    const history = useHistory();
    const href = useBaseUrl(to ?? "/");
    const faded = hilite && name != hilite;
    const s = faded ? "light" : style;
    const go = () => to && history.push(href);
    const link = to ? {
        role: "link", tabIndex: 0, "aria-label": label, onClick: go,
        onKeyDown: e => e.key == "Enter" && go(),
        style: { cursor: "pointer" },
    } : {};

    return <g {...link} opacity={faded ? 0.35 : 1}>
        {d
            ? <path d={d} className={Fill[s]} />
            : <rect {...rect} className={Fill[s]} />}
        <g className={Text[s]}>{children}</g>
    </g>;
}

function Label ({ x, y, anchor = "middle", vertical, children }) {
    const rotate = vertical ? `rotate(-90 ${x} ${y})` : undefined;
    return <text x={x} y={y} textAnchor={anchor} dominantBaseline="central"
        transform={rotate} fontSize="17" style={{ fontFamily: "inherit" }}>{children}</text>;
}

function Frame ({ title, width, height, children }) {
    const fw = width + 2 * PAD, fh = height + HEAD + PAD;
    return <div className="mb-10 flex justify-center">
        <svg viewBox={`0 0 ${fw} ${fh}`} style={{ width: "100%", maxWidth: `${fw}px` }}
            role="img" aria-label={`${title} diagram`}>
            <rect x="1" y="1" width={fw - 2} height={fh - 2} rx="10"
                className={Fill.frame} strokeWidth="2" />
            <text x={fw / 2} y={HEAD / 2 + 6} textAnchor="middle" dominantBaseline="central"
                fontSize="15" fontWeight="700" letterSpacing="2"
                className="fp-title">{title.toUpperCase()}</text>
            <g transform={`translate(${PAD} ${HEAD})`}>{children}</g>
        </svg>
    </div>;
}

/* An L-shaped band whose outer corner is at (o, o). */
function band (o, height) {
    return `M${o} ${o} H${W} V${o + T} H${o + T} V${height} H${o} Z`;
}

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

export function CentralCluster ({ hilite }) {
    const a = T + G;                /* Authorisation band offset */
    const b = a + T + G;            /* inner grid origin */
    const cols = 4;
    const cw = (W - b - (cols - 1) * G) / cols;
    const H = b + 3 * T + 2 * G;

    return <Frame title="Central services" width={W} height={H}>
        <Shape name="identity" to={`${D}/identity/principals`} hilite={hilite} style="dark"
            d={band(0, H)} label="Identity">
            <Label x={W - 16} y={T / 2} anchor="end">Identity</Label>
            <Label x={T / 2} y={H - 16} anchor="start" vertical>Identity</Label>
        </Shape>
        <Shape name="authorisation" to={`${D}/identity/authorisation`} hilite={hilite} style="mid"
            d={band(a, H)} label="Authorisation">
            <Label x={W - 16} y={a + T / 2} anchor="end">Authorisation</Label>
            <Label x={a + T / 2} y={H - 16} anchor="start" vertical>Authorisation</Label>
        </Shape>
        {CENTRAL.map(([name, label, path], i) => {
            const x = b + (i % cols) * (cw + G);
            const y = b + Math.floor(i / cols) * (T + G);
            return <Shape key={name} name={name} to={`${D}/${path}`} hilite={hilite} style="light"
                rect={{ x, y, width: cw, height: T }} label={label}>
                <Label x={x + cw / 2} y={y + T / 2}>{label}</Label>
            </Shape>;
        })}
        <Shape name="mqtt" to={`${D}/services/mqtt`} hilite={hilite} style="mid"
            rect={{ x: b, y: b + 2 * (T + G), width: W - b, height: T }} label="MQTT">
            <Label x={b + (W - b) / 2} y={b + 2 * (T + G) + T / 2}>MQTT</Label>
        </Shape>
    </Frame>;
}

const EW = 460;
export function EdgeCluster ({ hilite }) {
    const cw = (EW - 2 * G) / 3;
    const row = i => i * (T + G);
    const bricks = [
        ["driver-protocol", "Driver", "edge/driver-protocol"],
        ["driver-protocol", "Driver", "edge/driver-protocol"],
        ["device-discovery", "Device discovery", "edge/device-discovery"],
    ];

    return <Frame title="Edge" width={EW} height={row(3) - G}>
        <Shape name="edge-agent" to={`${D}/edge/edge-agent`} hilite={hilite} style="dark"
            rect={{ x: 0, y: 0, width: EW, height: T }} label="Edge Agent">
            <Label x={EW / 2} y={T / 2}>Edge Agent</Label>
        </Shape>
        {bricks.map(([name, label, path], i) => {
            const x = i * (cw + G);
            return <Shape key={i} name={name} to={`${D}/${path}`} hilite={hilite} style="light"
                rect={{ x, y: row(1), width: cw, height: T }} label={label}>
                <Label x={x + cw / 2} y={row(1) + T / 2}>{label}</Label>
            </Shape>;
        })}
        <Shape name="devices" hilite={hilite} style="mid"
            rect={{ x: 0, y: row(2), width: EW, height: T }} label="Devices">
            <Label x={EW / 2} y={row(2) + T / 2}>Devices</Label>
        </Shape>
    </Frame>;
}
