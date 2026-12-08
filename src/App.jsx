import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Topbar from "./components/Topbar";
import Hero from "./components/Hero";
import Reveal from "./components/Reveal";
import Experience from "./components/Experience";
import Monitor from "./components/Monitor";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import Education from "./components/Education";
import Contact from "./components/Contact";
import CommandPalette from "./components/CommandPalette";
import { profile, marquee } from "./data/cv";
import { useTheme } from "./hooks/hooks";

const scrollTo = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function App() {
  const [, toggleTheme] = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState({ msg: "", show: false });
  const monitorRef = useRef(null);
  const toastTimer = useRef();

  const notify = useCallback((msg) => {
    setToast({ msg, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 2000);
  }, []);

  const copyMail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      notify("Correo copiado ✓");
    } catch {
      location.href = `mailto:${profile.email}`;
    }
  }, [notify]);

  // Ctrl/⌘ + K abre y cierra la paleta
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  // Si se entra con un enlace tipo /#trabajo, baja a esa sección cuando ya existe
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView();
    // una vez al cargar las fuentes y otra cuando la página ya se acomodó
    document.fonts.ready.then(go);
    const t = setTimeout(go, 700);
    return () => clearTimeout(t);
  }, []);

  // Firma para quien abra la consola
  useEffect(() => {
    console.log("%cm_huaman", "font:700 22px monospace;color:#ff5a1f");
    console.log(`¿Revisando el código? Bien. Escríbeme: ${profile.email}`);
  }, []);

  const commands = useMemo(() => [
    { label: "Ir a Experiencia", hint: "01", run: scrollTo("trabajo") },
    { label: "Ir al Monitor de ping", hint: "02", run: scrollTo("monitor") },
    { label: "Ir a Proyectos", hint: "03", run: scrollTo("proyectos") },
    { label: "Ir a Stack", hint: "04", run: scrollTo("stack") },
    { label: "Ir a Formación", hint: "05", run: scrollTo("formacion") },
    { label: "Ir a Contacto", hint: "06", run: scrollTo("contacto") },
    { label: "Copiar correo", hint: "email", run: copyMail },
    {
      label: "Descargar CV (PDF)", hint: "pdf", run: () => {
        const a = document.createElement("a");
        a.href = profile.cv;
        a.download = "";
        a.click();
      },
    },
    { label: "Abrir GitHub", hint: "↗", run: () => open(profile.links.github, "_blank") },
    { label: "Abrir LinkedIn", hint: "↗", run: () => open(profile.links.linkedin, "_blank") },
    { label: "Cambiar tema claro / oscuro", hint: "tema", run: toggleTheme },
    {
      label: "Tumbar una cámara", hint: "chaos", run: () => {
        scrollTo("monitor")();
        setTimeout(() => monitorRef.current?.chaos(), 700);
      },
    },
  ], [copyMail, toggleTheme]);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Topbar onPalette={() => setPaletteOpen(true)} onTheme={toggleTheme} />

      <main>
        <Hero />

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track mono">
            {[...marquee, ...marquee].map((t, i) => (
              <span key={i} className="mq-item">{t}<span className="mq-sep">✳</span></span>
            ))}
          </div>
        </div>

        <section className="about section">
          <Reveal as="p" className="about-text">
            Trabajo con <u>Node.js</u>, <u>Vue</u> y <u>React</u>, y con bases de datos como{" "}
            <u>SQL Server</u> y <u>PostgreSQL</u>. He hecho sistemas de preventa y distribución conectados a
            SAP, de mantenimiento, de personal y asistencia, de fiscalización y de monitoreo de cámaras,
            para empresas privadas y para el sector público. Me gusta estar en todo el ciclo: entender el flujo real del cliente, modelar la base
            de datos, escribir la API y dejarlo corriendo en producción.
          </Reveal>
        </section>

        <Experience />
        <Monitor ref={monitorRef} />
        <Projects />
        <Stack />
        <Education />
        <Contact onCopy={copyMail} />
      </main>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} commands={commands} />
      <div className={`toast mono ${toast.show ? "show" : ""}`} role="status">{toast.msg}</div>
    </>
  );
}
