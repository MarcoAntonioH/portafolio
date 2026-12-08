import { useCallback, useImperativeHandle, useState } from "react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { useInView, useInterval, rand, pick, timeNow } from "../hooks/hooks";

const HIST = 12;

function initCams(n) {
  return Array.from({ length: n }, (_, i) => ({
    id: `CAM-${String(i + 1).padStart(2, "0")}`,
    ip: `192.168.10.${21 + i}`,
    state: "up", // up | down | restarting
    hist: Array.from({ length: HIST }, () => rand(4, 20)),
    downFor: 0,
  }));
}

let logId = 0;

/**
 * Recreación en miniatura del sistema de ping que hice para la Municipalidad de SJL.
 * Expone `chaos()` por ref para que la paleta de comandos pueda tumbar una cámara.
 */
export default function Monitor({ ref }) {
  const [n] = useState(() => (window.innerWidth < 640 ? 9 : 12));
  const [cams, setCams] = useState(() => initCams(n));
  const [log, setLog] = useState(() => [{ id: logId++, cls: "", txt: `${timeNow()}  ping-monitor iniciado · intervalo 1000ms` }]);
  const [paused, setPaused] = useState(false);
  const [boxRef, visible] = useInView({ threshold: 0 }, false);

  const push = useCallback((txt, cls = "") => {
    setLog((l) => [{ id: logId++, cls, txt: `${timeNow()}  ${txt}` }, ...l].slice(0, 5));
  }, []);

  const update = (i, patch) => setCams((cs) => cs.map((c, j) => (j === i ? { ...c, ...patch } : c)));

  const knock = (i, manual) => {
    const c = cams[i];
    if (!c || c.state !== "up") return;
    push(`${c.id} (${c.ip}) sin respuesta${manual ? " (provocado)" : ""}`, "e-bad");
    update(i, { state: "down", downFor: rand(5, 10) });
  };

  const restart = (i) => {
    const c = cams[i];
    update(i, { state: "restarting" });
    push(`${c.id} reinicio solicitado`, "e-warn");
    setTimeout(() => {
      update(i, { state: "up", downFor: 0 });
      push(`${c.id} responde de nuevo`, "e-ok");
    }, 1400);
  };

  const upIdx = () => cams.map((c, i) => (c.state === "up" ? i : -1)).filter((i) => i >= 0);

  const chaos = () => {
    const ups = upIdx();
    if (ups.length) knock(pick(ups), true);
  };

  useImperativeHandle(ref, () => ({ chaos }));

  // Un "ping" por segundo, solo cuando la sección está a la vista
  useInterval(() => {
    const next = cams.map((c) => {
      const hist = c.hist.slice(1);
      if (c.state === "down") {
        hist.push(40);
        if (c.downFor <= 1) {
          push(`${c.id} recuperada`, "e-ok");
          return { ...c, hist, state: "up", downFor: 0 };
        }
        return { ...c, hist, downFor: c.downFor - 1 };
      }
      if (c.state === "restarting") return { ...c, hist: [...hist, 0] };
      return { ...c, hist: [...hist, Math.random() < 0.06 ? rand(25, 38) : rand(3, 16)] };
    });
    setCams(next);
    if (Math.random() < 0.07) {
      const ups = upIdx();
      if (ups.length > n - 3) knock(pick(ups));
    }
  }, visible && !paused ? 1000 : null);

  const online = cams.filter((c) => c.state === "up").length;
  const degraded = online < n - 2;

  return (
    <section className="section monitor-sec" id="monitor">
      <SectionHead num="02" title="Monitor" note="Recreación interactiva" />

      <Reveal className="monitor-wrap">
        <div className="monitor-intro">
          <p>En la municipalidad escribí un programa que hacía ping sin parar a cada cámara y al gateway. Cuando una dejaba de responder, se sabía al instante cuál era.</p>
          <p className="muted">Esto es una versión en miniatura que corre en tu navegador. Las cámaras fallan al azar; haz clic en una caída para "reiniciarla", o tumba una tú mismo.</p>
          <div className="monitor-controls mono">
            <button
              className="btn btn-line sm"
              onClick={() => {
                push(paused ? "monitor reanudado" : "monitor en pausa", "e-warn");
                setPaused((p) => !p);
              }}
            >
              {paused ? "Reanudar" : "Pausar"}
            </button>
            <button className="btn btn-line sm" onClick={chaos}>Provocar falla</button>
          </div>
        </div>

        <div className="monitor" ref={boxRef}>
          <div className="mon-head mono">
            <span>ping-monitor v1</span>
            <span><b>{online}</b>/{n} en línea</span>
            <span className={`gw ${degraded ? "bad" : "ok"}`}>
              GW 192.168.10.1 · {degraded ? "degradado" : "ok"}
            </span>
          </div>

          <div className="cams">
            {cams.map((c, i) => (
              <button
                key={c.id}
                className={`cam ${c.state === "down" ? "down" : ""} ${c.state === "restarting" ? "restarting" : ""}`}
                title="Clic para tumbar / reiniciar"
                onClick={() => (c.state === "down" ? restart(i) : c.state === "up" && knock(i, true))}
              >
                <span className="cam-top"><b>{c.id}</b><span className="cam-led" /></span>
                <span className="cam-ip">{c.ip}</span>
                <span className="cam-ms">
                  {c.state === "down" ? "timeout" : c.state === "restarting" ? "reiniciando…" : `${c.hist.at(-1)} ms`}
                </span>
                <span className="spark">
                  {c.hist.map((h, j) => (
                    <i key={j} style={{ height: `${Math.min(h / 40, 1) * 100}%` }} />
                  ))}
                </span>
              </button>
            ))}
          </div>

          <ol className="mon-log mono">
            {log.map((l) => <li key={l.id} className={l.cls}>{l.txt}</li>)}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
