type NodeProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  accent?: boolean;
};

function Node({ x, y, w, h, title, sub, accent }: NodeProps) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill={accent ? "color-mix(in srgb, var(--accent) 10%, transparent)" : "var(--surface)"}
        stroke={accent ? "var(--accent)" : "var(--border)"}
        strokeOpacity={accent ? 0.7 : 1}
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 4 : y + h / 2 + 5}
        textAnchor="middle"
        style={{ fill: "var(--fg)", fontSize: 12.5, fontWeight: 600, fontFamily: "var(--font-display), sans-serif" }}
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 13}
          textAnchor="middle"
          style={{ fill: accent ? "var(--accent)" : "var(--muted)", fontSize: 9, letterSpacing: "0.08em", fontFamily: "var(--font-mono), monospace" }}
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, flow = false, label }: { x1: number; y1: number; x2: number; y2: number; flow?: boolean; label?: string }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={flow ? "var(--accent)" : "var(--border)"}
        strokeOpacity={flow ? 0.75 : 1}
        strokeWidth={1.5}
        className={flow ? "diag-flow" : undefined}
      />
      <circle cx={x2} cy={y2} r={3} fill={flow ? "var(--accent)" : "var(--muted)"} fillOpacity={flow ? 0.9 : 0.5} />
      {label && (
        <text
          x={mx}
          y={my + (y2 === y1 ? -8 : 3)}
          textAnchor="middle"
          style={{ fill: "var(--muted)", fontSize: 8.5, letterSpacing: "0.12em", fontFamily: "var(--font-mono), monospace" }}
        >
          {label}
        </text>
      )}
    </g>
  );
}

export default function ArchitectureDiagram() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background/60 p-4 sm:p-6">
      <svg viewBox="0 0 860 470" role="img" aria-label="Supra Teletrack telemetry architecture" className="w-full">
        <text x={8} y={28} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>
          INGESTION
        </text>
        <text x={8} y={180} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>
          STORAGE &amp; ANALYTICS
        </text>
        <text x={8} y={328} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>
          REAL-TIME DELIVERY
        </text>

        {/* Lane 1 — ingestion */}
        <Node x={36} y={56} w={150} h={46} title="01 · IoT Devices" sub="1,000+ · CAN telemetry" />
        <Node x={232} y={56} w={150} h={46} title="02 · AWS IoT Core" sub="MQTT · JITP" />
        <Node x={428} y={56} w={150} h={46} title="03 · Live Data" sub="validation" />
        <Node x={624} y={56} w={150} h={46} title="04 · Apache Kafka" sub="telematics_data" accent />
        <Arrow x1={186} y1={79} x2={232} y2={79} label="MQTT" />
        <Arrow x1={382} y1={79} x2={428} y2={79} flow label="wildcards" />
        <Arrow x1={578} y1={79} x2={624} y2={79} flow label="publish" />

        {/* Lane 2 — storage & analytics */}
        <Node x={232} y={204} w={160} h={46} title="05 · Data Processing" sub="structure · integrity" />
        <Node x={438} y={204} w={160} h={46} title="06 · VictoriaMetrics" sub="time-series · PromQL" />
        <Node x={644} y={204} w={150} h={46} title="07 · ETL Jobs" sub="→ S3 · Parquet" />
        <Arrow x1={392} y1={227} x2={438} y2={227} flow label="validated" />
        <Arrow x1={598} y1={227} x2={644} y2={227} label="cron" />

        {/* Lane 3 — delivery */}
        <Node x={120} y={352} w={170} h={46} title="08 · Mobile App Service" sub="Kafka consumer" />
        <Node x={350} y={352} w={150} h={46} title="09 · Redis Pub/Sub" sub="telematics_channel" />
        <Node x={560} y={352} w={140} h={46} title="10 · WebSocket" sub="horizontal scale" />
        <Node x={742} y={352} w={98} h={46} title="11 · Mobile App" sub="live UI" />
        <Arrow x1={290} y1={375} x2={350} y2={375} flow label="publish" />
        <Arrow x1={500} y1={375} x2={560} y2={375} flow label="fan-out" />
        <Arrow x1={700} y1={375} x2={742} y2={375} flow label="WSS" />

        {/* vertical main flows */}
        <Arrow x1={503} y1={102} x2={312} y2={204} flow label="forward" />
        <Arrow x1={699} y1={112} x2={205} y2={352} flow label="consume" />

        <text x={40} y={452} style={{ fill: "var(--muted)", fontSize: 9.5, lineHeight: 1.7, fontFamily: "var(--font-sans), sans-serif" }}>
          Approach 2: no Athena / Glue — ETL cron jobs analyze from VictoriaMetrics into Redis dashboards and archive raw data to S3 as Parquet.
        </text>
      </svg>
    </div>
  );
}