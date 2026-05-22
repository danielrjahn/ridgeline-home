// Subscribe.jsx — granite-card CTA module.
const Subscribe = () => (
  <section id="subscribe" style={subStyles.section}>
    <div style={subStyles.card}>
      <div style={subStyles.copy}>
        <div style={subStyles.eyebrow}>
          <span style={subStyles.dot} />
          Subscribe &amp; save 15%
        </div>
        <h2 style={subStyles.headline}>
          One pack on the porch,<br />
          <em style={subStyles.em}>every four weeks.</em>
        </h2>
        <p style={subStyles.body}>
          Mix and match the line. Pause, skip, or cancel from your account — no email gymnastics.
          Ships free in the lower 48.
        </p>
      </div>
      <div style={subStyles.form}>
        <div style={subStyles.field}>
          <label style={subStyles.label}>Cadence</label>
          <div style={subStyles.segWrap}>
            <button style={{...subStyles.seg, ...subStyles.segOn}}>Every 4 weeks</button>
            <button style={subStyles.seg}>6 weeks</button>
            <button style={subStyles.seg}>8 weeks</button>
          </div>
        </div>
        <div style={subStyles.field}>
          <label style={subStyles.label}>Email</label>
          <input style={subStyles.input} placeholder="you@somewhere.co" />
        </div>
        <button style={subStyles.submit}>Start a subscription</button>
        <div style={subStyles.fine}>No long-term commitment. Cancel anytime.</div>
      </div>
    </div>
  </section>
);

const subStyles = {
  section: { maxWidth: 'var(--container-w)', margin: '0 auto', padding: '60px 24px 80px' },
  card: {
    background: 'var(--rf-stone-900)',
    borderRadius: 'var(--r-xl)',
    padding: '56px 56px',
    display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 56,
    color: 'var(--rf-bone-50)',
    position: 'relative', overflow: 'hidden',
  },
  copy: { },
  eyebrow: {
    display:'inline-flex', alignItems:'center', gap: 8,
    fontSize: 11, fontWeight: 600, color: 'var(--rf-ochre-300)',
    letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 18,
  },
  dot: { width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' },
  headline: {
    fontFamily: 'var(--font-display)', fontSize: 56, fontWeight: 400,
    lineHeight: 1, letterSpacing: '-0.02em', margin: 0,
  },
  em: { fontStyle: 'italic', color: 'var(--rf-ochre-300)' },
  body: { fontSize: 16, lineHeight: 1.6, color: 'var(--rf-sand-400)', marginTop: 18, maxWidth: 420 },
  form: { display:'flex', flexDirection:'column', gap: 16, justifyContent: 'center' },
  field: { },
  label: { display:'block', fontSize: 11, color: 'var(--rf-sand-400)', textTransform:'uppercase', letterSpacing: '0.1em', marginBottom: 8 },
  segWrap: { display:'flex', gap: 6, background: '#2A2722', padding: 4, borderRadius: 'var(--r-pill)' },
  seg: {
    flex: 1, padding: '8px 12px', fontSize: 12, fontWeight: 500,
    background: 'transparent', color: 'var(--rf-sand-400)',
    border: 'none', borderRadius: 'var(--r-pill)', cursor: 'pointer',
  },
  segOn: { background: 'var(--rf-bone-50)', color: 'var(--rf-stone-900)' },
  input: {
    width: '100%', padding: '12px 14px',
    background: '#2A2722', border: '1px solid #3D3830', borderRadius: 'var(--r-md)',
    color: 'var(--rf-bone-50)', fontSize: 14, fontFamily: 'var(--font-sans)',
    boxSizing: 'border-box',
  },
  submit: {
    padding: '14px 22px', background: 'var(--accent)', color: 'var(--accent-fg)',
    border: 'none', borderRadius: 'var(--r-md)',
    fontSize: 15, fontWeight: 600, cursor: 'pointer',
  },
  fine: { fontSize: 11, color: 'var(--rf-sand-400)', textAlign: 'center' },
};

window.Subscribe = Subscribe;
