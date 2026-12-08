import { useEffect } from 'react';

function focusSection(hash) {
  const target = document.getElementById((hash || '#main').slice(1));
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
}

function navigateSection(event) {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
      event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const hash = event.currentTarget.hash;
  if (window.location.hash !== hash) window.history.pushState(null, '', hash);
  focusSection(hash);
}

export default function Profile() {
  useEffect(() => {
    const restoreSection = () => focusSection(window.location.hash);
    window.addEventListener('popstate', restoreSection);
    window.addEventListener('hashchange', restoreSection);
    if (window.location.hash) restoreSection();
    return () => {
      window.removeEventListener('popstate', restoreSection);
      window.removeEventListener('hashchange', restoreSection);
    };
  }, []);

  return (
    <>
      <a className="skip" onClick={navigateSection} href="#main">Skip to content</a>
      <p className="review">Local draft / Engineering journal / Sample content only</p>
      <header>
        <div className="shell header-inner">
          <p className="brand"><span className="brand-mark" aria-hidden="true">[ / ]</span><span>[Display name]</span></p>
          <nav aria-label="Primary">
            <a onClick={navigateSection} href="#main">Profile</a>
            <a onClick={navigateSection} href="#experience">Experience</a>
            <a onClick={navigateSection} href="#skills">Skills</a>
          </nav>
        </div>
      </header>
      <main className="shell" id="main" tabIndex="-1">
        <div className="journal-label mono"><p>Portfolio / Engineering journal</p><p>Draft — B</p></div>
        <div className="journal">
          <section className="hero panel" aria-labelledby="profile-title">
            <p className="eyebrow mono">00 / Profile</p>
            <h1 id="profile-title">Building<br />with intent<span className="accent">.</span></h1>
            <p className="intro">[A short introduction to the work and the thinking behind it. Replace this sample with the approved public introduction.]</p>
            <p className="hero-note mono">Sample headline / Public copy to be confirmed</p>
          </section>
          <section className="recent panel" aria-labelledby="experience">
            <p className="section-label mono">01 / Experience</p>
            <h2 id="experience" tabIndex="-1">Latest experience</h2>
            <p className="period">[Start date] — [End date]</p>
            <h3>[Most recent role]</h3>
            <p className="organization">[Organization]</p>
            <ul className="contributions">
              <li>[A contribution that explains the work, its scope and why it mattered.]</li>
              <li>[An approved outcome or responsibility.]</li>
            </ul>
          </section>
          <section className="timeline panel" aria-labelledby="earlier">
            <p className="section-label mono">02 / Track record</p>
            <h2 id="earlier">Earlier experience</h2>
            <article className="entry">
              <p className="period">[Start date] — [End date]</p>
              <h3>[Previous role]</h3>
              <p className="organization">[Organization with a longer display name]</p>
              <ul className="contributions"><li>[A concise description of responsibilities and contribution.]</li></ul>
            </article>
            <article className="entry">
              <p className="period">[Start date] — [End date]</p>
              <h3>[Earlier role]</h3>
              <p className="organization">[Organization]</p>
              <ul className="contributions"><li>[An earlier contribution. Entry count and wording are sample content.]</li></ul>
            </article>
          </section>
          <section className="toolkit panel" aria-labelledby="skills">
            <p className="section-label mono">03 / Toolkit</p>
            <h2 id="skills" tabIndex="-1">Skills</h2>
            <div className="skill-group">
              <h3>[Skill group]</h3>
              <ul className="skills" role="list"><li>[Skill one]</li><li>[Skill two]</li><li>[Skill three]</li></ul>
            </div>
            <div className="skill-group">
              <h3>[Another skill group]</h3>
              <ul className="skills" role="list"><li>[Skill one]</li><li>[Skill with a longer label]</li></ul>
            </div>
            <div className="skill-group">
              <h3>[Practice group]</h3>
              <ul className="skills" role="list"><li>[Practice one]</li><li>[Practice two]</li></ul>
            </div>
          </section>
        </div>
      </main>
      <footer><div className="shell"><p>End of sample profile / Images &amp; contact omitted</p></div></footer>
    </>
  );
}
