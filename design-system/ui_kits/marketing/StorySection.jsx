// StorySection.jsx — pull quote with ridge mark, on bone.
const StorySection = () => (
  <section id="story" style={storyStyles.section}>
    <div style={storyStyles.inner}>
      <img src="../../assets/mark-ridge.svg" alt="" style={storyStyles.ridge} />
      <blockquote style={storyStyles.quote}>
        "We started Ridgeline because the bar in our pack split into crumbs by mile six,
        and the jar of nut butter in our pantry had thirteen ingredients we couldn't pronounce.
        <em style={{color: 'var(--accent)'}}> So we made better ones.</em>"
      </blockquote>
      <div style={storyStyles.attr}>
        <div>
          <div style={storyStyles.name}>Hannah Wexler</div>
          <div style={storyStyles.role}>Co-founder · Denver, CO</div>
        </div>
        <a href="#" style={storyStyles.cta}>
          Read the founder letter
          <i data-lucide="arrow-up-right" style={{width:14, height:14}} />
        </a>
      </div>
    </div>
  </section>
);

const storyStyles = {
  section: { background: 'var(--rf-bone-200)', padding: '96px 24px' },
  inner: { maxWidth: 880, margin: '0 auto', textAlign: 'center' },
  ridge: { height: 28, marginBottom: 28, color: 'var(--fg-1)' },
  quote: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(28px, 4vw, 44px)',
    lineHeight: 1.2, letterSpacing: '-0.01em',
    color: 'var(--fg-1)', margin: 0, fontWeight: 400,
    textWrap: 'balance',
  },
  attr: {
    marginTop: 40, display:'flex', justifyContent: 'center', alignItems:'center', gap: 40,
    flexWrap: 'wrap',
  },
  name: { fontSize: 14, fontWeight: 600, color: 'var(--fg-1)' },
  role: { fontSize: 12, color: 'var(--fg-3)', marginTop: 2 },
  cta: {
    display:'inline-flex', alignItems:'center', gap: 6,
    fontSize: 13, fontWeight: 500, color: 'var(--fg-1)',
    borderBottom: '1px solid var(--accent)', paddingBottom: 2,
  },
};

window.StorySection = StorySection;
