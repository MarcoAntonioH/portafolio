import { useState } from "react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { jobs, filters } from "../data/cv";

function Item({ item, open, onToggle, dim, match }) {
  return (
    <li className={`item ${open ? "open" : ""} ${dim ? "is-dim" : ""} ${match ? "is-match" : ""}`}>
      <button
        className="item-head"
        aria-expanded={open}
        onClick={(e) => !e.target.closest("a") && onToggle()}
      >
        <span className="item-title">{item.title}</span>
        <span className="item-kind mono">
          {item.kind}
          {item.demo && <> · <a href={item.demo} className="inline-link">ver demo</a></>}
        </span>
        <span className="plus" aria-hidden="true" />
      </button>
      <div className="item-body">
        <div>
          <p>{item.body}</p>
          {item.flow && (
            <div className="flow mono item-flow" aria-label="Flujo del expediente">
              {item.flow.map((step, i) => (
                <span key={step} className="flow-step">
                  {i > 0 && <i />}
                  <span className={`node ${i === item.flow.length - 1 ? "hl" : ""}`}>{step}</span>
                </span>
              ))}
            </div>
          )}
          {item.points && (
            <ul className="item-points">
              {item.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          )}
          {item.mine && (
            <p className="mine"><span className="mono">Mi parte</span>{item.mine}</p>
          )}
          <div className="tags mono">
            {item.tags.map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Experience() {
  const [filter, setFilter] = useState("all");
  // Por defecto queda abierto el primer proyecto de cada empresa
  const [manual, setManual] = useState(() =>
    Object.fromEntries(jobs.map((j) => [`${j.company}-0`, true]))
  );

  const hits = (item) => filter === "all" || item.stack.includes(filter);
  const anyHit = jobs.some((j) => j.items.some(hits));

  const choose = (id) => {
    setFilter(id);
    setManual({}); // al filtrar, se abren automáticamente los que coinciden
  };

  return (
    <section className="section" id="trabajo">
      <SectionHead num="01" title="Experiencia" note="Filtra por tecnología ↓" />

      <Reveal className="filters mono" role="toolbar" aria-label="Filtrar por tecnología">
        {filters.map((f) => (
          <button
            key={f.id}
            className={`chip ${filter === f.id ? "is-on" : ""}`}
            onClick={() => choose(f.id)}
          >
            {f.label}
          </button>
        ))}
      </Reveal>

      <div className="jobs">
        {jobs.map((job) => {
          const jobHit = job.items.some(hits);
          return (
            <Reveal as="article" key={job.company} className={`job ${jobHit ? "" : "is-dim"}`}>
              <div className="job-side">
                <span className="mono when">{job.when}</span>
                <span className="mono where">{job.where}</span>
              </div>
              <div className="job-main">
                <h3>{job.company}</h3>
                <p className="job-role">{job.role}</p>
                <ul className="items">
                  {job.items.map((item, i) => {
                    const key = `${job.company}-${i}`;
                    const hit = hits(item);
                    const open = key in manual ? manual[key] : filter !== "all" && hit;
                    return (
                      <Item
                        key={key}
                        item={item}
                        open={open}
                        dim={!hit}
                        match={hit && filter !== "all"}
                        onToggle={() => setManual((m) => ({ ...m, [key]: !open }))}
                      />
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
      {!anyHit && <p className="filter-empty mono">Nada con ese filtro. Todavía.</p>}
    </section>
  );
}
