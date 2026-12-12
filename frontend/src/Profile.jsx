import { useEffect } from 'react';
import { profile } from './profile.js';
import { BrandMark, CircuitArtwork } from './ProfileArtwork.jsx';
import { Avatar, ContactLinks } from './ProfileIdentity.jsx';
import { useProfileMotion } from './useProfileMotion.js';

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

function ExperienceEntry({ entry }) {
  return (
    <li className="milestone">
      <span className="marker" aria-hidden="true" />
      <article className="entry" aria-labelledby={`role-${entry.id}`}>
        <p className="period">
          <time dateTime={entry.start.date}>{entry.start.label}</time>
          {' — '}
          {entry.end.date ? <time dateTime={entry.end.date}>{entry.end.label}</time> : entry.end.label}
        </p>
        <h3 id={`role-${entry.id}`}>{entry.role}</h3>
        <p className="organization">{entry.organization}</p>
        <p className="highlight">{entry.contributions[0]}</p>
        <details className="role-details">
          <summary>Details · {entry.contributions.length - 1} more contributions<span className="sr-role"> / {entry.organization}</span></summary>
          <div className="details-body">
            <p><strong>Project:</strong> {entry.project}</p>
            <p><strong>Technologies:</strong> {entry.technologies}</p>
            <ul>{entry.contributions.slice(1).map((text) => <li key={text}>{text}</li>)}</ul>
          </div>
        </details>
      </article>
    </li>
  );
}

export default function Profile() {
  const motion = useProfileMotion();
  useEffect(() => {
    const restore = () => focusSection(window.location.hash);
    window.addEventListener('popstate', restore);
    window.addEventListener('hashchange', restore);
    if (window.location.hash) restore();
    return () => {
      window.removeEventListener('popstate', restore);
      window.removeEventListener('hashchange', restore);
    };
  }, []);

  return (
    <div ref={motion.root} className={`profile-page ${motion.reduced ? '' : 'motion-enabled'} ${motion.paused ? 'motion-paused' : ''}`}>
      <a className="skip" href="#main" onClick={navigateSection}>Skip to content</a>
      <header><div className="shell header-inner">
        <a className="brand" href="#main" onClick={navigateSection} aria-label={`${profile.displayName} — introduction`}>
          <BrandMark /><span><span className="brand-name">{profile.displayName}</span><span className="brand-tag">Chip + web</span></span>
        </a>
        <nav className="primary-nav" aria-label="Primary">
          <a href="#main" onClick={navigateSection}>Profile</a>
          <a href="#experience" onClick={navigateSection}>Experience</a>
          <a href="#skills" onClick={navigateSection}>Skills</a>
        </nav>
      </div></header>
      <main className="shell" id="main" tabIndex="-1">
        <section className="hero" aria-labelledby="profile-title">
          <p className="eyebrow">Systems thinking. Software craft.</p>
          <div className="hero-top">
            <div>
              <div className="identity">
                <Avatar key={profile.avatar?.src || ''} src={profile.avatar?.src} />
                <div className="name-wrap">
                  <p className="role-label">{profile.title}</p>
                  <h1 id="profile-title">{profile.name}</h1>
                  <ContactLinks contacts={profile.contacts} owner={profile.displayName} />
                </div>
              </div>
              <p className="intro">{profile.summary}</p>
              <a className="hero-action" href="#experience" onClick={navigateSection} ref={motion.explore}>Explore experience <span aria-hidden="true">↘</span></a>
            </div>
            <figure className="chip-figure">
              <CircuitArtwork />
              <button ref={motion.button} className="motion-toggle" type="button" hidden={motion.reduced} onClick={motion.toggle}>
                {motion.paused ? 'Resume circuit motion' : 'Pause circuit motion'}
              </button>
            </figure>
          </div>
          <div className="expertise">
            <section className="specialism" aria-labelledby="chip-focus"><p className="label">01 / Chip &amp; systems</p><h2 id="chip-focus">Embedded software</h2><p className="stack">ARM GIC · C/C++ · SCP · Linux</p></section>
            <section className="specialism" aria-labelledby="web-focus"><p className="label">02 / Software &amp; web</p><h2 id="web-focus">Engineering tools &amp; web</h2><p className="stack">C++ tools · Python · TCP/IP</p></section>
          </div>
        </section>
        <div className="content-grid">
          <section aria-labelledby="experience">
            <div className="section-head"><h2 id="experience" tabIndex="-1">Experience</h2></div>
            <ol className="timeline" role="list">{profile.experience.map((entry) => <ExperienceEntry key={entry.id} entry={entry} />)}</ol>
          </section>
          <section aria-labelledby="skills">
            <div className="section-head"><h2 id="skills" tabIndex="-1">Toolkit</h2><p>{profile.skillGroups.reduce((total, group) => total + group.skills.length, 0)} skills / {profile.skillGroups.length} groups</p></div>
            <div className="skills-panel">
              {profile.skillGroups.map((group) => (
                <details className="skill-details" key={group.name}>
                  <summary>{group.name} · {group.skills.length}</summary>
                  <div className="details-body"><ul className="skill-list" role="list">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>
      <footer><div className="shell"><p>{profile.name} / Embedded systems &amp; software</p></div></footer>
    </div>
  );
}
