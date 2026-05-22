// Footer.jsx — site footer.
const Footer = () => (
  <footer style={footStyles.foot}>
    <div style={footStyles.inner}>
      <div style={footStyles.brandCol}>
        <img src="../../assets/logo-wordmark.svg" alt="Ridgeline Foods" style={{height: 44, color: 'var(--fg-1)', marginLeft: -6}} />
        <p style={footStyles.tag}>Premium snacks for the long carry. Denver, CO.</p>
        <div style={footStyles.social}>
          <a href="#" style={footStyles.socialBtn} aria-label="Instagram"><i data-lucide="instagram" style={{width:16,height:16}}/></a>
          <a href="#" style={footStyles.socialBtn} aria-label="YouTube"><i data-lucide="youtube" style={{width:16,height:16}}/></a>
          <a href="#" style={footStyles.socialBtn} aria-label="Strava"><i data-lucide="activity" style={{width:16,height:16}}/></a>
        </div>
      </div>
      <FooterCol head="Shop" items={['Trail mixes','Nut butters','Protein bars','Variety packs','Gift cards']} />
      <FooterCol head="Learn" items={['Our sourcing','Field notes','Recipes','Sustainability','FAQ']} />
      <FooterCol head="Wholesale" items={['For grocers','For outfitters','For corporate','Become a stockist']} />
      <FooterCol head="Company" items={['About','Press','Careers','Contact']} />
    </div>
    <div style={footStyles.legal}>
      <div>© 2026 Ridgeline Foods, PBC · Denver, CO</div>
      <div style={footStyles.legalLinks}>
        <a href="#">Terms of Service</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Accessibility</a>
      </div>
    </div>
  </footer>
);

const FooterCol = ({head, items}) => (
  <div>
    <div style={footStyles.colHead}>{head}</div>
    <ul style={footStyles.list}>
      {items.map(i => <li key={i}><a href="#" style={footStyles.colLink}>{i}</a></li>)}
    </ul>
  </div>
);

const footStyles = {
  foot: { background: 'var(--rf-bone-200)', borderTop: '1px solid var(--border)', marginTop: 60 },
  inner: {
    maxWidth: 'var(--container-w)', margin: '0 auto', padding: '64px 24px 40px',
    display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1fr', gap: 40,
  },
  brandCol: { display: 'flex', flexDirection:'column', gap: 16, color: 'var(--fg-1)' },
  tag: { fontSize: 13, color: 'var(--fg-2)', maxWidth: 240, margin: 0, lineHeight: 1.55 },
  social: { display:'flex', gap: 8, marginTop: 8 },
  socialBtn: {
    width: 34, height: 34, borderRadius: '50%',
    background: '#fff', border: '1px solid var(--border)',
    display:'inline-flex', alignItems:'center', justifyContent:'center',
    color: 'var(--fg-1)',
  },
  colHead: { fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--fg-1)', marginBottom: 14 },
  list: { listStyle:'none', padding: 0, margin: 0, display:'flex', flexDirection:'column', gap: 10 },
  colLink: { fontSize: 14, color: 'var(--fg-2)' },
  legal: {
    maxWidth: 'var(--container-w)', margin: '0 auto', padding: '20px 24px 36px',
    borderTop: '1px solid var(--border)',
    display:'flex', justifyContent:'space-between', alignItems:'center',
    fontSize: 12, color: 'var(--fg-3)', flexWrap: 'wrap', gap: 12,
  },
  legalLinks: { display:'flex', gap: 22 },
};

window.Footer = Footer;
