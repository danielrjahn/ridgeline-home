// ShipmentTable.jsx — line-level shipment table feeding the accrual.
// Header is provided by the parent <Section> wrapper.
const SHIPMENTS = [
  { id: 'SHP-2604-018', date: 'Apr 28', carrier: 'PEAK',  dest: 'Bozeman, MT',         weight: 1840, units: 240, service: 'LTL',    acc: ['liftgate'],            est: 412.18 },
  { id: 'SHP-2604-019', date: 'Apr 28', carrier: 'HEART', dest: 'Madison, WI',         weight: 620,  units: 84,  service: 'LTL',    acc: [],                       est: 188.40 },
  { id: 'SHP-2604-020', date: 'Apr 29', carrier: 'COAST', dest: 'Eugene, OR',          weight: 220,  units: 30,  service: 'Parcel', acc: ['residential'],         est: 84.62, flag: 'zone-mismatch' },
  { id: 'SHP-2604-021', date: 'Apr 29', carrier: 'PEAK',  dest: 'Salt Lake City, UT',  weight: 2480, units: 312, service: 'LTL',    acc: [],                       est: 612.94 },
  { id: 'SHP-2604-022', date: 'Apr 30', carrier: 'HEART', dest: 'St. Paul, MN',        weight: 940,  units: 120, service: 'LTL',    acc: ['appointment'],          est: 311.55 },
  { id: 'SHP-2604-023', date: 'Apr 30', carrier: 'COAST', dest: 'San Diego, CA',       weight: 1180, units: 156, service: 'LTL',    acc: ['residential','inside'], est: 488.20, flag: 'svc-name' },
  { id: 'SHP-2604-024', date: 'Apr 30', carrier: 'PEAK',  dest: 'Idaho Falls, ID',     weight: 380,  units: 48,  service: 'Parcel', acc: [],                       est: 96.10 },
];

const CARRIER_COLOR = { PEAK: '#C9883B', HEART: '#2D4A3A', COAST: '#4F6E89' };

const ShipmentTable = () => (
  <table style={stStyles.table}>
    <thead>
      <tr>
        <th style={stStyles.th}>Shipment</th>
        <th style={stStyles.th}>Date</th>
        <th style={stStyles.th}>Carrier</th>
        <th style={stStyles.th}>Destination</th>
        <th style={{...stStyles.th, textAlign:'right'}}>Weight</th>
        <th style={{...stStyles.th, textAlign:'right'}}>Units</th>
        <th style={stStyles.th}>Service</th>
        <th style={stStyles.th}>Accessorials</th>
        <th style={{...stStyles.th, textAlign:'right'}}>Est. cost</th>
      </tr>
    </thead>
    <tbody>
      {SHIPMENTS.map(s => (
        <tr key={s.id} style={stStyles.row}>
          <td style={{...stStyles.td, ...stStyles.tdMono}}>
            {s.id}
            {s.flag && <span style={stStyles.flagDot} title={s.flag} />}
          </td>
          <td style={{...stStyles.td, color: 'var(--fg-3)'}}>{s.date}</td>
          <td style={stStyles.td}>
            <span style={{...stStyles.carrierTag, color: CARRIER_COLOR[s.carrier]}}>
              <span style={{...stStyles.carrierTagDot, background: CARRIER_COLOR[s.carrier]}} />
              {s.carrier}
            </span>
          </td>
          <td style={stStyles.td}>{s.dest}</td>
          <td style={{...stStyles.td, ...stStyles.tdMono, textAlign:'right'}}>{s.weight.toLocaleString()}</td>
          <td style={{...stStyles.td, ...stStyles.tdMono, textAlign:'right', color: 'var(--fg-3)'}}>{s.units}</td>
          <td style={{...stStyles.td, color: 'var(--fg-3)'}}>{s.service}</td>
          <td style={stStyles.td}>
            {s.acc.length === 0
              ? <span style={stStyles.dim}>—</span>
              : <span style={stStyles.accList}>{s.acc.join(' · ')}</span>
            }
          </td>
          <td style={{...stStyles.td, ...stStyles.tdMono, textAlign:'right', fontWeight: 600, color: 'var(--fg-1)'}}>
            ${s.est.toFixed(2)}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

const stStyles = {
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '10px 12px 10px 0', textAlign: 'left', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--fg-3)', borderBottom: '1px solid var(--border)' },
  row: { borderBottom: '1px solid var(--border)' },
  td: { padding: '13px 12px 13px 0', fontSize: 13, color: 'var(--fg-2)', verticalAlign: 'middle' },
  tdMono: { fontFamily: 'var(--font-mono)', color: 'var(--fg-1)', fontFeatureSettings: '"tnum" 1' },
  dim: { color: 'var(--fg-4)' },
  flagDot: { display:'inline-block', width: 6, height: 6, borderRadius: '50%', background: 'var(--rf-rust-500)', marginLeft: 8, verticalAlign: 'middle' },
  carrierTag: { display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, letterSpacing: '0.04em' },
  carrierTagDot: { width: 6, height: 6, borderRadius: '50%' },
  accList: { fontSize: 12, color: 'var(--fg-3)' },
};

window.ShipmentTable = ShipmentTable;
