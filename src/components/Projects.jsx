import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { prefersReduced } from "../hooks/hooks";

/** Tarjeta con una inclinación 3D suave que sigue al mouse. */
function TiltCard({ children, delay }) {
  const canTilt = !prefersReduced() && matchMedia("(hover: hover)").matches;

  const onMove = (e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translate(-4px,-4px)`;
  };
  const onLeave = (e) => (e.currentTarget.style.transform = "");

  return (
    <Reveal as="article" className="project" delay={delay}
      onMouseMove={canTilt ? onMove : undefined}
      onMouseLeave={canTilt ? onLeave : undefined}
    >
      {children}
    </Reveal>
  );
}

const Tags = ({ list }) => (
  <div className="tags mono">{list.map((t) => <span key={t}>{t}</span>)}</div>
);

export default function Projects() {
  return (
    <section className="section" id="proyectos">
      <SectionHead num="03" title="Por mi cuenta" note="Proyectos personales" />

      <div className="projects">
        <TiltCard>
          <div className="proj-top mono"><span>Emprendimiento</span><span className="status live-s">● Activo</span></div>
          <h3>Webs y cartas digitales para restaurantes</h3>
          <p>Diseño y desarrollo landing pages y cartas digitales para locales y restaurantes. El cliente escanea un QR y ve la carta en su celular, sin PDF pesados.</p>
          <div className="menu-demo" aria-hidden="true">
            {[["Lomo saltado", "S/ 32"], ["Ají de gallina", "S/ 26"], ["Chicha morada 1L", "S/ 12"]].map(([d, p]) => (
              <div className="menu-row" key={d}><span>{d}</span><i /><span>{p}</span></div>
            ))}
          </div>
          <Tags list={["Landing pages", "Diseño", "Front-end"]} />
        </TiltCard>

        <TiltCard delay={0.08}>
          <div className="proj-top mono"><span>Salud</span><span className="status dev-s">◐ En desarrollo</span></div>
          <h3>Historia clínica digital para hospitales</h3>
          <p>Backend con NestJS pensado para reemplazar el registro en papel y agilizar flujos como la interconsulta a traumatología.</p>
          <div className="flow mono" aria-hidden="true">
            <span className="node old">Papel</span><i />
            <span className="node">Registro digital</span><i />
            <span className="node">Interconsulta</span><i />
            <span className="node hl">Traumatología</span>
          </div>
          <Tags list={["NestJS", "TypeScript", "Salud"]} />
        </TiltCard>
      </div>
    </section>
  );
}
