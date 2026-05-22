// Hero.jsx — display serif headline, topo backdrop, two CTAs, product still-life.
const Hero = () => (
  <section style={heroStyles.section}>
    <div style={heroStyles.topo} />
    <div style={heroStyles.inner}>
      <div style={heroStyles.copy}>
        <div style={heroStyles.eyebrow}>
          <span style={heroStyles.dot} />
          Spring 2026 batch · shipping from Denver
        </div>
        <h1 style={heroStyles.headline}>
          Made for the<br />
          <em style={heroStyles.em}>long carry.</em>
        </h1>
        <p style={heroStyles.lede}>
          Trail mixes, nut butters, and protein bars built from real ingredients,
          packed at altitude, and priced for the people who actually carry them.
        </p>
        <div style={heroStyles.ctaRow}>
          <button style={heroStyles.ctaPrimary}>
            Shop the basin
            <i data-lucide="arrow-right" style={{width:16, height:16}} />
          </button>
          <button style={heroStyles.ctaGhost}>How we source</button>
        </div>
        <div style={heroStyles.proof}>
          <ProofItem n="6" l="ingredients, max" />
          <ProofItem n="12g" l="protein per bar" />
          <ProofItem n="100%" l="compostable wrappers" />
        </div>
      </div>
      <div style={heroStyles.art}>
        <div style={heroStyles.artCard}>
          <img src="../../assets/illustration-jar.svg" alt="" style={{height: 280}} />
        </div>
      </div>
    </div>
  </section>
);

const ProofItem = ({n, l}) => (
  <div style={heroStyles.proofItem}>
    <div style={heroStyles.proofN}>{n}</div>
    <div style={heroStyles.proofL}>{l}</div>
  </div>
);

const heroStyles = {
  section: { position:'relative', overflow:'hidden', background: 'var(--bg)' },
  topo: {
    position:'absolute', inset: 0,
    backgroundImage: 'url(../../assets/pattern-topo.svg)',
    backgroundSize: 'cover',
    opacity: 0.55,
    pointerEvents: 'none',
  },
  inner: {
    position:'relative', maxWidth: 'var(--container-w)', margin: '0 auto',
    padding: '80px 24px 96px',
    display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 48, alignItems: 'center',
  },
  copy: { },
  eyebrow: {
    display:'inline-flex', alignItems:'center', gap: 8,
    fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600,
    color: 'var(--fg-3)', letterSpacing: '0.06em', textTransform: 'uppercase',
    marginBottom: 22,
  },
  dot: { width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' },
  headline: {
    fontFamily: 'var(--font-display)', fontSize: 'clamp(56px, 8vw, 96px)',
    fontWeight: 400, lineHeight: 0.96, letterSpacing: '-0.02em',
    color: 'var(--fg-1)', margin: 0,
  },
  em: { fontStyle: 'italic', color: 'var(--accent)' },
  lede: {
    fontFamily: 'var(--font-sans)', fontSize: 18, lineHeight: 1.55,
    color: 'var(--fg-2)', marginTop: 22, maxWidth: 480,
  },
  ctaRow: { display:'flex', gap: 12, marginTop: 30 },
  ctaPrimary: {
    display:'inline-flex', alignItems:'center', gap: 10,
    padding: '14px 22px', borderRadius: 'var(--r-md)',
    background: 'var(--rf-stone-900)', color: 'var(--rf-bone-50)',
    border: 'none', fontSize: 15, fontWeight: 500, cursor: 'pointer',
  },
  ctaGhost: {
    padding: '14px 22px', borderRadius: 'var(--r-md)',
    background: 'transparent', color: 'var(--fg-1)',
    border: '1px solid var(--border-ink)',
    fontSize: 15, fontWeight: 500, cursor: 'pointer',
  },
  proof: { display:'flex', gap: 36, marginTop: 56 },
  proofItem: { },
  proofN: {
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 40, lineHeight: 1, color: 'var(--accent)', letterSpacing: '-0.02em',
  },
  proofL: { fontSize: 12, color: 'var(--fg-3)', marginTop: 6, letterSpacing: '0.02em' },
  art: { display:'flex', justifyContent: 'center' },
  artCard: {
    width: 360, height: 360, borderRadius: '50%',
    background: 'var(--rf-bone-200)',
    display:'flex', alignItems:'center', justifyContent:'center',
    boxShadow: 'var(--shadow-lg)',
  },
};

window.Hero = Hero;
