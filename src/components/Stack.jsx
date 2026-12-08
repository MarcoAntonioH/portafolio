import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { stack } from "../data/cv";

export default function Stack() {
  return (
    <section className="section" id="stack">
      <SectionHead num="04" title="Stack" note="Lo que uso, por capa" />

      <div className="stack-table">
        {stack.map(([k, v], i) => (
          <Reveal key={k} className="stack-row" delay={Math.min(i * 0.04, 0.16)}>
            <span className="mono k">{k}</span>
            <p>{v}</p>
          </Reveal>
        ))}
      </div>

    </section>
  );
}
