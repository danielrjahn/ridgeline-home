// TopBar.jsx — Ledger top bar with breadcrumb, status pill, actions.
const TopBar = () => (
  <header style={tbStyles.bar}>
    <div style={tbStyles.crumbs}>
      <span style={tbStyles.crumbDim}>Accruals</span>
      <i data-lucide="chevron-right" style={{width: 12, height: 12, color: 'var(--fg-4)'}} />
      <span style={tbStyles.crumb}>Freight · April 2026</span>
      <span style={tbStyles.status}>
        <span style={tbStyles.statusDot} />
        Provisional
      </span>
    </div>

    <div style={tbStyles.search}>
      <i data-lucide="search" style={{width:14, height:14, color:'var(--fg-3)'}} />
      <input placeholder="Search shipments, SKUs, GL accounts…" style={tbStyles.searchInput} />
      <span style={tbStyles.kbd}>⌘K</span>
    </div>

    <div style={tbStyles.actions}>
      <button style={tbStyles.iconBtn} aria-label="Notifications">
        <i data-lucide="bell" style={{width:16, height:16}} />
        <span style={tbStyles.bellDot} />
      </button>
      <button style={tbStyles.ghost}>
        <i data-lucide="download" style={{width:14, height:14}} />
        Export
      </button>
      <button style={tbStyles.primary}>
        <i data-lucide="check" style={{width:14, height:14}} />
        Book accrual
      </button>
    </div>
  </header>
);

const tbStyles = {
  bar: {
    position: 'sticky', top: 0, zIndex: 20,
    height: 56, background: 'var(--bg-elev)',
    borderBottom: '1px solid var(--border)',
    display: 'flex', alignItems: 'center', gap: 18,
    padding: '0 20px',
  },
  crumbs: { display:'flex', alignItems:'center', gap: 8 },
  crumbDim: { fontSize: 13, color: 'var(--fg-3)' },
  crumb: { fontSize: 13, fontWeight: 600, color: 'var(--fg-1)' },
  status: {
    display:'inline-flex', alignItems:'center', gap: 6,
    background: 'var(--rf-ochre-100)', color: 'var(--rf-ochre-800)',
    fontSize: 11, fontWeight: 600, padding: '4px 10px',
    borderRadius: 'var(--r-pill)', marginLeft: 10,
    letterSpacing: '0.02em',
  },
  statusDot: { width:6, height:6, borderRadius: '50%', background: 'var(--accent)' },

  search: {
    flex: 1, maxWidth: 440,
    display:'flex', alignItems:'center', gap: 8,
    background: 'var(--rf-bone-100)', border: '1px solid var(--border)',
    borderRadius: 'var(--r-md)', padding: '7px 12px',
  },
  searchInput: { flex:1, border:'none', background:'transparent', outline:'none', fontSize: 13, fontFamily: 'var(--font-sans)', color: 'var(--fg-1)' },
  kbd: { fontFamily:'var(--font-mono)', fontSize: 10, color: 'var(--fg-3)', padding: '2px 6px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 4 },

  actions: { display:'flex', alignItems:'center', gap: 8, marginLeft: 'auto' },
  iconBtn: {
    position:'relative', width: 34, height: 34, borderRadius: 'var(--r-sm)',
    background: 'transparent', border: 'none', cursor: 'pointer',
    color: 'var(--fg-2)',
    display:'inline-flex', alignItems:'center', justifyContent:'center',
  },
  bellDot: { position:'absolute', top: 9, right: 10, width: 6, height: 6, borderRadius: '50%', background: 'var(--rf-rust-500)' },
  ghost: {
    display:'inline-flex', alignItems:'center', gap: 6,
    height: 34, padding: '0 12px', fontSize: 13, fontWeight: 500,
    color: 'var(--fg-1)', background:'transparent',
    border:'1px solid var(--border-ink)', borderRadius: 'var(--r-md)',
    cursor: 'pointer',
  },
  primary: {
    display:'inline-flex', alignItems:'center', gap: 6,
    height: 34, padding: '0 14px', fontSize: 13, fontWeight: 600,
    color: 'var(--accent-fg)', background: 'var(--accent)',
    border:'none', borderRadius: 'var(--r-md)', cursor: 'pointer',
  },
};

window.TopBar = TopBar;
