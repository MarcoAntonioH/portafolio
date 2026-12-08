import { profile } from "../data/cv";

export default function Contact({ onCopy }) {
  const { links } = profile;
  return (
    <>
      <section className="contact" id="contacto">
        <p className="mono sec-num">06 · Contacto</p>
        <h2 className="contact-big">¿Tienes un sistema<br />que construir?</h2>
        <button className="mail mono" onClick={onCopy}>
          <span className="mail-text">{profile.email}</span>
          <span className="mail-hint">clic para copiar</span>
        </button>
        <ul className="links mono">
          <li><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a></li>
          <li><a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span>↗</span></a></li>
          <li><a href={links.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp <span>↗</span></a></li>
          <li><a href={profile.cv} download>CV en PDF <span>↓</span></a></li>
        </ul>
      </section>

      <footer className="foot mono">
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
        <span>Hecho con React + Vite.</span>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </>
  );
}
