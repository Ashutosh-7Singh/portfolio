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
  const lines = sub?.split("\n") ?? [];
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
        y={lines.length ? y + h / 2 - (lines.length - 1) * 6 - 2 : y + h / 2 + 5}
        textAnchor="middle"
        style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600, fontFamily: "var(--font-display), sans-serif" }}
      >
        {title}
      </text>
      {lines.map((line, i) => (
        <text
          key={i}
          x={x + w / 2}
          y={y + h / 2 + (lines.length === 1 ? 13 : 2 + (i - (lines.length - 1) / 2) * 11)}
          textAnchor="middle"
          style={{ fill: accent ? "var(--accent)" : "var(--muted)", fontSize: 8.5, letterSpacing: "0.06em", fontFamily: "var(--font-mono), monospace" }}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
  flow = false,
  label,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  flow?: boolean;
  label?: string;
}) {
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

function TelemetryDiagram() {
  return (
    <svg viewBox="0 0 990 470" role="img" aria-label="Supra Teletrack telemetry architecture" className="w-full">
      <text x={8} y={28} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>INGESTION</text>
      <text x={8} y={180} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>STORAGE &amp; ANALYTICS</text>
      <text x={8} y={328} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>REAL-TIME DELIVERY</text>

      {/* lane 1 */}
      <Node x={36} y={56} w={150} h={46} title="01 · IoT Devices" sub="1,000+ · telemetry" />
      <Node x={232} y={56} w={150} h={46} title="02 · AWS IoT Core" sub="MQTT · JITP" />
      <Node x={428} y={56} w={150} h={46} title="03 · Live Data" sub="validation" />
      <Node x={624} y={56} w={150} h={46} title="04 · Kafka" sub="telemetry stream" accent />
      <Arrow x1={186} y1={79} x2={232} y2={79} label="MQTT" />
      <Arrow x1={382} y1={79} x2={428} y2={79} flow label="wildcard topics" />
      <Arrow x1={578} y1={79} x2={624} y2={79} flow label="publish" />

      {/* lane 2 */}
      <Node x={232} y={204} w={160} h={46} title="05 · Data Processing" sub="structure · integrity" />
      <Node x={438} y={204} w={160} h={46} title="06 · VictoriaMetrics" sub="time-series" />
      <Node x={644} y={204} w={150} h={46} title="07 · ETL Jobs" sub="analyze · archive" />
      <Node x={838} y={204} w={110} h={46} title="08 · S3" sub="Parquet" />
      <Arrow x1={392} y1={227} x2={438} y2={227} flow label="validated" />
      <Arrow x1={598} y1={227} x2={644} y2={227} label="cron" />
      <Arrow x1={794} y1={227} x2={838} y2={227} flow label="archive" />

      {/* lane 3 */}
      <Node x={120} y={352} w={170} h={46} title="09 · Mobile App Service" sub="Kafka consumer" />
      <Node x={350} y={352} w={150} h={46} title="10 · Redis Pub/Sub" sub="telemetry channel" />
      <Node x={560} y={352} w={140} h={46} title="11 · WebSocket" sub="horizontal scale" />
      <Node x={742} y={352} w={98} h={46} title="12 · Mobile App" sub="live UI" />
      <Arrow x1={290} y1={375} x2={350} y2={375} flow label="publish" />
      <Arrow x1={500} y1={375} x2={560} y2={375} flow label="fan-out" />
      <Arrow x1={700} y1={375} x2={742} y2={375} flow label="WSS" />

      {/* vertical flows */}
      <Arrow x1={503} y1={102} x2={312} y2={204} flow label="forward" />
      <Arrow x1={699} y1={112} x2={205} y2={352} flow label="consume" />
      <Arrow x1={719} y1={250} x2={425} y2={352} flow label="analytics" />

      <text x={40} y={452} style={{ fill: "var(--muted)", fontSize: 9.5, fontFamily: "var(--font-sans), sans-serif" }}>
        ETL cron jobs feed dashboard caches from the time-series store and archive raw data to S3 as Parquet.
      </text>
    </svg>
  );
}

function PaiDiagram() {
  return (
    <svg viewBox="0 0 960 470" role="img" aria-label="Pai Hotels platform architecture" className="w-full">
      <text x={8} y={28} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>CLIENTS</text>
      <text x={8} y={120} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>EDGE</text>
      <text x={430} y={28} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>SERVICES</text>
      <text x={740} y={28} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>PLATFORM</text>

      <Node x={36} y={36} w={160} h={52} title="01 · Web" sub="Next.js · BFF" />
      <Node x={36} y={112} w={160} h={52} title="02 · Mobile" sub="React Native" />
      <Node x={36} y={188} w={160} h={52} title="03 · Dashboard" sub="operators" />
      <Node x={36} y={264} w={160} h={52} title="04 · Invitations" sub="e-invites" />
      <Node x={270} y={104} w={130} h={172} title="BFF + Gateway" sub="auth · routing" />
      <Node x={460} y={70} w={200} h={240} title="11 Domain Services" sub="identity · catalog\ninventory · commerce\nbilling · engagement\nmore" />
      <Node x={720} y={56} w={180} h={56} title="05 · MongoDB + Redis" sub="state · cache" />
      <Node x={720} y={146} w={180} h={56} title="06 · Kafka" sub="event contract · outbox" accent />
      <Node x={720} y={236} w={180} h={56} title="07 · Razorpay" sub="payments" />
      <Node x={270} y={356} w={286} h={52} title="08 · WhatsApp OTP · Firebase Auth" sub="email fallback · Google" />
      <Node x={620} y={356} w={280} h={52} title="09 · Pai Mitra · chat / voice assistant" />

      <Arrow x1={196} y1={62} x2={270} y2={122} />
      <Arrow x1={196} y1={138} x2={270} y2={150} />
      <Arrow x1={196} y1={214} x2={270} y2={178} />
      <Arrow x1={196} y1={290} x2={270} y2={238} />
      <Arrow x1={400} y1={180} x2={460} y2={180} flow label="BFF routes" />
      <Arrow x1={660} y1={100} x2={720} y2={84} flow label="state" />
      <Arrow x1={660} y1={180} x2={720} y2={174} flow label="events" />
      <Arrow x1={660} y1={260} x2={720} y2={250} label="payments" />
      <Arrow x1={335} y1={276} x2={335} y2={356} label="otp" />
      <Arrow x1={560} y1={310} x2={560} y2={356} label="assistant" />

      <text x={40} y={446} style={{ fill: "var(--muted)", fontSize: 9.5, fontFamily: "var(--font-sans), sans-serif" }}>
        One event-driven backend serves every surface through a gateway + BFF — payments, auth, and notifications in one spine.
      </text>
    </svg>
  );
}

function TerraDiagram() {
  return (
    <svg viewBox="0 0 960 470" role="img" aria-label="TigerMaps geospatial platform architecture" className="w-full">
      <text x={8} y={28} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>SPAs</text>
      <text x={8} y={300} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>PROCESSING</text>

      <Node x={36} y={36} w={180} h={52} title="01 · Spatial Engine SPA" sub="upload · 2D / 3D view" />
      <Node x={36} y={136} w={180} h={52} title="02 · Platform Dashboard" sub="projects · forms" />
      <Node x={36} y={236} w={180} h={52} title="03 · Admin Panel" sub="organisations" />
      <Node x={280} y={94} w={130} h={140} title="API" sub="JWT + RBAC" />
      <Node x={470} y={80} w={200} h={170} title="3 FastAPI Services" sub="Control Plane\nBusiness Platform\nSpatial Engine" />
      <Node x={730} y={36} w={180} h={52} title="04 · Celery Workers" sub="queues · crash recovery" />
      <Node x={730} y={128} w={180} h={72} title="05 · Pipelines" sub="LAS → COPC · TIF → COG\nSHP → PMTiles · OBJ → GLB" />
      <Node x={730} y={240} w={180} h={52} title="06 · S3 + MongoDB" sub="tenant-isolated" />

      <Arrow x1={216} y1={62} x2={280} y2={120} />
      <Arrow x1={216} y1={162} x2={280} y2={160} />
      <Arrow x1={216} y1={262} x2={280} y2={200} />
      <Arrow x1={410} y1={164} x2={470} y2={164} flow label="REST" />
      <Arrow x1={670} y1={80} x2={730} y2={62} flow label="dispatch" />
      <Arrow x1={670} y1={168} x2={730} y2={164} flow label="process" />
      <Arrow x1={820} y1={200} x2={820} y2={240} flow label="store" />
      <Arrow x1={660} y1={100} x2={400} y2={120} label="progress · WebSocket" />

      <text x={40} y={446} style={{ fill: "var(--muted)", fontSize: 9.5, fontFamily: "var(--font-sans), sans-serif" }}>
        Three decoupled services, two dozen pipeline workers, and one multi-tenant store — every organisation isolated end to end.
      </text>
    </svg>
  );
}

function SkillvizDiagram() {
  return (
    <svg viewBox="0 0 960 470" role="img" aria-label="SkillViz platform architecture" className="w-full">
      <text x={8} y={28} style={{ fill: "var(--muted)", fontSize: 9, letterSpacing: "0.24em", fontFamily: "var(--font-mono), monospace" }}>CLIENTS</text>

      <Node x={36} y={56} w={180} h={66} title="01 · User Portal" sub="profile · CV → PDF (jsPDF)" />
      <Node x={36} y={176} w={180} h={66} title="02 · Admin Console" sub="search · access · analytics" />
      <Node x={280} y={106} w={130} h={86} title="API Gateway" sub="role-gated" />
      <Node x={470} y={80} w={200} h={140} title="03 · Microservices" sub="auth · user · admin" />
      <Node x={730} y={86} w={180} h={56} title="04 · MongoDB" sub="single source of truth" />

      <Arrow x1={216} y1={89} x2={280} y2={130} />
      <Arrow x1={216} y1={209} x2={280} y2={168} />
      <Arrow x1={410} y1={149} x2={470} y2={149} flow label="REST" />
      <Arrow x1={670} y1={128} x2={730} y2={114} flow label="persist" />

      <text x={40} y={446} style={{ fill: "var(--muted)", fontSize: 9.5, fontFamily: "var(--font-sans), sans-serif" }}>
        Resumes render client-side with jsPDF; analytics draw from the same services — no extra infrastructure anywhere.
      </text>
    </svg>
  );
}

export default function ArchitectureDiagram({ variant = "supra-teletrack" }: { variant?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background/60 p-4 sm:p-6">
      {variant === "pai-hotels" && <PaiDiagram />}
      {variant === "terra-grid" && <TerraDiagram />}
      {variant === "skillviz" && <SkillvizDiagram />}
      {variant === "supra-teletrack" && <TelemetryDiagram />}
    </div>
  );
}