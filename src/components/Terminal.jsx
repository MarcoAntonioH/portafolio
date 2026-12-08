import { useEffect, useRef, useState } from "react";
import { apiLogs } from "../data/cv";
import { rand, timeNow } from "../hooks/hooks";

let uid = 0;
const MAX = 12;

function makeLine(prevIndex) {
  let k;
  do k = rand(0, apiLogs.length - 1); while (k === prevIndex);
  const [method, path, code, [a, b]] = apiLogs[k];
  return { id: uid++, k, t: timeNow(), method, path, result: `${code} · ${rand(a, b)}ms` };
}

/** Terminal con un "tail -f" de peticiones simuladas a las APIs de mis proyectos. */
export default function Terminal() {
  const [lines, setLines] = useState(() => {
    const out = [];
    for (let i = 0; i < 9; i++) out.push(makeLine(out.at(-1)?.k));
    return out;
  });
  const timer = useRef();

  useEffect(() => {
    const loop = () => {
      setLines((ls) => [...ls, makeLine(ls.at(-1)?.k)].slice(-MAX));
      timer.current = setTimeout(loop, rand(500, 1700));
    };
    timer.current = setTimeout(loop, 800);
    return () => clearTimeout(timer.current);
  }, []);

  return (
    <div className="terminal" aria-label="Registro de peticiones en vivo (simulado)">
      <div className="term-head mono">
        <span className="lights"><i /><i /><i /></span>
        <span>api.log · tail -f</span>
        <span className="live"><span className="dot" />live</span>
      </div>
      <ol className="term-body mono">
        {lines.map((l, i) => (
          <li key={l.id}>
            <span className="t">{l.t}</span>
            <span className={`m-${l.method}`}>{l.method}</span>
            <span>{l.path}</span>
            <span className={`r ${i === lines.length - 1 ? "cursor" : ""}`}>{l.result}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
