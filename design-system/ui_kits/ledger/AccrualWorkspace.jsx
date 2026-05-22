// AccrualWorkspace.jsx — finance-app aesthetic: dense, clinical, sans-led.
// Brand expresses through the sidebar + small accents, not in the data surface.
const CARRIERS = [
  {
    code: 'PEAK', name: 'Peak Logistics', region: 'Mountain West', color: '#C9883B',
    estimate: 31840.00, trailing: 30412.18, ci: 1820, shipments: 62, status: 'ok',
    spark: [28900, 29400, 30100, 30200, 30800, 30412, 31840],
    drivers: [
      { label: 'Base freight (per-mi × wt-tier)', value: 24891.10 },
      { label: 'Fuel surcharge · 14%',             value: 3484.75 },
      { label: 'Liftgate · 11 shipments',          value: 1925.00 },
      { label: 'Detention + redelivery',           value: 1539.15 },
    ],
  },
  {
    code: 'HEART', name: 'Heartland Freight', region: 'Midwest', color: '#2D4A3A',
    estimate: 28210.50, trailing: 31104.20, ci: 1480, shipments: 54, status: 'watch',
    spark: [30200, 30900, 31400, 31200, 31300, 31104, 28210],
    drivers: [
      { label: 'Base zone rates · 4 zones',         value: 22120.50 },
      { label: 'Q2 volume discount · 8%',           value: -2034.80 },
      { label: 'Appointment + inside delivery',     value: 4250.00 },
      { label: 'Adjustments + corrections',         value: 3874.80 },
    ],
  },
  {
    code: 'COAST', name: 'Coastal Express', region: 'West Coast', color: '#4F6E89',
    estimate: 24755.25, trailing: 23110.10, ci: 2940, shipments: 44, status: 'flagged',
    spark: [21100, 21800, 22200, 22800, 23000, 23110, 24755],
    drivers: [
      { label: 'Base $/lb × region',          value: 18420.75 },
      { label: 'Residential surcharge · 28',  value: 3120.00 },
      { label: 'PNW fuel adjustment',         value: 1820.50 },
      { label: 'Zone-mismatch reserve',       value: 1394.00 },
    ],
  },
];

const ANOMALIES = [
  { sev: 'high', title: 'Zone classification drift', body: '11 PNW shipments billed as NorCal in trailing 3-mo. Reserve $1,394 added.', carrier: 'COAST' },
  { sev: 'high', title: 'Q2 volume tier reset',      body: 'Discount tier resets Apr 1. Per-shipment cost will jump ~6.4% until June.',  carrier: 'HEART' },
  { sev: 'med',  title: 'Fuel surcharge unchanged',  body: 'Diesel up 8% MoM but rate card still 14%. Rate card may be stale.',         carrier: 'PEAK' },
  { sev: 'med',  title: 'Accessorial spike',         body: '11 liftgate shipments this month (avg = 7). Drives Peak +$700.',             carrier: 'PEAK' },
  { sev: 'med',  title: '3PL ↔ carrier mismatch',    body: 'Two shipments labelled COAST in 3PL log, billed by PEAK historically.',     carrier: 'COAST' },
  { sev: 'low',  title: 'Service-level naming',      body: '3PL "Express" / "Ground" → Coastal "Priority" / "Standard". Auto-mapped.',   carrier: 'COAST' },
];

const fmt    = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtK   = (n) => '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

// --- Tiny inline sparkline ---
const Spark = ({ data, color, highlight }) => {
  const w = 88, h = 26, pad = 2;
  const min = Math.min(...data), max = Math.max(...data);
  const range = (max - min) || 1;
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = pad + (1 - (v - min) / range) * (h - pad * 2);
    return [x, y];
  });
  const d = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const lastX = pts[pts.length - 1][0], lastY = pts[pts.length - 1][1];
  return (
    <svg width={w} height={h} style={{display:'block'}}>
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={lastX} cy={lastY} r="2.4" fill={highlight} />
    </svg>
  );
};

// --- Section header pattern ---
const Section = ({ index, title, sub, action, children }) => (
  <section style={awStyles.section}>
    <header style={awStyles.sectionHead}>
      <div style={awStyles.sectionHeadLeft}>
        <span style={awStyles.sectionIndex}>{index}</span>
        <div>
          <h2 style={awStyles.sectionTitle}>{title}</h2>
          {sub && <div style={awStyles.sectionSub}>{sub}</div>}
        </div>
      </div>
      {action && <div>{action}</div>}
    </header>
    <div style={awStyles.sectionBody}>{children}</div>
  </section>
);

const CarrierRow = ({ c, expanded, onToggle }) => {
  const variance = c.estimate - c.trailing;
  const variancePct = (variance / c.trailing) * 100;
  const isPositive = variance >= 0;
  const statusCopy = { ok: 'In range', watch: 'Watch', flagged: 'Flagged' };
  const statusColor = { ok: 'var(--rf-pine-600)', watch: 'var(--rf-ochre-600)', flagged: 'var(--rf-rust-500)' };

  return (
    <React.Fragment>
      <tr style={{...awStyles.crow, ...(expanded ? awStyles.crowOn : {})}} onClick={onToggle}>
        <td style={awStyles.ctdFirst}>
          <div style={awStyles.carrierCell}>
            <span style={{...awStyles.carrierBar, background: c.color}} />
            <div style={{minWidth: 0}}>
              <div style={awStyles.carrierName}>{c.name}</div>
              <div style={awStyles.carrierRegion}>{c.region} · {c.shipments} shipments</div>
            </div>
          </div>
        </td>
        <td style={{...awStyles.ctd, padding: '14px 12px'}}>
          <Spark data={c.spark} color={c.color} highlight={c.color} />
        </td>
        <td style={{...awStyles.ctd, ...awStyles.ctdMono, textAlign: 'right', color: 'var(--fg-3)'}}>{fmt(c.trailing)}</td>
        <td style={{...awStyles.ctd, ...awStyles.ctdMono, textAlign: 'right', fontWeight: 600, color: 'var(--fg-1)'}}>{fmt(c.estimate)}</td>
        <td style={{...awStyles.ctd, ...awStyles.ctdMono, textAlign: 'right'}}>
          <div style={{display:'inline-flex', alignItems:'center', gap: 6, color: isPositive ? 'var(--rf-pine-600)' : 'var(--rf-rust-500)'}}>
            <i data-lucide={isPositive ? 'trending-up' : 'trending-down'} style={{width:12, height:12}} />
            {isPositive ? '+' : '−'}{fmtK(variance)}
          </div>
        </td>
        <td style={{...awStyles.ctd, ...awStyles.ctdMono, textAlign: 'right', color: 'var(--fg-3)', fontSize: 12}}>±{fmtK(c.ci)}</td>
        <td style={{...awStyles.ctd, textAlign: 'right', paddingRight: 8}}>
          <span style={{...awStyles.statusDot, background: statusColor[c.status]}} />
          <span style={{color: statusColor[c.status], fontWeight: 500, fontSize: 12}}>{statusCopy[c.status]}</span>
        </td>
        <td style={{...awStyles.ctd, width: 24, textAlign: 'right', paddingRight: 14, color: 'var(--fg-4)'}}>
          <i data-lucide={expanded ? 'chevron-up' : 'chevron-down'} style={{width:14, height:14}} />
        </td>
      </tr>
      {expanded && (
        <tr style={awStyles.driverRow}>
          <td colSpan={8} style={{padding: '0 14px 18px 30px'}}>
            <div style={awStyles.driverGrid}>
              {c.drivers.map((d, i) => (
                <div key={i} style={awStyles.driverItem}>
                  <div style={awStyles.driverLabel}>{d.label}</div>
                  <div style={{...awStyles.driverValue, color: d.value < 0 ? 'var(--rf-pine-600)' : 'var(--fg-1)'}}>
                    {d.value < 0 ? '−' : ''}{fmt(Math.abs(d.value))}
                  </div>
                </div>
              ))}
            </div>
          </td>
        </tr>
      )}
    </React.Fragment>
  );
};

const AccrualWorkspace = () => {
  const [expanded, setExpanded] = React.useState('COAST');
  const total    = CARRIERS.reduce((s, c) => s + c.estimate, 0);
  const trailing = CARRIERS.reduce((s, c) => s + c.trailing, 0);
  const variance = total - trailing;
  const variancePct = (variance / trailing) * 100;

  return (
    <div style={awStyles.main}>
      {/* ============== HERO ============== */}
      <header style={awStyles.hero}>
        <div style={awStyles.heroEyebrow}>
          <span style={awStyles.eyeBullet} />
          Freight accrual · April 2026
        </div>
        <div style={awStyles.heroRow}>
          <div style={awStyles.heroLeft}>
            <h1 style={awStyles.h1}>Total accrual estimate</h1>
            <div style={awStyles.heroNumberRow}>
              <span style={awStyles.heroNumber}>{fmt(total)}</span>
              <span style={awStyles.heroDelta}>
                <i data-lucide={variance >= 0 ? 'trending-up' : 'trending-down'} style={{width:12, height:12}}/>
                {variance >= 0 ? '+' : '−'}{fmtK(variance)}
                <span style={{color: 'var(--fg-3)', marginLeft: 4}}>
                  ({variance >= 0 ? '+' : '−'}{Math.abs(variancePct).toFixed(1)}%) vs trailing 3-mo
                </span>
              </span>
            </div>
          </div>
          <div style={awStyles.heroRight}>
            <div style={awStyles.heroChip}>
              <i data-lucide="zap" style={{width:12, height:12, color: 'var(--accent)'}}/>
              Engine v1.4
              <span style={awStyles.heroChipDim}>· refreshed 12 m ago</span>
            </div>
          </div>
        </div>

        <div style={awStyles.heroStats}>
          <Stat label="Shipments" value="160" sub="100% rate-card matched" />
          <Stat label="90% CI" value="±$3.2K" sub="3.8% of total" />
          <Stat label="Materiality" value="$5K" sub="6 items flagged" />
          <Stat label="Close in" value="2 days" sub="Due May 12 · BD 8" />
          <Stat label="Confidence" value="78%" sub="Engine self-score" />
        </div>
      </header>

      {/* ============== CARRIERS ============== */}
      <Section
        index="01"
        title="By carrier"
        sub="Click any row for line-level drivers and confidence detail."
        action={<TinyTabs items={['Engine', 'Override', 'Historical']} active={0} />}
      >
        <table style={awStyles.carrierTable}>
          <thead>
            <tr>
              <th style={{...awStyles.cth, paddingLeft: 14}}>Carrier</th>
              <th style={awStyles.cth}>6-mo trend</th>
              <th style={{...awStyles.cth, textAlign:'right'}}>Trailing 3-mo</th>
              <th style={{...awStyles.cth, textAlign:'right'}}>April estimate</th>
              <th style={{...awStyles.cth, textAlign:'right'}}>Δ</th>
              <th style={{...awStyles.cth, textAlign:'right'}}>±90% CI</th>
              <th style={{...awStyles.cth, textAlign:'right'}}>Status</th>
              <th style={awStyles.cth}></th>
            </tr>
          </thead>
          <tbody>
            {CARRIERS.map(c => (
              <CarrierRow key={c.code} c={c}
                expanded={expanded === c.code}
                onToggle={() => setExpanded(expanded === c.code ? null : c.code)}
              />
            ))}
            <tr style={awStyles.totalRow}>
              <td style={{...awStyles.ctdFirst, fontWeight: 600, fontSize: 13}}>Total · all carriers</td>
              <td></td>
              <td style={{...awStyles.ctd, ...awStyles.ctdMono, textAlign: 'right', fontWeight: 600, color: 'var(--fg-3)'}}>{fmt(trailing)}</td>
              <td style={{...awStyles.ctd, ...awStyles.ctdMono, textAlign: 'right', fontWeight: 700, color: 'var(--fg-1)'}}>{fmt(total)}</td>
              <td style={{...awStyles.ctd, ...awStyles.ctdMono, textAlign: 'right', fontWeight: 600, color: variance >= 0 ? 'var(--rf-pine-600)' : 'var(--rf-rust-500)'}}>
                {variance >= 0 ? '+' : '−'}{fmtK(variance)}
              </td>
              <td style={{...awStyles.ctd, ...awStyles.ctdMono, textAlign: 'right', fontWeight: 600, color: 'var(--fg-3)', fontSize: 12}}>±$3.2K</td>
              <td colSpan={2}></td>
            </tr>
          </tbody>
        </table>
      </Section>

      {/* ============== SHIPMENTS ============== */}
      <Section
        index="02"
        title="Late-period shipments"
        sub="Last 7 days · 2 flagged for review."
        action={<TinyTabs items={['All carriers', 'Flagged only']} active={0} />}
      >
        <ShipmentTable />
      </Section>

      {/* ============== ANOMALIES ============== */}
      <Section
        index="03"
        title="Anomalies &amp; controls"
        sub="Engine surfaces items that exceed materiality or break expected patterns."
        action={<span style={awStyles.countPill}>6 open</span>}
      >
        <ul style={awStyles.anomList}>
          {ANOMALIES.map((a, i) => (
            <li key={i} style={awStyles.anomItem}>
              <span style={{...awStyles.sevDot, background: a.sev === 'high' ? 'var(--rf-rust-500)' : a.sev === 'med' ? 'var(--accent)' : 'var(--rf-sky-600)'}} />
              <div style={awStyles.anomBody}>
                <div style={awStyles.anomTopLine}>
                  <span style={awStyles.anomCarrier}>{a.carrier}</span>
                  <span style={awStyles.anomTitle}>{a.title}</span>
                </div>
                <div style={awStyles.anomDesc}>{a.body}</div>
              </div>
              <a href="#" style={awStyles.anomLink}>
                Review
                <i data-lucide="arrow-right" style={{width:12,height:12}}/>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* ============== JE ============== */}
      <Section
        index="04"
        title="Journal entry preview"
        sub="JE-2604-014 · auto-reversing on May 1, 2026 · ready to post"
      >
        <JournalEntry />
      </Section>
    </div>
  );
};

// --- Atoms -----------------------------------------------------------------
const Stat = ({ label, value, sub }) => (
  <div style={awStyles.stat}>
    <div style={awStyles.statLabel}>{label}</div>
    <div style={awStyles.statValue}>{value}</div>
    <div style={awStyles.statSub}>{sub}</div>
  </div>
);

const TinyTabs = ({ items, active }) => (
  <div style={awStyles.tabs}>
    {items.map((it, i) => (
      <button key={it} style={{...awStyles.tab, ...(i === active ? awStyles.tabOn : {})}}>{it}</button>
    ))}
  </div>
);

// --- Styles ----------------------------------------------------------------
const awStyles = {
  main: {
    flex: 1, minWidth: 0,
    background: '#FCFAF5',           // near-white workspace surface
    padding: '28px 36px 80px',
    display: 'flex', flexDirection: 'column', gap: 40,
    minHeight: 'calc(100vh - 56px)',
  },

  // ---------- Hero ----------
  hero: {
    display:'flex', flexDirection:'column', gap: 18,
    paddingBottom: 28,
    borderBottom: '1px solid var(--border)',
  },
  heroEyebrow: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    fontSize: 11, fontWeight: 600, color: 'var(--fg-3)',
    letterSpacing: '0.14em', textTransform: 'uppercase',
    fontFamily: 'var(--font-sans)',
  },
  eyeBullet: { width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' },

  heroRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24 },
  heroLeft: { display: 'flex', flexDirection: 'column', gap: 6 },
  h1: {
    fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
    color: 'var(--fg-3)', margin: 0, letterSpacing: 0,
  },
  heroNumberRow: { display: 'flex', alignItems: 'baseline', gap: 18 },
  heroNumber: {
    fontFamily: 'var(--font-sans)', fontSize: 56, fontWeight: 600,
    color: 'var(--fg-1)', letterSpacing: '-0.025em', lineHeight: 1,
    fontVariantNumeric: 'tabular-nums', fontFeatureSettings: '"tnum" 1, "cv11" 1',
  },
  heroDelta: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 500,
    color: 'var(--rf-rust-500)',
    fontVariantNumeric: 'tabular-nums',
  },
  heroRight: { },
  heroChip: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--fg-2)',
    padding: '7px 11px', background: 'var(--bg-card)',
    border: '1px solid var(--border)', borderRadius: 'var(--r-pill)',
  },
  heroChipDim: { color: 'var(--fg-4)' },

  heroStats: {
    display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
    marginTop: 18, gap: 0,
  },
  stat: {
    padding: '0 18px 0 0',
    borderRight: '1px solid var(--border)',
    display: 'flex', flexDirection: 'column', gap: 4,
  },
  statLabel: {
    fontSize: 11, fontWeight: 500, color: 'var(--fg-3)',
    letterSpacing: 0, textTransform: 'none',
  },
  statValue: {
    fontSize: 20, fontWeight: 600, fontFamily: 'var(--font-sans)',
    color: 'var(--fg-1)', letterSpacing: '-0.01em',
    fontVariantNumeric: 'tabular-nums',
  },
  statSub: { fontSize: 11, color: 'var(--fg-3)' },

  // ---------- Section ----------
  section: { display:'flex', flexDirection:'column', gap: 14 },
  sectionHead: {
    display:'flex', justifyContent:'space-between', alignItems:'center', gap: 16,
    paddingBottom: 10, borderBottom: '1px solid var(--border)',
  },
  sectionHeadLeft: { display: 'flex', alignItems: 'baseline', gap: 14 },
  sectionIndex: {
    fontSize: 11, fontWeight: 600, color: 'var(--fg-4)',
    fontFamily: 'var(--font-mono)', letterSpacing: '0.1em',
  },
  sectionTitle: {
    fontFamily:'var(--font-sans)', fontSize: 14, fontWeight: 600,
    color: 'var(--fg-1)', margin: 0,
  },
  sectionSub: { fontSize: 12, color: 'var(--fg-3)', marginTop: 2 },
  sectionBody: { },

  // ---------- Carrier table ----------
  carrierTable: { width: '100%', borderCollapse: 'collapse', tableLayout: 'auto' },
  cth: {
    padding: '8px 12px', textAlign: 'left', fontSize: 10, fontWeight: 600,
    letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg-3)',
    borderBottom: '1px solid var(--border)',
  },
  crow: { borderBottom: '1px solid var(--border)', cursor: 'pointer', transition: 'background 120ms ease-out' },
  crowOn: { background: '#F7F3E9' },
  ctd: { padding: '12px 12px', fontSize: 13, color: 'var(--fg-2)', verticalAlign: 'middle' },
  ctdFirst: { padding: '12px 12px 12px 14px', fontSize: 13, color: 'var(--fg-2)', verticalAlign: 'middle' },
  ctdMono: { fontFamily: 'var(--font-mono)', fontFeatureSettings: '"tnum" 1', fontVariantNumeric: 'tabular-nums' },
  totalRow: { borderTop: '1.5px solid var(--border-ink)', background: '#FAF7EF' },
  statusDot: { display: 'inline-block', width: 6, height: 6, borderRadius: '50%', marginRight: 7, verticalAlign: 'middle' },

  carrierCell: { display:'flex', alignItems:'center', gap: 12 },
  carrierBar: { width: 3, height: 28, borderRadius: 2, flexShrink: 0 },
  carrierName: { fontSize: 13.5, fontWeight: 600, color: 'var(--fg-1)' },
  carrierRegion: { fontSize: 11.5, color: 'var(--fg-3)', marginTop: 2 },

  driverRow: { background: '#F7F3E9', borderBottom: '1px solid var(--border)' },
  driverGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, padding: '6px 0 0' },
  driverItem: { display: 'flex', flexDirection: 'column', gap: 3, paddingLeft: 12, borderLeft: '1.5px solid var(--border-strong)' },
  driverLabel: { fontSize: 11, color: 'var(--fg-3)' },
  driverValue: { fontSize: 14, fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--fg-1)', fontVariantNumeric: 'tabular-nums' },

  // ---------- Tabs / pills ----------
  tabs: { display: 'inline-flex', gap: 2, background: 'var(--rf-bone-200)', padding: 3, borderRadius: 'var(--r-pill)' },
  tab: { padding: '5px 12px', fontSize: 12, fontWeight: 500, color: 'var(--fg-3)', background: 'transparent', border: 'none', borderRadius: 'var(--r-pill)', cursor: 'pointer' },
  tabOn: { background: 'var(--bg-card)', color: 'var(--fg-1)', boxShadow: 'var(--shadow-xs)' },
  countPill: { fontSize: 12, color: 'var(--fg-2)', padding: '4px 10px', background: 'var(--rf-bone-200)', borderRadius: 'var(--r-pill)' },

  // ---------- Anomalies ----------
  anomList: { listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column' },
  anomItem: {
    display: 'grid', gridTemplateColumns: '12px 1fr auto', gap: 14, alignItems: 'center',
    padding: '12px 0', borderBottom: '1px solid var(--border)',
  },
  sevDot: { width: 8, height: 8, borderRadius: '50%' },
  anomBody: { minWidth: 0 },
  anomTopLine: { display:'flex', alignItems:'center', gap: 10 },
  anomCarrier: { fontSize: 10, fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--fg-3)', padding: '2px 6px', background: 'var(--rf-bone-200)', borderRadius: 3, letterSpacing: '0.04em' },
  anomTitle: { fontSize: 13, fontWeight: 600, color: 'var(--fg-1)' },
  anomDesc: { fontSize: 12, color: 'var(--fg-3)', marginTop: 3, lineHeight: 1.5 },
  anomLink: { display:'inline-flex', alignItems:'center', gap: 4, fontSize: 12, fontWeight: 500, color: 'var(--fg-1)' },
};

window.AccrualWorkspace = AccrualWorkspace;
