// Nav.jsx — sticky top nav for the Ridgeline marketing site.
const Nav = () => {
  const [cart, setCart] = React.useState(2);
  return (
    <header style={navStyles.bar}>
      <div style={navStyles.inner}>
        <a href="#" style={navStyles.brand}>
          <img src="../../assets/mark-ridge.svg" alt="" style={{height: 18, color: '#1F1D18'}} />
          <span style={navStyles.brandWord}>Ridgeline</span>
        </a>
        <nav style={navStyles.links}>
          <a href="#shop" style={navStyles.link}>Shop</a>
          <a href="#subscribe" style={navStyles.link}>Subscribe</a>
          <a href="#story" style={navStyles.link}>Our story</a>
          <a href="#field" style={navStyles.link}>Field notes</a>
          <a href="#wholesale" style={navStyles.link}>Wholesale</a>
        </nav>
        <div style={navStyles.actions}>
          <button style={navStyles.iconBtn} aria-label="Search">
            <i data-lucide="search" style={{width:18, height:18}} />
          </button>
          <button style={navStyles.iconBtn} aria-label="Account">
            <i data-lucide="user" style={{width:18, height:18}} />
          </button>
          <button style={navStyles.cartBtn} onClick={() => setCart(c => c+1)} aria-label="Cart">
            <i data-lucide="shopping-bag" style={{width:16, height:16}} />
            <span style={navStyles.cartNum}>{cart}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

const navStyles = {
  bar: {
    position: 'sticky', top: 0, zIndex: 50,
    background: 'rgba(244, 239, 230, 0.82)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    borderBottom: '1px solid var(--border)',
  },
  inner: {
    maxWidth: 'var(--container-w)', margin: '0 auto',
    padding: '14px 24px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    gap: 20,
  },
  brand: { display:'flex', alignItems:'center', gap: 10, color: 'var(--fg-1)' },
  brandWord: {
    fontFamily: 'var(--font-display)',
    fontStyle: 'italic',
    fontSize: 26,
    letterSpacing: '-0.01em',
    lineHeight: 1,
  },
  links: { display: 'flex', gap: 26 },
  link: {
    fontSize: 14, color: 'var(--fg-1)',
    fontWeight: 500,
    letterSpacing: '0.01em',
    transition: 'color var(--dur-fast) var(--ease-out)',
  },
  actions: { display:'flex', alignItems:'center', gap: 6 },
  iconBtn: {
    width: 36, height: 36, borderRadius: 'var(--r-pill)',
    background: 'transparent', border: 'none',
    color: 'var(--fg-1)', cursor: 'pointer',
    display: 'inline-flex', alignItems:'center', justifyContent:'center',
  },
  cartBtn: {
    height: 36, padding: '0 14px 0 12px',
    borderRadius: 'var(--r-pill)',
    background: 'var(--rf-stone-900)', color: 'var(--rf-bone-50)',
    border: 'none', cursor: 'pointer',
    display:'inline-flex', alignItems:'center', gap: 8,
    fontSize: 13, fontWeight: 500,
  },
  cartNum: { fontFamily: 'var(--font-mono)', fontSize: 12 },
};

window.Nav = Nav;
