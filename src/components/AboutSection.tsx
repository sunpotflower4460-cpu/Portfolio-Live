import type { About } from '../content/about';

export function AboutSection({ about }: { about: About }) {
  return (
    <section id="about" aria-labelledby="about-heading">
      <h2 id="about-heading">About / 連絡</h2>
      <p>{about.name}</p>
      {about.bio && <p>{about.bio}</p>}
      {about.contacts && about.contacts.length > 0 && (
        <ul>
          {about.contacts.map((contact) => (
            <li key={contact.href}>
              <a href={contact.href}>{contact.label}</a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
