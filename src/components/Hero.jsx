import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import Terminal from "./Terminal";
import { profile, summary, stats } from "../data/cv";
import { useInView, prefersReduced } from "../hooks/hooks";

/** Parte un texto en letras con retraso escalonado. Cada palabra queda junta para que no se corte a la mitad. */
function SplitText({ text, start }) {
  let n = 0;
  const words = text.split(" ");
  return words.map((word, wi) => (
    <span key={wi}>
      <span className="word">
        {[...word].map((ch) => {
          const delay = start + n++ * 0.028;
          return <span key={n} className="char" style={{ animationDelay: `${delay}s` }}>{ch}</span>;
        })}
      </span>
      {wi < words.length - 1 && (n++, " ")}
    </span>
  ));
}

function Counter({ to }) {
  const [ref, inView] = useInView({ threshold: 0.6 });
  const [n, setN] = useState(0);
  const raf = useRef();
  useEffect(() => {
    if (!inView) return;
    const t0 = performance.now();
    const dur = prefersReduced() ? 1 : 1400;
    const step = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}

export default function Hero() {
  const second = 0.15 + profile.firstName.length * 0.028;

  return (
    <section className="hero" id="inicio">
      <Reveal className="hero-meta mono">
        <span><span className="dot" />Disponible para nuevos proyectos</span>
        <span>{profile.location}</span>
      </Reveal>

      <h1 className="hero-name" aria-label={`${profile.firstName} ${profile.lastName}`}>
        <span className="line" aria-hidden="true">
          <SplitText text={profile.firstName} start={0.15} />
        </span>
        <span className="line" aria-hidden="true">
          <SplitText text={profile.lastName} start={second} />
          <em><SplitText text="." start={second + profile.lastName.length * 0.028} /></em>
        </span>
      </h1>

      <div className="hero-grid">
        <Reveal className="hero-copy">
          <p className="role mono">{profile.role}</p>
          <p className="lede">{summary}</p>
          <div className="hero-actions">
            <a href="#trabajo" className="btn btn-solid">Ver mi trabajo <span className="arr">↓</span></a>
            <a href={profile.cv} className="btn btn-line" download>Descargar CV <span className="arr">↗</span></a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <Terminal />
        </Reveal>
      </div>

      <Reveal as="dl" className="stats">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="mono">{s.label}</dt>
            {s.text ? (
              <dd className="small">{s.text}</dd>
            ) : (
              <dd><Counter to={s.value} />{s.suffix}</dd>
            )}
          </div>
        ))}
      </Reveal>
    </section>
  );
}
