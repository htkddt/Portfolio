import { useState } from 'react';

export function Avatar({ src }) {
  const [loaded, setLoaded] = useState(false);
  const value = typeof src === 'string' ? src.trim() : '';
  return (
    <div className="avatar" aria-hidden="true">
      <span>HK</span>
      {value && <img src={value} hidden={!loaded} alt="" onLoad={() => setLoaded(true)} onError={() => setLoaded(false)} />}
    </div>
  );
}

export function validContacts(contacts) {
  return (Array.isArray(contacts) ? contacts : []).flatMap((contact) => {
    if (typeof contact?.label !== 'string' || typeof contact?.url !== 'string') return [];
    const label = contact.label.trim();
    const value = contact.url.trim();
    if (!label || !value) return [];
    try {
      const url = new URL(value);
      if (!['https:', 'http:', 'mailto:'].includes(url.protocol)) return [];
      if (url.protocol === 'mailto:' && !url.pathname) return [];
      return [{ label, url: url.href }];
    } catch {
      return [];
    }
  });
}

export function ContactLinks({ contacts, owner }) {
  const links = validContacts(contacts);
  if (!links.length) return null;
  return (
    <ul className="contacts-list" aria-label="Contact links" role="list">
      {links.map((contact, index) => (
        <li key={`${contact.url}-${index}`}>
          <a href={contact.url} aria-label={`${contact.label} — contact ${owner}`}>{contact.label}</a>
        </li>
      ))}
    </ul>
  );
}
