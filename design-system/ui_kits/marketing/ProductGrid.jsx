// ProductGrid.jsx — three product families.
const PRODUCTS = [
  { name: 'Basin Trail Mix', art: '../../assets/illustration-trailmix.svg', desc: 'Almonds, oats, cacao, dried cranberry, pumpkin seed.', price: '$14.00', sku: 'RDG-TM-08', tag: 'Best seller' },
  { name: 'Almond Butter', art: '../../assets/illustration-jar.svg', desc: 'Single-origin California almonds, slow-roasted. Nothing else.', price: '$18.00', sku: 'RDG-AB-12', tag: null },
  { name: 'Cacao + Sea Salt Bar', art: '../../assets/illustration-bar.svg', desc: '12 g plant protein. Cold-pressed, never extruded.', price: '$3.50', sku: 'RDG-PB-CS', tag: 'New' },
];

const ProductCard = ({ p }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <article
      style={{...pcStyles.card, transform: hover ? 'translateY(-4px)' : 'translateY(0)', boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-sm)'}}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
    >
      {p.tag && <span style={pcStyles.tag}>{p.tag}</span>}
      <div style={pcStyles.artWrap}>
        <img src={p.art} alt="" style={{maxHeight: p.art.includes('bar') ? 90 : 170, maxWidth: '85%'}} />
      </div>
      <div style={pcStyles.body}>
        <div style={pcStyles.sku}>{p.sku}</div>
        <h3 style={pcStyles.name}>{p.name}</h3>
        <p style={pcStyles.desc}>{p.desc}</p>
        <div style={pcStyles.foot}>
          <span style={pcStyles.price}>{p.price}</span>
          <button style={pcStyles.add}>
            Add to pack
            <i data-lucide="plus" style={{width:14, height:14}} />
          </button>
        </div>
      </div>
    </article>
  );
};

const ProductGrid = () => (
  <section id="shop" style={pcStyles.section}>
    <div style={pcStyles.head}>
      <div style={pcStyles.eyebrow}>Shop · the line</div>
      <h2 style={pcStyles.h2}>Three things, done well.</h2>
    </div>
    <div style={pcStyles.grid}>
      {PRODUCTS.map(p => <ProductCard key={p.sku} p={p} />)}
    </div>
  </section>
);

const pcStyles = {
  section: { maxWidth: 'var(--container-w)', margin: '0 auto', padding: '80px 24px' },
  head: { marginBottom: 36, display:'flex', flexDirection:'column', gap: 8 },
  eyebrow: { fontSize: 11, fontWeight: 600, color: 'var(--fg-3)', letterSpacing: '0.14em', textTransform: 'uppercase' },
  h2: { fontFamily: 'var(--font-display)', fontSize: 56, lineHeight: 1, letterSpacing: '-0.02em', fontWeight: 400, color: 'var(--fg-1)', margin: 0 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 },
  card: {
    position:'relative',
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: 'var(--r-lg)', overflow: 'hidden',
    transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
  },
  tag: {
    position:'absolute', top: 12, left: 12, zIndex: 2,
    background: 'var(--accent)', color: 'var(--accent-fg)',
    fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
    padding: '5px 9px', borderRadius: 'var(--r-pill)',
  },
  artWrap: {
    height: 220, background: 'var(--rf-bone-100)',
    display:'flex', alignItems:'center', justifyContent:'center',
    borderBottom: '1px solid var(--border)',
  },
  body: { padding: 18 },
  sku: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)', marginBottom: 6, letterSpacing: '0.02em' },
  name: { fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 26, fontWeight: 400, color: 'var(--fg-1)', margin: 0, letterSpacing: '-0.01em' },
  desc: { fontSize: 14, lineHeight: 1.5, color: 'var(--fg-2)', margin: '8px 0 18px' },
  foot: { display:'flex', alignItems:'center', justifyContent: 'space-between' },
  price: { fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 600, color: 'var(--fg-1)' },
  add: {
    display:'inline-flex', alignItems:'center', gap: 6,
    padding: '8px 14px', borderRadius: 'var(--r-pill)',
    background: 'var(--rf-stone-900)', color: 'var(--rf-bone-50)',
    border: 'none', fontSize: 13, fontWeight: 500, cursor: 'pointer',
  },
};

window.ProductGrid = ProductGrid;
window.ProductCard = ProductCard;
