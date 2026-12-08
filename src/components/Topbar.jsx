import { useEffect, useState } from "react";
import { useInterval } from "../hooks/hooks";

const NAV = [
  ["trabajo", "Trabajo"],
  ["monitor", "Monitor"],
  ["proyectos", "Proyectos"],
  ["stack", "Stack"],
  ["formacion", "Formación"],
  ["contacto", "Contacto"],
];

const limaTime = new Intl.DateTimeFormat("es-PE", {
  timeZone: "America/Lima", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
});

export default function Topbar({ onPalette, onTheme }) {
  const [time, setTime] = useState(() => limaTime.format(new Date()));
  const [active, setActive] = useState(null);
  const [menu, setMenu] = useState(false);

  // Bloquea el scroll del fondo con el menú móvil abierto
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [menu]);

  useInterval(() => setTime(limaTime.format(new Date())), 1000);

  // Marca la sección visible en la navegación
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="topbar">
        <a href="#inicio" className="mark" aria-label="Inicio">m<span>_</span>huaman</a>
        <nav className="nav">
          {NAV.map(([id, label], i) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>
              <i>{String(i + 1).padStart(2, "0")}</i>{label}
            </a>
          ))}
        </nav>
        <div className="topbar-right">
          <span className="clock mono" title="Hora en Lima">LIM <b>{time}</b></span>
          <button className="kbd-btn mono" onClick={onPalette} aria-label="Abrir comandos">Ctrl K</button>
          <button className="theme-btn" onClick={onTheme} aria-label="Cambiar tema"><span /></button>
          <button
            className={`menu-btn mono ${menu ? "is-open" : ""}`}
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="mobile-nav"
          >
            {menu ? "Cerrar" : "Menú"}
          </button>
        </div>
      </header>

      <nav id="mobile-nav" className={`mobile-nav ${menu ? "open" : ""}`} aria-hidden={!menu}>
        {NAV.map(([id, label], i) => (
          <a key={id} href={`#${id}`} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>
            <i className="mono">{String(i + 1).padStart(2, "0")}</i>{label}
          </a>
        ))}
        <p className="mono mobile-time">LIM {time}</p>
      </nav>
    </>
  );
}
