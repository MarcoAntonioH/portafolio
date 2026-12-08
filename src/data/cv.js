// Todo el contenido del CV vive aquí. Para actualizar el portafolio, edita este archivo.

export const profile = {
  firstName: "Marco Antonio",
  lastName: "Huaman Garamende",
  role: "Desarrollador Full Stack / Backend",
  location: "Lima, Perú · UTC−5",
  email: "marcohuaman2604@gmail.com",
  cv: "CV_Marco_Huaman.pdf",
  phone: "+51 955 248 849",
  // Pon aquí la URL de Vercel cuando la tengas; aparecerá en el CV en PDF
  website: "https://portafolio-marcodev.vercel.app/",
  links: {
    github: "https://github.com/MarcoAntonioH",
    linkedin: "https://www.linkedin.com/in/marco-huaman-garamende-27289b35a",
    whatsapp: "https://wa.me/51955248849",
  },
};

// Resumen que aparece en el inicio (del CV)
export const summary =
  "Desarrollador Full Stack con experiencia en sistemas web y móviles para empresas y entidades públicas. " +
  "He llevado proyectos de punta a punta: desde la reunión con el cliente y el análisis de flujos hasta el despliegue y el soporte.";

export const stats = [
  { label: "Años construyendo", value: 3, suffix: "+" },
  { label: "Sistemas entregados", value: 8 },
  { label: "Empresas y entidades", value: 3 },
  { label: "Capas", text: "web · móvil · api" },
];

export const marquee = [
  "Node.js", "Express", "NestJS", "Vue", "React", "Expo", "SQL Server",
  "PostgreSQL", "Sequelize", "WebSockets", "SAP Service Layer", "IIS",
];

export const filters = [
  { id: "all", label: "Todo" },
  { id: "node", label: "Node.js" },
  { id: "express", label: "Express" },
  { id: "vue", label: "Vue" },
  { id: "react", label: "React" },
  { id: "expo", label: "Expo / RN" },
  { id: "sqlserver", label: "SQL Server" },
  { id: "postgres", label: "PostgreSQL" },
  { id: "sequelize", label: "Sequelize" },
  { id: "ws", label: "WebSockets" },
  { id: "sap", label: "SAP" },
  { id: "php", label: "PHP" },
];

export const jobs = [
  {
    company: "Tic Technologies",
    role: "Desarrollador Full Stack",
    when: "Nov 2025 – Nov 2026",
    where: "Lima · Chiclayo · Trujillo",
    items: [
      {
        title: "Agrobex Chiclayo",
        cv: "Sistema de preventa para una distribuidora de bebidas: API en Node.js/Express con SQL Server, app móvil en Expo para los vendedores y panel web en Vue + Vite publicado en IIS. Motor de bonificaciones y promociones, metas por vendedor, dashboards de ventas y exportación de pedidos a Excel y TXT.",
        kind: "Preventa y distribución",
        stack: ["node", "express", "sqlserver", "expo", "vue"],
        body: "Sistema de preventa para una distribuidora de bebidas. Los vendedores toman pedidos en campo desde una app móvil, el sistema aplica solo las bonificaciones y promociones que correspondan, y la oficina controla ventas, precios, inventario y metas desde un panel web. Son tres piezas que comparten la misma API.",
        flow: ["Vendedor en campo", "Pedido", "Bonificación / promo", "Panel web", "Exportación"],
        points: [
          "App móvil en Expo (React Native) para la toma de pedidos, clientes, canjes y cambios",
          "Motor de bonificaciones: según el grupo y sabor del producto calcula qué y cuánto se bonifica",
          "Promociones por tipo de negocio, listas de precios y descuentos por línea",
          "Zonas, módulos y metas por vendedor, con dashboard de avance, productos top y evolución de ventas",
          "Pedidos y canjes exportados a Excel y TXT para la operación diaria",
          "Panel web en Vue + Vite (almacenes, inventarios, precios, promociones, fuerza de ventas) publicado en IIS",
        ],
        mine: "Desarrollo full stack: backend en Node.js/Express con SQL Server, la app móvil en Expo y el panel web en Vue.",
        tags: ["Node.js", "Express", "SQL Server", "Expo", "React Native", "Vue", "Vite", "Chart.js", "ExcelJS", "IIS"],
      },
      {
        title: "Agrobex Trujillo",
        cv: "Sistema de preventa integrado con SAP Business One (Service Layer): sincronización de clientes, precios e inventario, y validación de stock en SAP antes de confirmar pedidos. Levanté mejoras con el cliente, optimicé y corregí la app, mejoré la web y di soporte continuo.",
        kind: "Preventa integrada con SAP",
        stack: ["node", "express", "sqlserver", "expo", "vue", "sap", "ws"],
        body: "La versión para la sede de Trujillo, conectada en vivo con SAP Business One. Lo que el vendedor ve en la app (clientes, precios, stock) sale de SAP, y un pedido no se confirma si SAP dice que no hay stock.",
        flow: ["SAP Business One", "Sincronización", "App del vendedor", "Validación de stock", "Pedido"],
        points: [
          "Sincronización periódica con SAP vía Service Layer: clientes, inventarios, almacenes y condiciones de pago",
          "Carga de productos, listas de precios y precios desde SAP; creación de clientes y direcciones en SAP",
          "Validación de stock contra SAP antes de confirmar el pedido, con conversión de unidades y empaques",
          "Ubicación de los vendedores en tiempo real con Socket.io",
          "Cuotas y avance de cuota por vendedor, bonificaciones y promociones",
        ],
        mine: "Levanté mejoras directamente con el cliente, analicé los flujos y las implementé: optimización y corrección de la app, mejoras en la web y en el backend, y soporte continuo en producción.",
        tags: ["Node.js", "Express", "SQL Server", "SAP Service Layer", "Socket.io", "Expo", "Vue"],
      },
      {
        title: "Alsud · Gestión de mantenimiento",
        cv: "Plataforma de gestión de mantenimiento a mi cargo de punta a punta: reuniones con el cliente, análisis de requerimientos, React + Vite, Node.js y PostgreSQL, y despliegue en Hostinger. Planes que generan avisos automáticos, órdenes de trabajo, informes en PDF, portal del cliente e integración con SAP Service Layer.",
        kind: "De punta a punta · integrado con SAP",
        stack: ["node", "express", "postgres", "sequelize", "react", "sap", "ws"],
        body: "Plataforma para que una empresa de servicios planifique y ejecute el mantenimiento de los equipos de sus clientes. Los planes generan avisos por sí solos cuando se acerca la fecha, el aviso se convierte en orden de trabajo, el técnico la ejecuta y el cliente recibe su informe en PDF desde su propio portal. Estuvo a mi cargo de principio a fin, desde las reuniones con el cliente hasta el despliegue.",
        flow: ["Plan de mantenimiento", "Aviso automático", "Orden de trabajo", "Informe PDF", "Portal del cliente"],
        points: [
          "Jerarquía de activos: cliente, sede, ubicación técnica y equipo, con planes, actividades y repuestos",
          "Cron que genera avisos según frecuencia y anticipación, marca vencidos y alerta en vivo con Socket.io",
          "Órdenes de trabajo con equipos, actividades y técnicos asignados; informes en PDF con Puppeteer y pdf-lib",
          "Integración con SAP Business One (Service Layer): sincroniza clientes, contactos, rubros, ítems y órdenes de venta cada 20 minutos",
          "Solicitudes de compra que se envían directo a SAP como Purchase Requests, y solicitudes de almacén por correo",
          "Portal del cliente con acceso por link seguro para ver sus informes, y encuestas de satisfacción",
          "Importación masiva y reportes en Excel, roles y permisos, y una sola sesión activa por usuario",
        ],
        mine: "Lo llevé de punta a punta: reuniones con el cliente, análisis de flujos y requerimientos, modelado de la base de datos (más de 50 modelos), backend en Node.js, frontend en React + Vite e integración con SAP Service Layer. Despliegue en Hostinger.",
        tags: ["Node.js", "Express 5", "PostgreSQL", "Sequelize", "React", "Vite", "SAP Service Layer", "Socket.io", "Puppeteer", "node-cron", "Nodemailer", "Hostinger"],
      },
    ],
  },
  {
    company: "Municipalidad de San Juan de Lurigancho",
    role: "Desarrollador, Área de Soporte TI",
    when: "Sep 2024 – Mar 2025",
    where: "Sector público",
    items: [
      {
        title: "Gestión del área de fiscalización",
        cv: "Backend completo del procedimiento sancionador con Node.js, Express, PostgreSQL y Sequelize: diseño de la base de datos (~38 modelos), bandejas por rol en tiempo real con Socket.io, control de plazos en días hábiles, acceso para la app de inspectores y PDF de evidencias.",
        kind: "Procedimiento sancionador",
        stack: ["node", "express", "postgres", "sequelize", "ws"],
        body: "Backend que digitaliza todo el procedimiento administrativo sancionador: desde el acta que levanta el inspector en campo hasta la resolución final y sus recursos. Cada área trabaja desde su propia bandeja y el expediente avanza entre ellas en tiempo real.",
        flow: ["Acta", "Notificación (NC)", "Informe final (IFI)", "Resolución", "Recursos"],
        points: [
          "Bandejas por rol (inspector, digitador, área instructiva, áreas resolutivas, gerencia) sincronizadas con Socket.io",
          "Job programado que cuenta días hábiles para los plazos de descargo (5 y 15 días según documento)",
          "App móvil para inspectores: acceso por DNI y dispositivo autorizado, con JWT",
          "Evidencias fotográficas unidas en PDF con pdfkit y reportes con filtros por ordenanza, giro y fechas",
          "Medidas complementarias, reconsideración y apelación como parte del mismo expediente",
        ],
        mine: "Desarrollé el backend completo: diseño de la base de datos (~38 modelos), rutas, controladores, validaciones por rol y scripts para cargar roles y permisos.",
        tags: ["Node.js", "Express 5", "PostgreSQL", "Sequelize", "Socket.io", "node-schedule", "pdfkit", "JWT"],
      },
      {
        title: "Sistema de tareaje",
        cv: "Sistema de personal, horarios y asistencia con reconocimiento facial (Axxon). Proyecto en equipo: diseñé las tablas de la base de datos y desarrollé los módulos de catálogos (cargos, turnos, feriados, descansos, vacaciones, entre otros) con su CRUD.",
        kind: "Personal, horarios y asistencia",
        stack: ["node", "express", "postgres", "sequelize", "ws"],
        body: "Sistema de gestión del personal de la municipalidad: el legajo de cada trabajador, sus turnos y horarios, y el control diario de su asistencia. La asistencia se marca sola con reconocimiento facial y todo lo que la afecta (vacaciones, descansos, feriados, justificaciones) se gestiona en el mismo sistema.",
        flow: ["Empleado", "Turno y horario", "Marcación facial", "Asistencia", "Justificación"],
        points: [
          "Legajo del empleado: datos personales, foto, cargo, función, régimen laboral, subgerencia, jurisdicción y grado de estudios",
          "Turnos y rangos horarios por función",
          "Asistencia automática: cada hora se cruzan las detecciones faciales (Axxon) con el horario de cada trabajador",
          "Vacaciones, descansos y feriados que se respetan antes de marcar una falta",
          "Justificaciones con documentos adjuntos que corrigen asistencias ya registradas",
          "Reportes de asistencia diarios y por rango de fechas, con búsqueda y filtros",
          "Historial de auditoría: quién cambió qué, con el valor anterior y el nuevo",
          "Permisos por acción (crear, leer, editar, eliminar) en cada módulo y usuarios conectados en vivo",
        ],
        mine: "Proyecto en equipo. Diseñé las tablas de la base de datos y desarrollé los módulos de catálogos con su CRUD y validaciones: cargos, funciones, turnos, subgerencias, jurisdicciones, régimen laboral, grado de estudios, lugares de trabajo, feriados, descansos y vacaciones.",
        tags: ["Node.js", "Express", "PostgreSQL", "Sequelize", "Axxon API", "node-cron", "Socket.io", "JWT", "Multer"],
      },
      {
        title: "Sistema de incidencias con cámaras",
        cv: "Backend en Node.js y Express con Sequelize y WebSockets para notificaciones en tiempo real; login con roles y permisos, y gestión de incidencias, jurisdicciones y cámaras.",
        kind: "Alertas en tiempo real",
        stack: ["node", "express", "postgres", "sequelize", "ws"],
        body: "Backend para registrar y atender incidencias detectadas por las cámaras de la ciudad. Cuando entra una incidencia, los operadores la reciben al instante por WebSockets, sin recargar la página.",
        points: [
          "Notificaciones en tiempo real con WebSockets",
          "Login con roles y permisos",
          "Gestión de incidencias, jurisdicciones y cámaras",
        ],
        tags: ["Node.js", "Express", "Sequelize", "WebSockets", "RBAC"],
      },
      {
        title: "Sistema de ping",
        cv: "Programa de ping continuo a todas las cámaras y al gateway para detectar al instante qué cámara está caída.",
        kind: "Monitoreo",
        demo: "#monitor",
        stack: ["node"],
        body: "Programa que hace ping continuo a todas las cámaras y al gateway. Si una cámara deja de responder se sabe al instante cuál es, sin esperar a que alguien lo reporte; y revisando el gateway se distingue si el problema es de la cámara o de la red.",
        tags: ["Networking", "ICMP", "Monitoreo"],
      },
    ],
  },
  {
    company: "AmerikAG",
    role: "Desarrollador",
    when: "Ago 2023 – Jun 2024",
    where: "Primer empleo",
    items: [
      {
        title: "Inventario de equipos POS",
        cv: "Sistema de inventario en PHP para los equipos POS del almacén, con registro de salidas y trazabilidad del responsable de cada equipo.",
        kind: "Trazabilidad",
        stack: ["php"],
        body: "Sistema en PHP para controlar los equipos POS del almacén. Cada salida queda registrada con su responsable, así que en cualquier momento se sabe quién tiene cada equipo.",
        points: [
          "Registro de entradas y salidas de equipos",
          "Trazabilidad del responsable de cada equipo",
        ],
        tags: ["PHP", "SQL", "Inventario"],
      },
    ],
  },
];

export const personalProjects = [
  "Emprendimiento propio de desarrollo web para locales y restaurantes: diseño y desarrollo de landing pages y cartas digitales.",
  "Sistema de historia clínica digital para hospitales (en desarrollo): backend con NestJS, pensado para reemplazar el registro en papel y agilizar flujos como la interconsulta a traumatología.",
];

export const stack = [
  ["Lenguajes", "JavaScript, PHP, Python, SQL"],
  ["Backend", "Node.js, Express, NestJS, Sequelize, WebSockets"],
  ["Frontend y móvil", "Vue, React, Vite, Expo / React Native"],
  ["Bases de datos", "SQL Server, PostgreSQL, modelado dimensional (esquema estrella)"],
  ["Datos", "pandas, Spark SQL, Databricks, Delta Lake, Neo4j"],
  ["Herramientas y despliegue", "Git, GitHub, SAP Service Layer, IIS, Hostinger"],
];

export const education = {
  title: "Desarrollo de Software",
  school: "SENATI",
  degree: "Carrera técnica",
  when: "2021 – 2024",
  body: "Formación técnica en desarrollo de software, con proyectos prácticos en cada ciclo.",
  points: [
    "Desarrollo web y de escritorio, bases de datos y arquitectura de software",
    "Proyectos académicos con Java, PHP, JavaScript, Node.js, C#, MySQL, PostgreSQL y Laravel",
    "Metodología Scrum, Git/GitHub y buenas prácticas de desarrollo",
  ],
};

// Peticiones de ejemplo para la terminal del inicio (simuladas)
export const apiLogs = [
  ["GET", "/api/equipos?estado=salida", "200", [9, 30]],
  ["POST", "/api/incidencias", "201", [25, 60]],
  ["WS", "incidencia:nueva → 4 clientes", "emit", [1, 3]],
  ["PING", "CAM-07 192.168.10.27", "ok", [4, 18]],
  ["POST", "/b1s/v1/ServiceCalls", "201", [180, 320]],
  ["GET", "/api/tareaje/asistencia?fecha=hoy", "200", [20, 45]],
  ["PUT", "/api/mantenimiento/ot/1842", "200", [15, 40]],
  ["GET", "/api/fiscalizacion/actas?page=2", "200", [14, 35]],
  ["SYNC", "expo-app → agrobex-api", "ok", [40, 90]],
  ["GET", "/api/jurisdicciones", "200", [6, 20]],
  ["POST", "/auth/login", "200", [60, 110]],
  ["GET", "/api/camaras?estado=offline", "200", [8, 22]],
  ["PUT", "/api/equipos/POS-0219/responsable", "200", [12, 28]],
];
