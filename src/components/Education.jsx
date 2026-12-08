import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { education } from "../data/cv";

export default function Education() {
  const [from, to] = education.when.split("–").map((y) => y.trim());
  return (
    <section className="section" id="formacion">
      <SectionHead num="05" title="Formación" note="Estudios" />

      <Reveal className="edu-card">
        <div className="edu-years mono">
          <span>{from}</span>
          <i />
          <span>{to}</span>
        </div>
        <div className="edu-main">
          <p className="mono edu-kind">{education.degree}</p>
          <h3>{education.title}</h3>
          <p className="edu-school">{education.school}</p>
          <p className="edu-body">{education.body}</p>
          <ul className="item-points edu-points">
            {education.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
