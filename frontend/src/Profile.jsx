import { useEffect } from 'react';
import { profile } from './profile.js';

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
    <>
      <p className="period">
        <time dateTime={entry.start.date}>{entry.start.label}</time>
        {' — '}
        {entry.end.date ? <time dateTime={entry.end.date}>{entry.end.label}</time> : entry.end.label}
      </p>
      <h3>{entry.role}</h3>
      <p className="organization">{entry.organization}</p>
      <p className="contributions">Project: {entry.project}</p>
      <p className="contributions">Technologies: {entry.technologies}</p>
      <ul className="contributions">
        {entry.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
      </ul>
    </>
  );
}

export default function Profile() {
  const [latest, ...earlier] = profile.experience;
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
      <p className="review">Engineering journal / Embedded &amp; system software</p>
      <header>
        <div className="shell header-inner">
          <p className="brand"><span className="brand-mark" aria-hidden="true">[ / ]</span><span>{profile.name}</span></p>
          <nav aria-label="Primary">
            <a onClick={navigateSection} href="#main">Profile</a>
            <a onClick={navigateSection} href="#experience">Experience</a>
            <a onClick={navigateSection} href="#skills">Skills</a>
          </nav>
        </div>
      </header>
      <main className="shell" id="main" tabIndex="-1">
        <div className="journal-label mono"><p>Portfolio / Engineering journal</p><p>Experience / 2024–Present</p></div>
        <div className="journal">
          <section className="hero panel" aria-labelledby="profile-title">
            <p className="eyebrow mono">00 / Profile</p>
            <h1 id="profile-title">{profile.title}<span className="accent">.</span></h1>
            <p className="intro">{profile.introduction}</p>
            <p className="hero-note mono">{profile.focus}</p>
          </section>
          <section className="recent panel" aria-labelledby="experience">
            <p className="section-label mono">01 / Experience</p>
            <h2 id="experience" tabIndex="-1">Latest experience</h2>
            <ExperienceEntry entry={latest} />
          </section>
          <section className="timeline panel" aria-labelledby="earlier">
            <p className="section-label mono">02 / Track record</p>
            <h2 id="earlier">Earlier experience</h2>
            {earlier.map((entry) => (
              <article className="entry" key={entry.id}>
                <ExperienceEntry entry={entry} />
              </article>
            ))}
          </section>
          <section className="toolkit panel" aria-labelledby="skills">
            <p className="section-label mono">03 / Toolkit</p>
            <h2 id="skills" tabIndex="-1">Skills</h2>
            {profile.skillGroups.map((group) => (
              <div className="skill-group" key={group.name}>
                <h3>{group.name}</h3>
                <ul className="skills" role="list">
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            ))}
          </section>
        </div>
      </main>
      <footer><div className="shell"><p>{profile.name} / Engineering journal</p></div></footer>
    </>
  );
}
