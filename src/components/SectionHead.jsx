import Reveal from "./Reveal";

export default function SectionHead({ num, title, note }) {
  return (
    <Reveal as="header" className="sec-head">
      <span className="sec-num mono">{num}</span>
      <h2>{title}</h2>
      {note && <p className="sec-note mono">{note}</p>}
    </Reveal>
  );
}
