// JournalEntry.jsx — clean JE preview. Header provided by parent <Section>.
const JE_LINES = [
  { account: '5210 · Freight - Outbound · Peak',      debit: 31840.00, credit: 0,        memo: 'Peak · Apr 2026 accrual' },
  { account: '5210 · Freight - Outbound · Heartland', debit: 28210.50, credit: 0,        memo: 'Heartland · Apr 2026 accrual' },
  { account: '5210 · Freight - Outbound · Coastal',   debit: 24755.25, credit: 0,        memo: 'Coastal · Apr 2026 accrual' },
  { account: '2110 · Accrued Freight',                debit: 0,        credit: 84805.75, memo: 'Offset · monthly reversal' },
];

const JournalEntry = () => (
  <div style={jeStyles.wrap}>
    <table style={jeStyles.table}>
      <thead>
        <tr>
          <th style={jeStyles.th}>Account</th>
          <th style={{...jeStyles.th, textAlign:'right'}}>Debit</th>
          <th style={{...jeStyles.th, textAlign:'right'}}>Credit</th>
          <th style={jeStyles.th}>Memo</th>
        </tr>
      </thead>
      <tbody>
        {JE_LINES.map((l, i) => (
          <tr key={i} style={jeStyles.row}>
            <td style={jeStyles.td}>{l.account}</td>
            <td style={{...jeStyles.td, ...jeStyles.tdMono, textAlign:'right'}}>
              {l.debit > 0 ? `$${l.debit.toLocaleString('en-US', {minimumFractionDigits:2})}` : <span style={jeStyles.dim}>—</span>}
            </td>
            <td style={{...jeStyles.td, ...jeStyles.tdMono, textAlign:'right'}}>
              {l.credit > 0 ? `$${l.credit.toLocaleString('en-US', {minimumFractionDigits:2})}` : <span style={jeStyles.dim}>—</span>}
            </td>
            <td style={{...jeStyles.td, color: 'var(--fg-3)'}}>{l.memo}</td>
          </tr>
        ))}
        <tr style={jeStyles.totalRow}>
          <td style={{...jeStyles.td, fontWeight: 600}}>Total</td>
          <td style={{...jeStyles.td, ...jeStyles.tdMono, textAlign:'right', fontWeight:600}}>$84,805.75</td>
          <td style={{...jeStyles.td, ...jeStyles.tdMono, textAlign:'right', fontWeight:600}}>$84,805.75</td>
          <td style={{...jeStyles.td, color: 'var(--rf-pine-600)', fontWeight: 600, fontSize: 12}}>Balanced</td>
        </tr>
      </tbody>
    </table>

    <footer style={jeStyles.foot}>
      <div style={jeStyles.footMeta}>
        Period · April 2026 &nbsp;·&nbsp; Reversal · May 1, 2026 &nbsp;·&nbsp; Source · Ledger v1.4
      </div>
      <div style={jeStyles.footActions}>
        <button style={jeStyles.ghost}>Save draft</button>
        <button style={jeStyles.primary}>
          <i data-lucide="upload" style={{width:13,height:13}} />
          Post to NetSuite
        </button>
      </div>
    </footer>
  </div>
);

const jeStyles = {
  wrap: { },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '10px 12px 10px 0', textAlign: 'left', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--fg-3)', borderBottom: '1px solid var(--border)' },
  row: { borderBottom: '1px solid var(--border)' },
  totalRow: { borderTop: '2px solid var(--border-ink)' },
  td: { padding: '14px 12px 14px 0', fontSize: 13.5, color: 'var(--fg-2)' },
  tdMono: { fontFamily: 'var(--font-mono)', color: 'var(--fg-1)', fontFeatureSettings: '"tnum" 1' },
  dim: { color: 'var(--fg-4)' },

  foot: { display:'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 18, marginTop: 4 },
  footMeta: { fontSize: 11, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' },
  footActions: { display:'flex', gap: 8 },
  ghost: { display:'inline-flex', alignItems:'center', gap:6, fontSize: 12, padding: '8px 14px', background:'transparent', border: '1px solid var(--border-ink)', borderRadius: 'var(--r-md)', cursor:'pointer', color:'var(--fg-1)', fontWeight: 500 },
  primary: { display:'inline-flex', alignItems:'center', gap:6, fontSize: 12, padding: '8px 14px', background: 'var(--rf-stone-900)', color: 'var(--rf-bone-50)', border:'none', borderRadius:'var(--r-md)', cursor:'pointer', fontWeight: 600 },
};

window.JournalEntry = JournalEntry;
