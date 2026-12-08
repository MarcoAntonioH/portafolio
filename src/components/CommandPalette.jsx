import { useEffect, useMemo, useRef, useState } from "react";

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Paleta de comandos estilo editor (Ctrl/⌘ + K). */
export default function CommandPalette({ open, onClose, commands }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef(null);

  const list = useMemo(() => commands.filter((c) => norm(c.label).includes(norm(q))), [commands, q]);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setSel(0);
    // espera al render para enfocar
    requestAnimationFrame(() => input.current?.focus());
  }, [open]);

  if (!open) return null;

  const run = (c) => {
    if (!c) return;
    onClose();
    c.run();
  };

  const onKey = (e) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % Math.max(list.length, 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + list.length) % Math.max(list.length, 1)); }
    else if (e.key === "Enter") run(list[sel]);
  };

  return (
    <div className="palette" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette-box" role="dialog" aria-label="Comandos">
        <input
          ref={input}
          className="mono"
          id="paletteInput"
          placeholder="Escribe un comando…"
          autoComplete="off"
          value={q}
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={onKey}
        />
        <ul id="paletteList" className="mono">
          {list.length ? list.map((c, i) => (
            <li key={c.label} className={i === sel ? "sel" : ""} onMouseEnter={() => setSel(i)} onClick={() => run(c)}>
              <span>{c.label}</span><small>{c.hint}</small>
            </li>
          )) : <li><span>Sin resultados</span></li>}
        </ul>
        <div className="palette-foot mono"><span>↑↓ navegar</span><span>↵ ejecutar</span><span>esc cerrar</span></div>
      </div>
    </div>
  );
}
