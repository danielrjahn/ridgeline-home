// Sidebar.jsx — Ledger left navigation.
const Sidebar = ({active = 'accruals', onChange = () => {}}) => {
  const sections = [
    {
      label: 'Workspace',
      items: [
        { id: 'close', icon: 'calendar-check', text: 'Close checklist', meta: '6 / 23' },
        { id: 'accruals', icon: 'calculator', text: 'Accruals', meta: '3 open' },
        { id: 'recon', icon: 'git-compare-arrows', text: 'Reconciliations', meta: null },
      ],
    },
    {
      label: 'Data',
      items: [
        { id: 'carriers', icon: 'truck', text: 'Carriers', meta: '3' },
        { id: 'shipments', icon: 'package', text: 'Shipments', meta: '160' },
        { id: 'invoices', icon: 'receipt', text: 'Invoices', meta: null },
      ],
    },
    {
      label: 'Output',
      items: [
        { id: 'je', icon: 'file-text', text: 'Journal entries', meta: '12' },
        { id: 'reports', icon: 'chart-line', text: 'Reports', meta: null },
      ],
    },
  ];

  return (
    <aside style={sbStyles.bar}>
      <div style={sbStyles.brand}>
        <img src="../../assets/logo-monogram.svg" alt="" style={{width: 28, height: 28, color: 'var(--rf-stone-900)'}} />
        <div>
          <div style={sbStyles.brandWord}>Ridgeline</div>
          <div style={sbStyles.brandSub}>Ledger · Finance ops</div>
        </div>
      </div>

      <div style={sbStyles.period}>
        <div style={sbStyles.periodLabel}>Active period</div>
        <div style={sbStyles.periodValue}>
          April 2026
          <i data-lucide="chevron-down" style={{width:14,height:14,marginLeft:6,verticalAlign:'middle'}} />
        </div>
        <div style={sbStyles.periodMeta}>Close by May 12 · BD 8</div>
      </div>

      <nav style={sbStyles.nav}>
        {sections.map(sec => (
          <div key={sec.label} style={sbStyles.section}>
            <div style={sbStyles.sectionLabel}>{sec.label}</div>
            {sec.items.map(it => (
              <a key={it.id} href="#"
                 onClick={(e) => { e.preventDefault(); onChange(it.id); }}
                 style={{...sbStyles.item, ...(active === it.id ? sbStyles.itemOn : {})}}>
                <i data-lucide={it.icon} style={{width:16,height:16,strokeWidth:1.6,flexShrink:0}} />
                <span style={{flex:1}}>{it.text}</span>
                {it.meta && <span style={sbStyles.meta}>{it.meta}</span>}
              </a>
            ))}
          </div>
        ))}
      </nav>

      <div style={sbStyles.foot}>
        <div style={sbStyles.userRow}>
          <div style={sbStyles.avatar}>JR</div>
          <div style={{flex:1, minWidth:0}}>
            <div style={sbStyles.userName}>Jordan Rivera</div>
            <div style={sbStyles.userRole}>Senior Accountant</div>
          </div>
          <i data-lucide="settings" style={{width:14,height:14,color:'var(--fg-3)'}} />
        </div>
      </div>
    </aside>
  );
};

const sbStyles = {
  bar: {
    position: 'sticky', top: 0,
    width: 248, height: '100vh',
    background: 'var(--rf-bone-200)',
    borderRight: '1px solid var(--border)',
    display: 'flex', flexDirection: 'column',
    padding: '14px 0',
    flexShrink: 0,
  },
  brand: { display:'flex', alignItems:'center', gap: 10, padding: '6px 16px 14px' },
  brandWord: { fontFamily:'var(--font-display)', fontStyle:'italic', fontSize: 20, lineHeight: 1, color: 'var(--fg-1)' },
  brandSub: { fontSize: 10, color: 'var(--fg-3)', letterSpacing: '0.06em', textTransform:'uppercase', marginTop: 4 },

  period: { margin: '4px 12px 16px', padding: '10px 12px', background: 'var(--bg-card)', border:'1px solid var(--border)', borderRadius: 'var(--r-md)' },
  periodLabel: { fontSize: 10, color: 'var(--fg-3)', textTransform: 'uppercase', letterSpacing: '0.1em' },
  periodValue: { fontFamily:'var(--font-display)', fontStyle:'italic', fontSize: 20, color: 'var(--fg-1)', marginTop: 2 },
  periodMeta: { fontSize: 11, color: 'var(--fg-3)', marginTop: 4, fontFamily: 'var(--font-mono)' },

  nav: { flex: 1, overflowY: 'auto', padding: '0 8px' },
  section: { marginBottom: 18 },
  sectionLabel: { fontSize: 10, fontWeight: 600, color: 'var(--fg-3)', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '4px 8px 6px' },
  item: {
    display:'flex', alignItems:'center', gap: 10,
    padding: '7px 10px', borderRadius: 'var(--r-sm)',
    color: 'var(--fg-2)', fontSize: 13.5,
    transition: 'background var(--dur-fast) var(--ease-out)',
  },
  itemOn: { background: 'var(--rf-stone-900)', color: 'var(--rf-bone-50)', fontWeight: 500 },
  meta: { fontFamily: 'var(--font-mono)', fontSize: 11, opacity: 0.7 },

  foot: { padding: '12px 12px 4px', borderTop: '1px solid var(--border)' },
  userRow: { display:'flex', alignItems:'center', gap: 10 },
  avatar: { width: 30, height: 30, borderRadius: '50%', background: 'var(--accent)', color: 'var(--accent-fg)', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize: 11, fontWeight: 600 },
  userName: { fontSize: 13, fontWeight: 500, color: 'var(--fg-1)' },
  userRole: { fontSize: 11, color: 'var(--fg-3)' },
};

window.Sidebar = Sidebar;
