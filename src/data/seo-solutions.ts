import type { Locale } from '../lib/site-context';

export type SolutionUnit = 'SAC' | 'MET' | 'SIAC' | 'UAS';

export type SolutionCriterion = {
  title: string;
  description: string;
};

export type SolutionFaq = {
  question: string;
  answer: string;
};

export type LocalizedSolutionContent = {
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  problem: string;
  scope: string;
  deliverables: string[];
  sectors: string[];
  criteria: SolutionCriterion[];
  faqs: SolutionFaq[];
};

export type SeoSolution = {
  slug: string;
  unit: SolutionUnit;
  index: string;
  relatedSlugs: string[];
  content: Record<Locale, LocalizedSolutionContent>;
};

export type SolutionSeoEntry = {
  title: string;
  description: string;
  section: string;
  pathname: string;
};

export const seoSolutions: SeoSolution[] = [
  {
    slug: 'videovigilancia-urbana',
    unit: 'SAC',
    index: '01.1',
    relatedSlugs: ['videoanalitica-inteligencia-artificial', 'centros-comando-control'],
    content: {
      es: {
        eyebrow: 'Seguridad electrónica · Diseño e integración',
        title: 'Videovigilancia urbana diseñada para operar, responder y conservar evidencia',
        metaTitle: 'Videovigilancia urbana y CCTV IP | Focus Ingeniería',
        metaDescription: 'Diseño e integración de CCTV IP, cámaras PTZ, almacenamiento y centros de monitoreo para municipios e infraestructura crítica en Colombia.',
        summary: 'Convertimos cámaras, red, almacenamiento y operación en un sistema coherente. El diseño parte del riesgo y del flujo de respuesta, no de una cantidad aislada de dispositivos.',
        problem: 'Una red de cámaras puede tener puntos ciegos, imágenes sin valor probatorio o interrupciones frecuentes aunque use equipos recientes. El problema suele estar en la cobertura, el transporte de datos, la retención, la configuración o la ausencia de un procedimiento claro para atender eventos.',
        scope: 'Realizamos levantamiento de campo, matriz de riesgos, estudio de cobertura y arquitectura de red. Dimensionamos cámaras, ópticas, energía, transmisión, almacenamiento y puestos de operación; integramos VMS y analítica cuando el caso lo justifica, y cerramos con pruebas de aceptación, documentación y capacitación.',
        deliverables: [
          'Plano de cobertura con objetivos por escena, riesgos y puntos críticos.',
          'Arquitectura de cámaras, red, energía, almacenamiento y plataforma VMS.',
          'Configuración, integración y protocolo de pruebas funcionales y de calidad de imagen.',
          'Plan de operación, mantenimiento, respaldos, accesos y gestión de evidencia.',
        ],
        sectors: ['Gobiernos y municipios', 'Terminales y movilidad', 'Infraestructura crítica', 'Campus industriales e institucionales'],
        criteria: [
          { title: 'Cobertura con propósito', description: 'Cada escena debe responder a una necesidad: detectar, reconocer, identificar o documentar. Más megapíxeles no corrigen una óptica o ubicación inadecuada.' },
          { title: 'Costo de ciclo de vida', description: 'Retención, licencias, enlaces, energía, repuestos y soporte deben evaluarse junto con la inversión inicial.' },
          { title: 'Interoperabilidad y seguridad', description: 'La plataforma debe integrarse con sistemas autorizados, limitar privilegios y conservar registros de auditoría.' },
        ],
        faqs: [
          { question: '¿Se puede aprovechar una red de cámaras existente?', answer: 'Sí, después de inventariar compatibilidad, estado, licencias, ancho de banda y calidad de imagen. El diagnóstico determina qué conservar, actualizar o reemplazar.' },
          { question: '¿Cuánto tiempo debe conservarse el video?', answer: 'Depende del riesgo, el flujo de investigación, la regulación aplicable y el presupuesto. Se calcula con resolución, cuadros por segundo, compresión, actividad de escena y redundancia.' },
          { question: '¿La analítica elimina la necesidad de operadores?', answer: 'No. La analítica prioriza eventos y reduce revisión manual, pero requiere reglas, calibración y validación humana dentro del procedimiento de respuesta.' },
        ],
      },
      en: {
        eyebrow: 'Electronic security · Engineering and integration',
        title: 'Urban video surveillance engineered for operations, response and usable evidence',
        metaTitle: 'Urban video surveillance and IP CCTV | Focus Ingeniería',
        metaDescription: 'Engineering and integration of IP CCTV, PTZ cameras, storage and monitoring centers for municipalities and critical infrastructure in Colombia.',
        summary: 'We turn cameras, networks, storage and operating procedures into one coherent system. Design starts with risk and response workflows, not an isolated device count.',
        problem: 'A camera network may still have blind spots, unusable evidence or recurring outages even when its devices are recent. The root cause is often coverage, data transport, retention, configuration or the absence of a clear event response procedure.',
        scope: 'We perform field surveys, risk mapping, coverage studies and network architecture. We size cameras, lenses, power, transmission, storage and operator positions; integrate VMS and analytics where justified; and close with acceptance testing, documentation and training.',
        deliverables: [
          'Coverage plan with scene objectives, risks and critical locations.',
          'Camera, network, power, storage and VMS architecture.',
          'Configuration, integration and functional and image-quality acceptance protocol.',
          'Operations, maintenance, backup, access and evidence-management plan.',
        ],
        sectors: ['Government and municipalities', 'Transit and mobility', 'Critical infrastructure', 'Industrial and institutional campuses'],
        criteria: [
          { title: 'Purpose-led coverage', description: 'Every scene should support detection, recognition, identification or documentation. More megapixels cannot fix the wrong lens or position.' },
          { title: 'Lifecycle cost', description: 'Retention, licenses, links, energy, spare parts and support belong in the decision alongside initial investment.' },
          { title: 'Interoperability and security', description: 'The platform should connect to authorized systems, limit privileges and preserve audit trails.' },
        ],
        faqs: [
          { question: 'Can an existing camera network be reused?', answer: 'Yes, after assessing compatibility, condition, licenses, bandwidth and image quality. The assessment determines what to retain, upgrade or replace.' },
          { question: 'How long should video be retained?', answer: 'It depends on risk, investigation workflows, applicable rules and budget. Sizing considers resolution, frame rate, compression, scene activity and redundancy.' },
          { question: 'Do analytics remove the need for operators?', answer: 'No. Analytics can prioritize events and reduce manual review, but rules, calibration and human validation remain part of the response process.' },
        ],
      },
    },
  },
  {
    slug: 'videoanalitica-inteligencia-artificial',
    unit: 'SAC',
    index: '01.2',
    relatedSlugs: ['videovigilancia-urbana', 'analitica-datos-inteligencia-artificial'],
    content: {
      es: {
        eyebrow: 'Analítica de video · IA aplicada',
        title: 'Videoanalítica enfocada en eventos que su operación puede atender',
        metaTitle: 'Videoanalítica con inteligencia artificial | Focus Ingeniería',
        metaDescription: 'Diseñamos pilotos e integramos analítica de video para detección, conteo, aforo y alertas con criterios medibles y supervisión humana.',
        summary: 'Definimos casos de uso medibles, validamos la calidad de las escenas y ajustamos umbrales antes de escalar. La meta no es producir más alarmas, sino información accionable.',
        problem: 'Los operadores pueden recibir demasiadas señales, revisar múltiples pantallas y perder eventos importantes. Una analítica instalada sin datos de referencia, condiciones de escena o responsables de respuesta añade falsas alarmas en vez de reducir carga operativa.',
        scope: 'Traducimos el objetivo operativo en reglas y métricas de aceptación. Evaluamos cámaras, iluminación, perspectiva y datos; decidimos procesamiento en borde o servidor; ejecutamos un piloto representativo; integramos alertas con VMS, tableros o flujos de incidentes; y documentamos calibración y supervisión.',
        deliverables: [
          'Matriz de casos de uso, escenas, eventos, responsables y métricas de aceptación.',
          'Piloto controlado con línea base, resultados, limitaciones y recomendación de escala.',
          'Reglas, zonas, horarios, umbrales e integración de notificaciones.',
          'Guía de operación, recalibración, auditoría y tratamiento de datos.',
        ],
        sectors: ['Seguridad urbana', 'Movilidad y transporte', 'Industria y logística', 'Comercio e instalaciones de alta afluencia'],
        criteria: [
          { title: 'Caso de uso verificable', description: '“Usar IA” no es un objetivo. Debe definirse qué evento importa, cómo se confirma y qué acción genera.' },
          { title: 'Calidad de la escena', description: 'Ángulo, densidad, iluminación, oclusiones y movimiento determinan si una analítica es viable.' },
          { title: 'Gobierno del modelo', description: 'Cambios de entorno requieren medición, revisión de errores y ajustes controlados, no una configuración única para siempre.' },
        ],
        faqs: [
          { question: '¿Funciona sobre cámaras existentes?', answer: 'Puede funcionar si la resolución, perspectiva, estabilidad y protocolo son compatibles. Una prueba con escenas reales evita prometer resultados antes de medir.' },
          { question: '¿Cómo se controlan las falsas alarmas?', answer: 'Con una línea base, muestras representativas, reglas por horario o zona, umbrales documentados y revisión periódica de falsos positivos y falsos negativos.' },
          { question: '¿Toda analítica necesita reconocimiento facial?', answer: 'No. Conteo, permanencia, cruce de línea, objetos abandonados o clasificación vehicular pueden resolver el objetivo sin identificar personas.' },
        ],
      },
      en: {
        eyebrow: 'Video analytics · Applied AI',
        title: 'Video analytics centered on events your operation can actually handle',
        metaTitle: 'AI video analytics integration | Focus Ingeniería',
        metaDescription: 'We design pilots and integrate video analytics for detection, counting, occupancy and alerts with measurable criteria and human oversight.',
        summary: 'We define measurable use cases, validate scene quality and tune thresholds before scaling. The goal is not more alarms; it is actionable information.',
        problem: 'Operators may receive excessive signals, monitor too many screens and miss important events. Analytics deployed without baseline data, scene conditions or response ownership creates false alarms instead of reducing operational load.',
        scope: 'We translate the operating goal into rules and acceptance metrics. We assess cameras, lighting, perspective and data; choose edge or server processing; run a representative pilot; integrate alerts with VMS, dashboards or incident workflows; and document calibration and oversight.',
        deliverables: [
          'Use-case matrix covering scenes, events, owners and acceptance metrics.',
          'Controlled pilot with baseline, findings, limitations and scale recommendation.',
          'Rules, zones, schedules, thresholds and notification integrations.',
          'Operations, recalibration, audit and data-handling guide.',
        ],
        sectors: ['Urban security', 'Mobility and transportation', 'Industry and logistics', 'Retail and high-traffic facilities'],
        criteria: [
          { title: 'Testable use case', description: '“Use AI” is not an objective. Define which event matters, how it is confirmed and what action it triggers.' },
          { title: 'Scene quality', description: 'Angle, density, lighting, occlusion and motion determine whether an analytic is viable.' },
          { title: 'Model governance', description: 'Environmental changes require measurement, error review and controlled tuning rather than one permanent configuration.' },
        ],
        faqs: [
          { question: 'Can it run on existing cameras?', answer: 'It may, when resolution, perspective, stability and protocols are suitable. Testing representative scenes avoids promises before evidence.' },
          { question: 'How are false alarms controlled?', answer: 'Through a baseline, representative samples, time- or zone-based rules, documented thresholds and periodic review of false positives and false negatives.' },
          { question: 'Does every analytic require facial recognition?', answer: 'No. Counting, dwell time, line crossing, abandoned objects or vehicle classification may solve the objective without identifying people.' },
        ],
      },
    },
  },
  {
    slug: 'centros-comando-control',
    unit: 'SAC',
    index: '01.3',
    relatedSlugs: ['videovigilancia-urbana', 'integracion-sistemas'],
    content: {
      es: {
        eyebrow: 'Operación integrada · Centros de control',
        title: 'Centros de comando diseñados alrededor de decisiones, no de pantallas',
        metaTitle: 'Centros de comando y control integrados | Focus Ingeniería',
        metaDescription: 'Diseño e integración de centros de comando, salas de crisis, videowalls, comunicaciones y plataformas operativas para respuesta coordinada.',
        summary: 'Alineamos procesos, personas, información y tecnología para que un evento llegue al responsable correcto con contexto, prioridad y trazabilidad.',
        problem: 'Cuando video, radio, alarmas, mapas y reportes viven en consolas separadas, el operador reconstruye manualmente cada incidente. Esto aumenta tiempos, duplica comunicaciones y dificulta aprender de lo ocurrido.',
        scope: 'Desarrollamos el concepto de operación, flujos de escalamiento, distribución ergonómica y arquitectura audiovisual, de red y plataforma. Integramos fuentes autorizadas, comunicaciones y registro de incidentes; diseñamos continuidad eléctrica y tecnológica; y validamos escenarios con usuarios antes de la puesta en servicio.',
        deliverables: [
          'Concepto de operación, perfiles, turnos, flujos de decisión y matriz de escalamiento.',
          'Diseño de sala, ergonomía, acústica, videowall, consolas, red y respaldo eléctrico.',
          'Arquitectura de integración entre video, comunicaciones, mapas, alarmas e incidentes.',
          'Pruebas por escenario, procedimientos, capacitación y plan de continuidad.',
        ],
        sectors: ['Seguridad ciudadana', 'Emergencias y gestión del riesgo', 'Utilities e infraestructura crítica', 'Movilidad y grandes instalaciones'],
        criteria: [
          { title: 'Proceso antes que mobiliario', description: 'Roles y decisiones definen la información y el diseño físico que necesita cada puesto.' },
          { title: 'Continuidad proporcional', description: 'Redundancia, energía y recuperación deben responder al impacto real de una indisponibilidad.' },
          { title: 'Operación mantenible', description: 'La solución debe poder actualizarse, probarse y soportarse sin depender de conocimiento informal.' },
        ],
        faqs: [
          { question: '¿Se puede modernizar una sala sin detener la operación?', answer: 'Sí, cuando se diseña una transición por fases, entornos temporales y ventanas de cambio con reversa documentada.' },
          { question: '¿Un videowall más grande mejora la respuesta?', answer: 'Solo si muestra información priorizada y legible para una decisión. La superficie visual debe derivarse de flujos y distancias, no ser el punto de partida.' },
          { question: '¿Se integran plataformas de distintos fabricantes?', answer: 'Se evalúan APIs, estándares, licencias y restricciones de cada sistema. La integración se prueba por caso de uso antes de comprometer su alcance.' },
        ],
      },
      en: {
        eyebrow: 'Integrated operations · Command centers',
        title: 'Command centers designed around decisions, not display counts',
        metaTitle: 'Integrated command and control centers | Focus Ingeniería',
        metaDescription: 'Engineering and integration of command centers, crisis rooms, video walls, communications and operational platforms for coordinated response.',
        summary: 'We align processes, people, information and technology so an event reaches the right owner with context, priority and traceability.',
        problem: 'When video, radio, alarms, maps and reports live in separate consoles, operators must reconstruct each incident manually. This increases response time, duplicates communication and makes lessons difficult to capture.',
        scope: 'We develop the concept of operations, escalation flows, ergonomic layout and audiovisual, network and platform architecture. We integrate authorized sources, communications and incident records; design electrical and technology continuity; and validate scenarios with users before commissioning.',
        deliverables: [
          'Concept of operations, roles, shifts, decision flows and escalation matrix.',
          'Room, ergonomics, acoustics, video wall, console, network and backup-power design.',
          'Integration architecture for video, communications, maps, alarms and incidents.',
          'Scenario testing, procedures, training and continuity plan.',
        ],
        sectors: ['Public safety', 'Emergency and risk management', 'Utilities and critical infrastructure', 'Mobility and large facilities'],
        criteria: [
          { title: 'Process before furniture', description: 'Roles and decisions determine what information and physical layout each position needs.' },
          { title: 'Proportionate continuity', description: 'Redundancy, power and recovery should match the actual impact of downtime.' },
          { title: 'Maintainable operations', description: 'The solution should be testable, supportable and upgradeable without relying on undocumented knowledge.' },
        ],
        faqs: [
          { question: 'Can a room be modernized without stopping operations?', answer: 'Yes, with a phased transition, temporary environments and documented change and rollback windows.' },
          { question: 'Does a larger video wall improve response?', answer: 'Only when it presents prioritized, readable information for a decision. Visual area should follow workflows and viewing distances, not lead the design.' },
          { question: 'Can platforms from different vendors be integrated?', answer: 'We assess APIs, standards, licenses and constraints for each system. Integration is tested by use case before scope is committed.' },
        ],
      },
    },
  },
  {
    slug: 'control-acceso-biometrico',
    unit: 'SAC',
    index: '01.4',
    relatedSlugs: ['centros-comando-control', 'soc-ciberseguridad'],
    content: {
      es: {
        eyebrow: 'Identidad física · Acceso seguro',
        title: 'Control de acceso que protege zonas críticas sin bloquear la operación',
        metaTitle: 'Control de acceso y biometría empresarial | Focus Ingeniería',
        metaDescription: 'Diseño e integración de control de acceso, biometría, visitantes, torniquetes y credenciales con trazabilidad y continuidad operativa.',
        summary: 'Diseñamos el acceso como un flujo de identidad, autorización y evidencia. La biometría es una opción dentro de la arquitectura, no una respuesta automática para todos los espacios.',
        problem: 'Credenciales compartidas, altas y bajas tardías, puertas aisladas y registros incompletos crean exposición y fricción. En una emergencia, un sistema mal diseñado también puede interferir con evacuación o continuidad.',
        scope: 'Clasificamos zonas y perfiles, modelamos flujos de empleados, contratistas y visitantes, y definimos credenciales y factores de autenticación. Diseñamos controladores, lectores, cerraduras, torniquetes, comunicaciones y respaldo; integramos directorio, video o gestión de visitantes; y probamos operación normal, contingencia y evacuación.',
        deliverables: [
          'Matriz de zonas, perfiles, horarios, reglas de acceso y excepciones.',
          'Diseño de puertas, dispositivos, controladores, red, energía y respaldo.',
          'Flujos de enrolamiento, visitantes, contratistas, altas, bajas y auditoría.',
          'Pruebas de contingencia, evacuación, integración y recuperación.',
        ],
        sectors: ['Industria y logística', 'Edificios corporativos', 'Salud y educación', 'Centros de datos e infraestructura crítica'],
        criteria: [
          { title: 'Riesgo por zona', description: 'No todas las puertas requieren el mismo factor, retención de datos o nivel de disponibilidad.' },
          { title: 'Privacidad desde el diseño', description: 'La necesidad, finalidad, retención y protección de datos biométricos deben definirse antes del enrolamiento.' },
          { title: 'Seguridad de vida', description: 'Cerraduras, alarmas y evacuación deben coordinarse para que la protección no cree un peligro adicional.' },
        ],
        faqs: [
          { question: '¿La biometría es necesaria en todos los accesos?', answer: 'No. Tarjeta, móvil, PIN o combinaciones pueden ser más adecuadas según riesgo, población, privacidad y entorno.' },
          { question: '¿Puede integrarse con recursos humanos o directorio corporativo?', answer: 'Sí, si existen interfaces y reglas claras de gobierno. La fuente maestra de identidad y los tiempos de baja deben quedar definidos.' },
          { question: '¿Qué ocurre si falla la red o la energía?', answer: 'Se diseña el comportamiento por puerta: operación local, respaldo, registro diferido y condición segura o protegida según el riesgo y la normativa.' },
        ],
      },
      en: {
        eyebrow: 'Physical identity · Secure access',
        title: 'Access control that protects critical areas without blocking operations',
        metaTitle: 'Enterprise access control and biometrics | Focus Ingeniería',
        metaDescription: 'Engineering and integration of access control, biometrics, visitor management, turnstiles and credentials with traceability and continuity.',
        summary: 'We design access as a flow of identity, authorization and evidence. Biometrics are one architectural option, not the default answer for every space.',
        problem: 'Shared credentials, delayed offboarding, isolated doors and incomplete records create exposure and friction. During an emergency, a poorly designed system may also interfere with evacuation or continuity.',
        scope: 'We classify areas and profiles, model employee, contractor and visitor flows, and define credentials and authentication factors. We design controllers, readers, locks, turnstiles, communications and backup; integrate directories, video or visitor management; and test normal, contingency and evacuation modes.',
        deliverables: [
          'Area, profile, schedule, access-rule and exception matrix.',
          'Door, device, controller, network, power and backup design.',
          'Enrollment, visitor, contractor, onboarding, offboarding and audit workflows.',
          'Contingency, evacuation, integration and recovery tests.',
        ],
        sectors: ['Industry and logistics', 'Corporate buildings', 'Healthcare and education', 'Data centers and critical infrastructure'],
        criteria: [
          { title: 'Risk by area', description: 'Not every door requires the same factor, data retention or availability tier.' },
          { title: 'Privacy by design', description: 'Need, purpose, retention and protection for biometric data should be established before enrollment.' },
          { title: 'Life safety', description: 'Locks, alarms and evacuation must work together so protection does not create an additional hazard.' },
        ],
        faqs: [
          { question: 'Are biometrics necessary at every entrance?', answer: 'No. Cards, mobile credentials, PINs or combinations may fit better depending on risk, population, privacy and environment.' },
          { question: 'Can it integrate with HR or a corporate directory?', answer: 'Yes, when interfaces and governance rules are clear. The identity source of record and offboarding timing must be defined.' },
          { question: 'What happens during network or power failure?', answer: 'Behavior is designed per door, including local operation, backup, deferred logging and fail-safe or fail-secure states according to risk and applicable rules.' },
        ],
      },
    },
  },
  {
    slug: 'zonas-wifi-publicas',
    unit: 'MET',
    index: '02.1',
    relatedSlugs: ['redes-fibra-optica', 'integracion-sistemas'],
    content: {
      es: {
        eyebrow: 'Conectividad territorial · WiFi administrado',
        title: 'Zonas WiFi públicas dimensionadas para demanda real y operación sostenible',
        metaTitle: 'Zonas WiFi públicas y conectividad ciudadana | Focus',
        metaDescription: 'Diseño de WiFi público con estudios RF, backhaul, portal, seguridad, monitoreo y capacidad para municipios y espacios de alta afluencia.',
        summary: 'Diseñamos cobertura, capacidad, transporte y soporte como un solo servicio. Una señal visible no equivale a una experiencia estable cuando crecen los usuarios.',
        problem: 'Los puntos de acceso suelen evaluarse por alcance teórico, pero la concurrencia, interferencia, backhaul y autenticación determinan el resultado. Sin monitoreo ni modelo de soporte, una zona puede degradarse sin que el operador entienda por qué.',
        scope: 'Caracterizamos usuarios, aplicaciones, horarios y espacios; realizamos diseño y validación RF; dimensionamos acceso, enlaces, energía y gestión central; definimos portal, políticas de uso, segmentación y tratamiento de datos; y configuramos observabilidad, mesa de ayuda y criterios de aceptación.',
        deliverables: [
          'Modelo de demanda, diseño RF, mapas de cobertura y capacidad por zona.',
          'Arquitectura de acceso, backhaul, segmentación, energía y administración central.',
          'Portal cautivo, políticas de sesión, seguridad y métricas de servicio.',
          'Pruebas de cobertura y carga, tablero operativo y procedimiento de soporte.',
        ],
        sectors: ['Municipios y espacio público', 'Parques y escenarios deportivos', 'Educación y bibliotecas', 'Terminales y centros de atención'],
        criteria: [
          { title: 'Capacidad antes que barras', description: 'El diseño debe considerar usuarios simultáneos, tráfico esperado y calidad de servicio, no solo potencia de señal.' },
          { title: 'Backhaul verificable', description: 'La red inalámbrica no puede compensar un enlace de salida insuficiente o sin resiliencia.' },
          { title: 'Operación y datos', description: 'Privacidad, sesiones, abuso, monitoreo y soporte deben formar parte del servicio desde el inicio.' },
        ],
        faqs: [
          { question: '¿Cuántos usuarios soporta un punto de acceso?', answer: 'Depende del modelo, espectro, clientes, aplicaciones y condiciones RF. Se dimensiona por demanda y se valida con pruebas, no con un número comercial aislado.' },
          { question: '¿Puede instalarse en espacios abiertos?', answer: 'Sí, con equipos, gabinetes, protección eléctrica, montaje y enlaces adecuados al clima, vandalismo y geometría del lugar.' },
          { question: '¿Cómo se controla el uso indebido?', answer: 'Con segmentación, políticas, filtros acordes al servicio, límites de sesión, registro proporcional y procedimientos de atención, respetando la normativa de datos.' },
        ],
      },
      en: {
        eyebrow: 'Territorial connectivity · Managed WiFi',
        title: 'Public WiFi zones sized for real demand and sustainable operations',
        metaTitle: 'Public WiFi zones and community connectivity | Focus',
        metaDescription: 'Public WiFi engineering with RF studies, backhaul, portal, security, monitoring and capacity for municipalities and high-traffic spaces.',
        summary: 'We design coverage, capacity, transport and support as one service. A visible signal does not guarantee a stable experience as user counts grow.',
        problem: 'Access points are often judged by theoretical range, while concurrency, interference, backhaul and authentication determine actual performance. Without monitoring and a support model, a zone may degrade without a clear diagnosis.',
        scope: 'We characterize users, applications, schedules and spaces; perform RF design and validation; size access, links, power and centralized management; define portals, use policies, segmentation and data handling; and configure observability, service desk and acceptance criteria.',
        deliverables: [
          'Demand model, RF design, coverage maps and capacity by zone.',
          'Access, backhaul, segmentation, power and centralized-management architecture.',
          'Captive portal, session policies, security and service metrics.',
          'Coverage and load testing, operations dashboard and support procedure.',
        ],
        sectors: ['Municipalities and public space', 'Parks and sports venues', 'Education and libraries', 'Terminals and service centers'],
        criteria: [
          { title: 'Capacity before signal bars', description: 'Design should consider concurrent users, expected traffic and service quality, not signal strength alone.' },
          { title: 'Verifiable backhaul', description: 'The wireless network cannot compensate for an undersized or non-resilient upstream link.' },
          { title: 'Operations and data', description: 'Privacy, sessions, abuse controls, monitoring and support should be designed into the service.' },
        ],
        faqs: [
          { question: 'How many users can one access point support?', answer: 'It depends on the model, spectrum, clients, applications and RF conditions. Capacity is engineered from demand and validated through tests, not a single marketing number.' },
          { question: 'Can it be deployed outdoors?', answer: 'Yes, with equipment, enclosures, electrical protection, mounting and links suited to weather, vandalism and site geometry.' },
          { question: 'How is misuse controlled?', answer: 'Through segmentation, service-appropriate policies, session limits, proportionate logging and response procedures while respecting data rules.' },
        ],
      },
    },
  },
  {
    slug: 'redes-fibra-optica',
    unit: 'MET',
    index: '02.2',
    relatedSlugs: ['zonas-wifi-publicas', 'centros-comando-control'],
    content: {
      es: {
        eyebrow: 'Infraestructura de telecomunicaciones · Fibra óptica',
        title: 'Redes de fibra óptica con rutas, reservas y pruebas que facilitan crecer',
        metaTitle: 'Diseño e instalación de redes de fibra óptica | Focus',
        metaDescription: 'Diseño, construcción, empalme y certificación de redes de fibra óptica con topologías resilientes, documentación y pruebas OTDR.',
        summary: 'Construimos el medio físico como un activo documentado. Topología, obra civil, empalmes, reservas y medición se diseñan para continuidad y expansión, no solo para encender el primer enlace.',
        problem: 'Una red puede operar hoy y ser difícil de mantener mañana si no se conocen rutas, fibras ocupadas, pérdidas, reservas o puntos de empalme. Los cortes y ampliaciones se vuelven más costosos cuando la documentación no representa lo instalado.',
        scope: 'Levantamos rutas y restricciones, definimos topología, hilos, cierres, ODF, canalizaciones y redundancia, y coordinamos obra civil o tendido aéreo según el entorno. Ejecutamos fusión, identificación y pruebas de potencia y OTDR; entregamos planos conforme a obra, trazabilidad y plan de mantenimiento.',
        deliverables: [
          'Estudio de rutas, topología, presupuesto óptico y estrategia de resiliencia.',
          'Diseño de canalización, cable, cierres, reservas, empalmes, ODF y etiquetado.',
          'Protocolos de fusión, medición de potencia y trazas OTDR por enlace.',
          'Planos conforme a obra, matriz de fibras y procedimiento de mantenimiento.',
        ],
        sectors: ['Gobierno y redes metropolitanas', 'Energía y utilities', 'Industria y campus', 'Operadores e infraestructura de transporte'],
        criteria: [
          { title: 'Ruta y riesgo compartido', description: 'Dos enlaces no son redundantes si recorren el mismo ducto, poste o punto vulnerable.' },
          { title: 'Capacidad de expansión', description: 'Hilos, espacio, cierres y puertos deben contemplar crecimiento sin sobredimensionar sin criterio.' },
          { title: 'Evidencia de aceptación', description: 'La certificación requiere límites acordados, equipos calibrados y trazas asociadas a cada fibra.' },
        ],
        faqs: [
          { question: '¿Conviene fibra aérea o subterránea?', answer: 'Depende de permisos, costo, exposición, tiempo, mantenimiento y rutas disponibles. El estudio compara alternativas y riesgos de ciclo de vida.' },
          { question: '¿Se pueden aprovechar ductos existentes?', answer: 'Sí, después de inspeccionar continuidad, ocupación, diámetro, cámaras, radios de curvatura y condición física.' },
          { question: '¿Qué demuestra una prueba OTDR?', answer: 'Permite localizar eventos y estimar pérdidas a lo largo del enlace. Se complementa con medición de potencia y criterios de aceptación definidos para la aplicación.' },
        ],
      },
      en: {
        eyebrow: 'Telecommunications infrastructure · Fiber optics',
        title: 'Fiber-optic networks with routes, reserves and testing built for growth',
        metaTitle: 'Fiber-optic network design and installation | Focus',
        metaDescription: 'Design, construction, splicing and certification of fiber-optic networks with resilient topologies, documentation and OTDR testing.',
        summary: 'We build the physical medium as a documented asset. Topology, civil works, splices, reserves and measurements support continuity and expansion, not only the first live link.',
        problem: 'A network may work today yet become difficult to maintain when routes, occupied fibers, losses, reserves or splice points are unknown. Outages and expansion become more expensive when records do not match the installed asset.',
        scope: 'We survey routes and constraints; define topology, strand counts, closures, ODFs, pathways and redundancy; and coordinate civil works or aerial deployment for the environment. We perform fusion, identification, power and OTDR testing, then deliver as-built drawings, traceability and maintenance plans.',
        deliverables: [
          'Route study, topology, optical budget and resilience strategy.',
          'Pathway, cable, closure, reserve, splice, ODF and labeling design.',
          'Fusion, power measurement and OTDR trace protocols per link.',
          'As-built plans, fiber matrix and maintenance procedure.',
        ],
        sectors: ['Government and metropolitan networks', 'Energy and utilities', 'Industry and campuses', 'Carriers and transportation infrastructure'],
        criteria: [
          { title: 'Route diversity', description: 'Two links are not redundant when they share the same duct, pole or vulnerable point.' },
          { title: 'Expansion capacity', description: 'Strands, space, closures and ports should accommodate justified growth without arbitrary oversizing.' },
          { title: 'Acceptance evidence', description: 'Certification needs agreed limits, calibrated instruments and traces tied to each fiber.' },
        ],
        faqs: [
          { question: 'Is aerial or underground fiber better?', answer: 'It depends on permits, cost, exposure, schedule, maintenance and available routes. The study compares alternatives and lifecycle risk.' },
          { question: 'Can existing ducts be reused?', answer: 'Yes, after inspecting continuity, occupancy, diameter, chambers, bend radii and physical condition.' },
          { question: 'What does an OTDR test prove?', answer: 'It locates events and estimates loss along the link. It is complemented by power measurement and acceptance criteria defined for the application.' },
        ],
      },
    },
  },
  {
    slug: 'alumbrado-publico-inteligente',
    unit: 'MET',
    index: '02.3',
    relatedSlugs: ['semaforizacion-inteligente', 'analitica-datos-inteligencia-artificial'],
    content: {
      es: {
        eyebrow: 'Eficiencia urbana · Alumbrado conectado',
        title: 'Alumbrado público inteligente basado en desempeño fotométrico y mantenibilidad',
        metaTitle: 'Alumbrado público inteligente y telegestión | Focus',
        metaDescription: 'Diseño de iluminación LED, controles y telegestión con inventario, fotometría, medición y operación para proyectos de alumbrado público.',
        summary: 'La modernización se evalúa por visibilidad, uniformidad, consumo, disponibilidad y capacidad de mantenimiento. Potencia y ahorro se verifican dentro de ese balance.',
        problem: 'Cambiar luminarias sin estudiar geometría, niveles, redes y operación puede producir zonas sobreiluminadas, sombras, fallas difíciles de ubicar o ahorros inferiores a lo esperado. Un inventario incompleto también debilita la planeación y la supervisión contractual.',
        scope: 'Actualizamos inventario y condiciones eléctricas, definimos clases y criterios fotométricos, modelamos alternativas LED y controles, y diseñamos comunicaciones y telegestión cuando aportan valor. Establecemos medición de línea base, pruebas, recepción, gestión de alarmas y mantenimiento por activo.',
        deliverables: [
          'Inventario georreferenciado y diagnóstico de luminarias, apoyos, circuitos y tableros.',
          'Memorias y simulaciones fotométricas con criterios de uniformidad y deslumbramiento.',
          'Diseño eléctrico, controles, comunicaciones y plataforma de telegestión.',
          'Protocolo de medición, recepción, alarmas, mantenimiento y actualización del inventario.',
        ],
        sectors: ['Municipios y concesiones', 'Vías y corredores', 'Parques y espacio público', 'Campus e instalaciones industriales'],
        criteria: [
          { title: 'Fotometría antes que potencia', description: 'La eficiencia solo es útil si la solución mantiene los niveles, uniformidad y confort requeridos para el espacio.' },
          { title: 'Mantenimiento verificable', description: 'Inventario, alarmas, repuestos y tiempos de atención convierten la telegestión en una herramienta operativa.' },
          { title: 'Interoperabilidad', description: 'Protocolos, propiedad de datos y posibilidad de reemplazo deben revisarse para reducir dependencia innecesaria.' },
        ],
        faqs: [
          { question: '¿Cuánto ahorro produce una modernización LED?', answer: 'No existe un porcentaje universal. Se calcula desde la línea base, horas de uso, potencia, regulación, pérdidas y estrategia de control, y luego se verifica con medición.' },
          { question: '¿Se pueden conservar postes y redes existentes?', answer: 'Solo después de evaluar condición estructural y eléctrica, geometría, protecciones, puesta a tierra y capacidad de los circuitos.' },
          { question: '¿La telegestión es necesaria en todos los puntos?', answer: 'Depende del tamaño, criticidad y modelo de operación. Puede desplegarse por circuitos, nodos o luminarias según el valor de detectar y controlar cada activo.' },
        ],
      },
      en: {
        eyebrow: 'Urban efficiency · Connected lighting',
        title: 'Smart public lighting grounded in photometric performance and maintainability',
        metaTitle: 'Smart public lighting and remote management | Focus',
        metaDescription: 'LED lighting, controls and remote-management engineering with inventory, photometrics, measurement and operations for public-lighting projects.',
        summary: 'Modernization is assessed through visibility, uniformity, consumption, availability and maintenance. Wattage and savings are verified within that balance.',
        problem: 'Replacing luminaires without studying geometry, levels, networks and operations can create overlit areas, shadows, hard-to-locate failures or lower-than-expected savings. An incomplete inventory also weakens planning and contract oversight.',
        scope: 'We update asset and electrical-condition inventories, define classes and photometric criteria, model LED and control alternatives, and design communications and remote management where valuable. We establish baseline measurement, testing, acceptance, alarm handling and asset-level maintenance.',
        deliverables: [
          'Georeferenced inventory and assessment of luminaires, poles, circuits and panels.',
          'Photometric calculations and simulations covering uniformity and glare criteria.',
          'Electrical, control, communications and remote-management design.',
          'Measurement, acceptance, alarm, maintenance and inventory-update protocol.',
        ],
        sectors: ['Municipalities and concessions', 'Roads and corridors', 'Parks and public space', 'Campuses and industrial facilities'],
        criteria: [
          { title: 'Photometrics before wattage', description: 'Efficiency only matters when required levels, uniformity and visual comfort are maintained.' },
          { title: 'Verifiable maintenance', description: 'Inventory, alarms, spares and response times turn remote management into an operational tool.' },
          { title: 'Interoperability', description: 'Protocols, data ownership and replacement options should be reviewed to limit unnecessary dependency.' },
        ],
        faqs: [
          { question: 'How much can an LED modernization save?', answer: 'There is no universal percentage. Savings are calculated from baseline, operating hours, wattage, dimming, losses and control strategy, then verified through measurement.' },
          { question: 'Can existing poles and networks remain?', answer: 'Only after assessing structural and electrical condition, geometry, protection, grounding and circuit capacity.' },
          { question: 'Is remote management needed at every point?', answer: 'It depends on scale, criticality and the operating model. It may be deployed by circuit, node or luminaire based on the value of detecting and controlling each asset.' },
        ],
      },
    },
  },
  {
    slug: 'semaforizacion-inteligente',
    unit: 'MET',
    index: '02.4',
    relatedSlugs: ['alumbrado-publico-inteligente', 'videoanalitica-inteligencia-artificial'],
    content: {
      es: {
        eyebrow: 'Movilidad · Control de tráfico',
        title: 'Semaforización inteligente que combina seguridad vial, datos y operación central',
        metaTitle: 'Semaforización inteligente y control de tráfico | Focus',
        metaDescription: 'Diseño e integración de controladores, detección, comunicaciones y centrales de tráfico para intersecciones coordinadas y seguras.',
        summary: 'La inteligencia no reside en un único algoritmo. Surge de aforos confiables, planes seguros, controladores mantenibles y una central que observa y ajusta con trazabilidad.',
        problem: 'Intersecciones con planes desactualizados, relojes sin coordinación o detectores fuera de servicio generan demoras y comportamientos inseguros. Automatizar sin una línea base puede trasladar la congestión a otro corredor o dificultar la atención de fallas.',
        scope: 'Levantamos geometría, equipos, comunicaciones y demanda; coordinamos estudios de tránsito y seguridad; diseñamos grupos, fases, tiempos y lógica de respaldo; integramos detección y comunicaciones con controladores y central; y validamos estados seguros, coordinación, alarmas y desempeño posterior.',
        deliverables: [
          'Inventario de intersecciones, diagnóstico y línea base de operación y demanda.',
          'Diseño de fases, grupos, planes, detección, controlador, gabinetes y energía.',
          'Arquitectura de comunicaciones, central de tráfico, monitoreo y gestión de fallas.',
          'Protocolos de seguridad, pruebas, puesta en marcha y evaluación antes/después.',
        ],
        sectors: ['Autoridades de tránsito', 'Corredores urbanos', 'Terminales y accesos', 'Desarrollos y complejos de gran escala'],
        criteria: [
          { title: 'Seguridad como restricción', description: 'Tiempos peatonales, despejes, conflictos y estados de falla deben validarse antes de optimizar capacidad.' },
          { title: 'Datos representativos', description: 'Aforos, colas y tiempos de recorrido deben cubrir periodos y condiciones relevantes, no una muestra aislada.' },
          { title: 'Operación explicable', description: 'El centro necesita saber qué plan está activo, por qué cambió y qué hacer cuando un sensor o enlace falla.' },
        ],
        faqs: [
          { question: '¿Adaptativo y sincronizado significan lo mismo?', answer: 'No. La coordinación alinea planes entre intersecciones; un sistema adaptativo ajusta parámetros usando datos. Pueden combinarse según corredor y capacidad operativa.' },
          { question: '¿Qué pasa si falla la comunicación con la central?', answer: 'El controlador debe conservar planes locales y transitar a estados definidos. El comportamiento de contingencia forma parte del diseño y las pruebas.' },
          { question: '¿Cuándo se pueden evaluar resultados?', answer: 'Después de estabilizar detección, planes y hábitos de circulación. Se comparan indicadores equivalentes y se documentan factores externos que puedan sesgar la lectura.' },
        ],
      },
      en: {
        eyebrow: 'Mobility · Traffic control',
        title: 'Smart traffic signals combining road safety, data and central operations',
        metaTitle: 'Smart traffic signals and traffic control | Focus',
        metaDescription: 'Engineering and integration of controllers, detection, communications and traffic-management centers for safe, coordinated intersections.',
        summary: 'Intelligence does not reside in one algorithm. It comes from reliable counts, safe timing plans, maintainable controllers and a center that observes and adjusts with traceability.',
        problem: 'Intersections with outdated plans, unsynchronized clocks or failed detectors create delays and unsafe behavior. Automating without a baseline can shift congestion to another corridor or make failures harder to manage.',
        scope: 'We survey geometry, equipment, communications and demand; coordinate traffic and safety studies; design groups, phases, timings and fallback logic; integrate detection and communications with controllers and the center; and validate safe states, coordination, alarms and post-deployment performance.',
        deliverables: [
          'Intersection inventory, assessment and operations and demand baseline.',
          'Phase, group, timing, detection, controller, cabinet and power design.',
          'Communications, traffic-center, monitoring and fault-management architecture.',
          'Safety, testing, commissioning and before/after evaluation protocols.',
        ],
        sectors: ['Traffic authorities', 'Urban corridors', 'Terminals and access roads', 'Large developments and complexes'],
        criteria: [
          { title: 'Safety as a constraint', description: 'Pedestrian times, clearance intervals, conflicts and failure states are validated before optimizing capacity.' },
          { title: 'Representative data', description: 'Counts, queues and travel times should cover relevant periods and conditions rather than one isolated sample.' },
          { title: 'Explainable operations', description: 'The center needs to know which plan is active, why it changed and what to do when a sensor or link fails.' },
        ],
        faqs: [
          { question: 'Do adaptive and coordinated mean the same thing?', answer: 'No. Coordination aligns plans across intersections; adaptive systems adjust parameters using data. They may be combined based on the corridor and operating capability.' },
          { question: 'What happens if the central link fails?', answer: 'The controller should retain local plans and transition to defined states. Contingency behavior is included in design and testing.' },
          { question: 'When can results be evaluated?', answer: 'After detection, plans and travel behavior stabilize. Equivalent indicators are compared and external factors that may bias results are documented.' },
        ],
      },
    },
  },
  {
    slug: 'software-a-medida',
    unit: 'SIAC',
    index: '03.1',
    relatedSlugs: ['integracion-sistemas', 'analitica-datos-inteligencia-artificial'],
    content: {
      es: {
        eyebrow: 'Productos digitales · Ingeniería de software',
        title: 'Software a medida para reemplazar fricción operativa con procesos trazables',
        metaTitle: 'Desarrollo de software a medida en Colombia | Focus',
        metaDescription: 'Diseño y desarrollo de aplicaciones, portales y plataformas operativas con descubrimiento, UX, arquitectura, seguridad y soporte evolutivo.',
        summary: 'Construimos software cuando el proceso y la ventaja operativa justifican una solución propia. Antes de escribir código, reducimos incertidumbre sobre usuarios, reglas, datos e integraciones.',
        problem: 'Hojas de cálculo, correos y aplicaciones aisladas pueden sostener un proceso durante un tiempo, pero dificultan control de versiones, permisos, seguimiento y crecimiento. Digitalizar el mismo flujo sin rediseñarlo solo traslada la complejidad a otra pantalla.',
        scope: 'Facilitamos descubrimiento con usuarios y responsables, modelamos el proceso objetivo y priorizamos un producto mínimo útil. Diseñamos experiencia, arquitectura, datos, integraciones y seguridad; entregamos por incrementos con pruebas y demostraciones; y establecemos observabilidad, soporte, documentación y evolución.',
        deliverables: [
          'Mapa de proceso, usuarios, reglas, riesgos y backlog priorizado por valor.',
          'Prototipo validable, arquitectura, modelo de datos y contratos de integración.',
          'Aplicación probada con controles de acceso, trazabilidad y criterios de aceptación.',
          'Documentación, despliegue, observabilidad, soporte y hoja de ruta evolutiva.',
        ],
        sectors: ['Gobierno y servicios al ciudadano', 'Operaciones de campo', 'Industria y logística', 'Empresas de servicios e infraestructura'],
        criteria: [
          { title: 'Problema con responsable', description: 'El producto necesita un dueño que priorice decisiones y valide resultados con usuarios reales.' },
          { title: 'Integraciones conocidas', description: 'Sistemas, datos, restricciones y fuentes maestras deben mapearse antes de cerrar alcance y cronograma.' },
          { title: 'Costo de evolución', description: 'Calidad, seguridad, monitoreo y mantenibilidad forman parte del producto, no son actividades opcionales al final.' },
        ],
        faqs: [
          { question: '¿Cuánto tarda un desarrollo a medida?', answer: 'Depende del riesgo y alcance. Una fase corta de descubrimiento permite dividir entregas y estimar con más evidencia que una lista inicial de funciones.' },
          { question: '¿Quién conserva el código y la documentación?', answer: 'Se define contractualmente desde el inicio, junto con componentes de terceros, licencias, repositorios, ambientes y condiciones de transferencia.' },
          { question: '¿Puede conectarse con sistemas antiguos?', answer: 'Con frecuencia sí, mediante APIs, archivos controlados, conectores o capas de integración. Primero se prueban interfaces, calidad de datos y límites operativos.' },
        ],
      },
      en: {
        eyebrow: 'Digital products · Software engineering',
        title: 'Custom software that replaces operational friction with traceable workflows',
        metaTitle: 'Custom software development in Colombia | Focus',
        metaDescription: 'Design and development of applications, portals and operational platforms with discovery, UX, architecture, security and ongoing support.',
        summary: 'We build software when the process and operating advantage justify a tailored product. Before coding, we reduce uncertainty around users, rules, data and integrations.',
        problem: 'Spreadsheets, email and isolated applications may support a process for a while, but make version control, permissions, tracking and growth difficult. Digitizing the same workflow without redesigning it merely moves complexity to another screen.',
        scope: 'We facilitate discovery with users and owners, model the target process and prioritize a useful minimum product. We design experience, architecture, data, integrations and security; deliver in tested increments with demonstrations; and establish observability, support, documentation and evolution.',
        deliverables: [
          'Process, user, rule and risk map with a value-prioritized backlog.',
          'Testable prototype, architecture, data model and integration contracts.',
          'Tested application with access controls, traceability and acceptance criteria.',
          'Documentation, deployment, observability, support and product roadmap.',
        ],
        sectors: ['Government and citizen services', 'Field operations', 'Industry and logistics', 'Service and infrastructure companies'],
        criteria: [
          { title: 'Owned problem', description: 'The product needs an owner who can prioritize decisions and validate outcomes with real users.' },
          { title: 'Known integrations', description: 'Systems, data, constraints and sources of record should be mapped before scope and schedule are committed.' },
          { title: 'Cost of change', description: 'Quality, security, monitoring and maintainability are part of the product, not optional end-of-project tasks.' },
        ],
        faqs: [
          { question: 'How long does custom development take?', answer: 'It depends on scope and risk. A focused discovery phase supports incremental delivery and estimates based on more evidence than an initial feature list.' },
          { question: 'Who retains the code and documentation?', answer: 'This is defined contractually from the start, together with third-party components, licenses, repositories, environments and transfer conditions.' },
          { question: 'Can it connect to legacy systems?', answer: 'Often yes, through APIs, governed files, connectors or integration layers. Interfaces, data quality and operating limits are tested first.' },
        ],
      },
    },
  },
  {
    slug: 'integracion-sistemas',
    unit: 'SIAC',
    index: '03.2',
    relatedSlugs: ['software-a-medida', 'centros-comando-control'],
    content: {
      es: {
        eyebrow: 'Arquitectura empresarial · Integración',
        title: 'Integración de sistemas con contratos claros, datos gobernados y fallas observables',
        metaTitle: 'Integración de sistemas, APIs y datos | Focus Ingeniería',
        metaDescription: 'Integramos plataformas mediante APIs, eventos y flujos de datos con seguridad, observabilidad, migración controlada y gobierno técnico.',
        summary: 'Conectamos sistemas sin ocultar sus responsabilidades. Definimos quién origina cada dato, cómo viaja, qué ocurre al fallar y cómo se audita una transacción.',
        problem: 'Copias manuales, bases duplicadas e integraciones punto a punto crean diferencias de información y dependencias frágiles. Una falla puede quedar silenciosa hasta que un usuario descubre que el proceso no terminó.',
        scope: 'Inventariamos aplicaciones, interfaces, datos y responsables; definimos fuentes maestras y contratos; seleccionamos APIs, eventos, colas o intercambio por lotes según el caso; diseñamos identidad, cifrado y trazabilidad; y ejecutamos migración, pruebas de resiliencia, monitoreo y transición operativa.',
        deliverables: [
          'Mapa de sistemas, datos, responsables, dependencias y criticidad.',
          'Arquitectura objetivo y contratos de API, evento, archivo o mensajería.',
          'Controles de identidad, cifrado, auditoría, reintentos y manejo de errores.',
          'Plan de migración, pruebas, observabilidad, reversa y soporte operativo.',
        ],
        sectors: ['Gobierno digital', 'Seguridad y centros de operación', 'Industria y cadena de suministro', 'Utilities y servicios masivos'],
        criteria: [
          { title: 'Fuente maestra', description: 'Cada entidad crítica debe tener un sistema responsable y reglas explícitas para sincronización y corrección.' },
          { title: 'Contrato antes que conector', description: 'Formato, semántica, versión, límites y errores deben acordarse para evitar acoplamiento oculto.' },
          { title: 'Idempotencia y trazabilidad', description: 'Reintentar no debe duplicar operaciones, y cada transacción debe poder seguirse de extremo a extremo.' },
        ],
        faqs: [
          { question: '¿Qué pasa si un sistema no tiene API?', answer: 'Se evalúan conectores soportados, exportaciones controladas, acceso a datos autorizado o automatización como último recurso. Cada alternativa se valora por riesgo y mantenibilidad.' },
          { question: '¿La integración exige una parada?', answer: 'No siempre. Se pueden usar sincronización paralela, liberación gradual y ventanas controladas; el plan depende de consistencia, volumen y reversibilidad.' },
          { question: '¿Cómo se evita depender de una sola plataforma?', answer: 'Con estándares razonables, contratos documentados, propiedad clara de datos, pruebas automatizadas y una estrategia de salida para componentes críticos.' },
        ],
      },
      en: {
        eyebrow: 'Enterprise architecture · Integration',
        title: 'Systems integration with clear contracts, governed data and observable failure',
        metaTitle: 'Systems, API and data integration | Focus Ingeniería',
        metaDescription: 'We integrate platforms through APIs, events and data flows with security, observability, controlled migration and technical governance.',
        summary: 'We connect systems without hiding their responsibilities. We define where each record originates, how it moves, what happens on failure and how a transaction is audited.',
        problem: 'Manual re-entry, duplicate databases and point-to-point integrations create inconsistent information and fragile dependencies. A failure may remain silent until a user notices that a process never completed.',
        scope: 'We inventory applications, interfaces, data and owners; define sources of record and contracts; select APIs, events, queues or batch exchange for each case; design identity, encryption and traceability; and execute migration, resilience testing, monitoring and operational transition.',
        deliverables: [
          'System, data, ownership, dependency and criticality map.',
          'Target architecture and API, event, file or messaging contracts.',
          'Identity, encryption, audit, retry and error-handling controls.',
          'Migration, testing, observability, rollback and operations-support plan.',
        ],
        sectors: ['Digital government', 'Security and operations centers', 'Industry and supply chain', 'Utilities and large-scale services'],
        criteria: [
          { title: 'Source of record', description: 'Every critical entity needs an owning system and explicit synchronization and correction rules.' },
          { title: 'Contract before connector', description: 'Format, meaning, version, limits and errors should be agreed to avoid hidden coupling.' },
          { title: 'Idempotency and traceability', description: 'Retries must not duplicate operations, and each transaction should be traceable end to end.' },
        ],
        faqs: [
          { question: 'What if a system has no API?', answer: 'We assess supported connectors, governed exports, authorized data access or automation as a last resort. Each option is evaluated for risk and maintainability.' },
          { question: 'Does integration require downtime?', answer: 'Not always. Parallel synchronization, gradual release and controlled windows may be used; the plan depends on consistency, volume and reversibility.' },
          { question: 'How can dependency on one platform be reduced?', answer: 'Through reasonable standards, documented contracts, clear data ownership, automated tests and an exit strategy for critical components.' },
        ],
      },
    },
  },
  {
    slug: 'soc-ciberseguridad',
    unit: 'SIAC',
    index: '03.3',
    relatedSlugs: ['integracion-sistemas', 'control-acceso-biometrico'],
    content: {
      es: {
        eyebrow: 'Defensa digital · Operación de seguridad',
        title: 'SOC y ciberseguridad orientados a detectar, decidir y contener con contexto',
        metaTitle: 'SOC, monitoreo y ciberseguridad gestionada | Focus',
        metaDescription: 'Diseño y operación de monitoreo de seguridad, SIEM, EDR, casos de detección y respuesta a incidentes para entornos empresariales y críticos.',
        summary: 'Un SOC no es una colección de alertas. Es una capacidad con activos conocidos, telemetría útil, reglas priorizadas, responsables y procedimientos probados.',
        problem: 'Las organizaciones pueden invertir en herramientas y seguir sin visibilidad sobre activos críticos o rutas de ataque. Alertas sin contexto, cobertura desconocida y responsabilidades ambiguas retrasan la investigación y elevan fatiga.',
        scope: 'Partimos de riesgos, activos y obligaciones; priorizamos fuentes de telemetría y casos de detección; integramos SIEM, EDR u otras plataformas según el entorno; definimos clasificación, escalamiento y respuesta; y establecemos métricas, ejercicios, afinación y mejora continua.',
        deliverables: [
          'Mapa de activos, riesgos, cobertura de telemetría y brechas priorizadas.',
          'Catálogo de casos de detección con datos, lógica, severidad y respuesta esperada.',
          'Procedimientos de triage, escalamiento, comunicación, contención y evidencia.',
          'Tablero de cobertura y desempeño, ejercicios y plan de mejora continua.',
        ],
        sectors: ['Infraestructura crítica', 'Gobierno y servicios públicos', 'Industria y operaciones OT', 'Empresas con servicios digitales'],
        criteria: [
          { title: 'Cobertura sobre volumen', description: 'Más registros no significan más detección. Cada fuente debe responder a riesgos y casos concretos.' },
          { title: 'Responsabilidad compartida', description: 'Cliente, SOC, TI, proveedores y dirección necesitan límites y rutas de decisión explícitas.' },
          { title: 'Mejora demostrable', description: 'Reglas, playbooks y tiempos deben revisarse con incidentes, simulaciones y cambios del entorno.' },
        ],
        faqs: [
          { question: '¿Un SOC reemplaza al equipo de TI?', answer: 'No. El SOC detecta y coordina respuesta; TI, propietarios de sistemas y dirección conservan responsabilidades de operación, corrección y riesgo.' },
          { question: '¿Es obligatorio monitorear 24/7?', answer: 'Depende de criticidad, exposición y tiempos de respuesta requeridos. El modelo puede combinar cobertura continua, guardias y escalamiento según el riesgo.' },
          { question: '¿Qué se necesita antes de conectar un SIEM?', answer: 'Inventario razonable, fuentes prioritarias, sincronización horaria, propietarios, retención y casos de uso. Ingerir todo primero suele aumentar costo y ruido.' },
        ],
      },
      en: {
        eyebrow: 'Digital defense · Security operations',
        title: 'SOC and cybersecurity built to detect, decide and contain with context',
        metaTitle: 'SOC, monitoring and managed cybersecurity | Focus',
        metaDescription: 'Design and operation of security monitoring, SIEM, EDR, detection use cases and incident response for enterprise and critical environments.',
        summary: 'A SOC is not a collection of alerts. It is a capability with known assets, useful telemetry, prioritized rules, clear owners and tested procedures.',
        problem: 'Organizations may invest in tools yet still lack visibility into critical assets or attack paths. Context-free alerts, unknown coverage and ambiguous ownership delay investigations and increase fatigue.',
        scope: 'We start with risks, assets and obligations; prioritize telemetry and detection use cases; integrate SIEM, EDR or other platforms for the environment; define classification, escalation and response; and establish metrics, exercises, tuning and continuous improvement.',
        deliverables: [
          'Asset, risk, telemetry-coverage and prioritized-gap map.',
          'Detection catalog with data, logic, severity and expected response.',
          'Triage, escalation, communication, containment and evidence procedures.',
          'Coverage and performance dashboard, exercises and improvement plan.',
        ],
        sectors: ['Critical infrastructure', 'Government and public services', 'Industry and OT operations', 'Organizations delivering digital services'],
        criteria: [
          { title: 'Coverage over volume', description: 'More logs do not equal better detection. Every source should support specific risks and use cases.' },
          { title: 'Shared responsibility', description: 'The client, SOC, IT, vendors and leadership need explicit boundaries and decision paths.' },
          { title: 'Demonstrable improvement', description: 'Rules, playbooks and timings should evolve through incidents, exercises and environmental change.' },
        ],
        faqs: [
          { question: 'Does a SOC replace the IT team?', answer: 'No. The SOC detects and coordinates response; IT, system owners and leadership retain operational, remediation and risk responsibilities.' },
          { question: 'Is 24/7 monitoring mandatory?', answer: 'It depends on criticality, exposure and required response time. Coverage may combine continuous monitoring, on-call support and risk-based escalation.' },
          { question: 'What is needed before connecting a SIEM?', answer: 'A reasonable inventory, prioritized sources, time synchronization, owners, retention and use cases. Ingesting everything first often increases cost and noise.' },
        ],
      },
    },
  },
  {
    slug: 'analitica-datos-inteligencia-artificial',
    unit: 'SIAC',
    index: '03.4',
    relatedSlugs: ['software-a-medida', 'videoanalitica-inteligencia-artificial'],
    content: {
      es: {
        eyebrow: 'Datos · Analítica e IA',
        title: 'Analítica e inteligencia artificial conectadas con una decisión de negocio',
        metaTitle: 'Analítica de datos e inteligencia artificial | Focus',
        metaDescription: 'Diseñamos plataformas de datos, tableros, modelos predictivos e IA con calidad, gobierno, validación y despliegue operativo.',
        summary: 'Partimos de una pregunta que merece una decisión. Luego evaluamos si datos, reglas, analítica descriptiva o aprendizaje automático ofrecen la respuesta más sostenible.',
        problem: 'Tableros con definiciones distintas y modelos sin adopción generan actividad sin impacto. Cuando no existe una línea base o la calidad de datos se desconoce, un resultado preciso en laboratorio puede fallar al llegar a la operación.',
        scope: 'Definimos decisión, usuario e indicador; perfilamos fuentes y calidad; construimos modelo semántico, canalizaciones y controles; desarrollamos tableros o modelos con validación adecuada; e implementamos acceso, explicabilidad, monitoreo, revisión humana y gestión del cambio.',
        deliverables: [
          'Caso de uso con decisión, línea base, indicador, usuario y criterio de éxito.',
          'Perfil de datos, reglas de calidad, linaje y modelo semántico gobernado.',
          'Tablero, modelo o servicio analítico validado frente a una alternativa base.',
          'Despliegue con accesos, monitoreo, explicación, revisión y plan de actualización.',
        ],
        sectors: ['Operaciones e infraestructura', 'Movilidad y ciudades', 'Industria y mantenimiento', 'Servicios y atención al ciudadano'],
        criteria: [
          { title: 'Línea base', description: 'Un modelo debe compararse con la forma actual de decidir, no solo con una métrica interna.' },
          { title: 'Calidad útil', description: 'Completitud, oportunidad y consistencia se evalúan respecto a la decisión, no como un objetivo abstracto.' },
          { title: 'Control humano', description: 'Impacto, explicación y reversibilidad determinan dónde una persona debe aprobar, revisar o corregir.' },
        ],
        faqs: [
          { question: '¿Todos los problemas necesitan inteligencia artificial?', answer: 'No. Una regla, mejor captura de datos o analítica descriptiva puede ser más clara, económica y mantenible. La técnica se elige después de definir la decisión.' },
          { question: '¿Cuánto dato se necesita?', answer: 'Depende de variabilidad, calidad, frecuencia y objetivo. Se realiza un perfil y una prueba de viabilidad antes de comprometer una arquitectura o modelo.' },
          { question: '¿Cómo se explica una predicción?', answer: 'Se seleccionan modelos, variables y visualizaciones acordes al nivel de riesgo, y se documentan límites, supuestos y casos en los que no debe usarse.' },
        ],
      },
      en: {
        eyebrow: 'Data · Analytics and AI',
        title: 'Analytics and artificial intelligence connected to a business decision',
        metaTitle: 'Data analytics and artificial intelligence | Focus',
        metaDescription: 'We design data platforms, dashboards, predictive models and AI with quality, governance, validation and operational deployment.',
        summary: 'We start with a question that merits a decision. Then we assess whether data, rules, descriptive analytics or machine learning provide the most sustainable answer.',
        problem: 'Dashboards with conflicting definitions and models without adoption generate activity without impact. Without a baseline or known data quality, a result that performs in a lab may fail in operations.',
        scope: 'We define the decision, user and indicator; profile sources and quality; build semantic models, pipelines and controls; develop dashboards or models with suitable validation; and implement access, explainability, monitoring, human review and change management.',
        deliverables: [
          'Use case with decision, baseline, indicator, user and success criterion.',
          'Data profile, quality rules, lineage and governed semantic model.',
          'Dashboard, model or analytical service validated against a baseline alternative.',
          'Deployment with access, monitoring, explanation, review and update plan.',
        ],
        sectors: ['Operations and infrastructure', 'Mobility and cities', 'Industry and maintenance', 'Services and citizen experience'],
        criteria: [
          { title: 'Baseline', description: 'A model should be compared with the current way of deciding, not only an internal metric.' },
          { title: 'Useful quality', description: 'Completeness, timeliness and consistency are assessed against the decision rather than as abstract goals.' },
          { title: 'Human control', description: 'Impact, explanation and reversibility determine where a person should approve, review or correct.' },
        ],
        faqs: [
          { question: 'Does every problem need artificial intelligence?', answer: 'No. A rule, better data capture or descriptive analytics may be clearer, less expensive and easier to maintain. The technique follows the decision.' },
          { question: 'How much data is needed?', answer: 'It depends on variability, quality, frequency and objective. A profile and feasibility test come before committing to an architecture or model.' },
          { question: 'How can a prediction be explained?', answer: 'Models, variables and visualizations are selected for the risk level, while limitations, assumptions and cases where the result should not be used are documented.' },
        ],
      },
    },
  },
  {
    slug: 'inspeccion-infraestructura-drones',
    unit: 'UAS',
    index: '04.1',
    relatedSlugs: ['termografia-aerea', 'fotogrametria-lidar'],
    content: {
      es: {
        eyebrow: 'Operaciones UAS · Inspección técnica',
        title: 'Inspección de infraestructura con drones y evidencia trazable por activo',
        metaTitle: 'Inspección de infraestructura con drones | Focus',
        metaDescription: 'Inspección visual con drones para líneas, torres, cubiertas y activos de difícil acceso con planificación, evidencia y reporte técnico.',
        summary: 'Diseñamos la misión desde la decisión de mantenimiento. Cada imagen queda vinculada a un activo, ubicación y hallazgo para facilitar priorización y comparación.',
        problem: 'Inspecciones desde tierra pueden dejar ángulos sin observar y exponer personal a altura o acceso complejo. Volar sin un plan de captura también produce grandes volúmenes de imágenes difíciles de ubicar, comparar o convertir en órdenes de trabajo.',
        scope: 'Definimos activos, defectos objetivo, nivel de detalle y formato de reporte; revisamos entorno, permisos, riesgos y ventanas operativas; seleccionamos aeronave y sensor; ejecutamos captura sistemática; clasificamos evidencia con revisión especializada; y entregamos hallazgos georreferenciados y recomendaciones de seguimiento.',
        deliverables: [
          'Plan de inspección con activos, defectos objetivo, rutas, riesgos y criterios de captura.',
          'Registro de misión, ubicación, fecha, condiciones y trazabilidad de archivos.',
          'Evidencia visual organizada por activo y hallazgo con nivel de prioridad acordado.',
          'Informe técnico, inventario de observaciones y base para reinspección comparativa.',
        ],
        sectors: ['Energía y líneas de transmisión', 'Telecomunicaciones y torres', 'Puentes, cubiertas y estructuras', 'Industria, minería y grandes instalaciones'],
        criteria: [
          { title: 'Decisión antes que imagen', description: 'El defecto buscado y la acción posterior determinan distancia, ángulo, resolución y frecuencia de captura.' },
          { title: 'Trazabilidad', description: 'Evidencia sin activo, ubicación, fecha y condición de captura pierde valor para mantenimiento y auditoría.' },
          { title: 'Operación segura y autorizada', description: 'Espacio aéreo, personas, obstáculos, clima y coordinación del sitio condicionan la misión.' },
        ],
        faqs: [
          { question: '¿Es necesario detener el activo?', answer: 'Depende del activo, sensor, distancias de seguridad y procedimiento del propietario. La coordinación operativa se define durante la planeación.' },
          { question: '¿La inspección con drones reemplaza toda inspección física?', answer: 'No siempre. Puede priorizar y reducir exposición, pero algunos hallazgos requieren medición de contacto, ensayo especializado o intervención presencial.' },
          { question: '¿Qué permisos se requieren?', answer: 'Varían según ubicación, aeronave, operación y espacio aéreo. La viabilidad regulatoria y los permisos aplicables se revisan antes de programar la misión.' },
        ],
      },
      en: {
        eyebrow: 'UAS operations · Technical inspection',
        title: 'Drone infrastructure inspection with asset-level traceable evidence',
        metaTitle: 'Drone infrastructure inspection in Colombia | Focus',
        metaDescription: 'Drone visual inspection for lines, towers, roofs and hard-to-access assets with mission planning, traceable evidence and technical reporting.',
        summary: 'We design the mission around the maintenance decision. Each image is tied to an asset, location and finding to support prioritization and comparison.',
        problem: 'Ground inspections may leave angles unseen and expose personnel to height or difficult access. Flying without a capture plan also creates large image sets that are hard to locate, compare or turn into work orders.',
        scope: 'We define assets, target defects, detail level and reporting format; review environment, permits, risks and operating windows; select aircraft and sensor; execute systematic capture; classify evidence with specialist review; and deliver georeferenced findings and follow-up recommendations.',
        deliverables: [
          'Inspection plan with assets, target defects, routes, risks and capture criteria.',
          'Mission record with location, date, conditions and file traceability.',
          'Visual evidence organized by asset and finding with an agreed priority level.',
          'Technical report, observation inventory and basis for comparative reinspection.',
        ],
        sectors: ['Energy and transmission lines', 'Telecommunications and towers', 'Bridges, roofs and structures', 'Industry, mining and large facilities'],
        criteria: [
          { title: 'Decision before imagery', description: 'The target defect and follow-up action determine distance, angle, resolution and capture frequency.' },
          { title: 'Traceability', description: 'Evidence without asset, location, date and capture conditions loses value for maintenance and audit.' },
          { title: 'Safe, authorized operation', description: 'Airspace, people, obstacles, weather and site coordination condition the mission.' },
        ],
        faqs: [
          { question: 'Must the asset be shut down?', answer: 'It depends on the asset, sensor, safety distances and owner procedure. Operational coordination is established during planning.' },
          { question: 'Does drone inspection replace every physical inspection?', answer: 'Not always. It may prioritize work and reduce exposure, while some findings still require contact measurement, specialist testing or hands-on intervention.' },
          { question: 'Which permits are required?', answer: 'Requirements vary with location, aircraft, operation and airspace. Regulatory feasibility and applicable permissions are reviewed before scheduling the mission.' },
        ],
      },
    },
  },
  {
    slug: 'termografia-aerea',
    unit: 'UAS',
    index: '04.2',
    relatedSlugs: ['inspeccion-infraestructura-drones', 'analitica-datos-inteligencia-artificial'],
    content: {
      es: {
        eyebrow: 'Diagnóstico remoto · Termografía',
        title: 'Termografía aérea con condiciones de captura controladas e interpretación técnica',
        metaTitle: 'Termografía aérea con drones | Focus Ingeniería',
        metaDescription: 'Inspección termográfica con drones para activos eléctricos, cubiertas y procesos con captura radiométrica, contexto visual y análisis técnico.',
        summary: 'Una imagen térmica solo es útil cuando se conocen carga, emisividad, clima, distancia y contexto. Diseñamos la captura para comparar anomalías y orientar una verificación segura.',
        problem: 'Paletas llamativas pueden sugerir diferencias que provienen de reflejos, materiales o condiciones ambientales. Sin registro radiométrico, imagen visible y parámetros de captura, es difícil distinguir una anomalía real de un artefacto.',
        scope: 'Definimos activos, condición operativa y umbrales de interés; seleccionamos ventana climática, geometría y sensor calibrado; capturamos termografía radiométrica junto con evidencia visible; ajustamos parámetros documentados; clasificamos anomalías por patrón y contexto; y recomendamos confirmación o seguimiento.',
        deliverables: [
          'Plan térmico con activos, carga esperada, ventana, riesgos y parámetros de captura.',
          'Imágenes radiométricas y visibles emparejadas, organizadas y trazables.',
          'Análisis de patrones, diferencias térmicas, supuestos y nivel de atención.',
          'Informe con ubicación, evidencia, limitaciones y recomendación de verificación.',
        ],
        sectors: ['Subestaciones y redes eléctricas', 'Plantas solares', 'Cubiertas y envolventes', 'Procesos e instalaciones industriales'],
        criteria: [
          { title: 'Condición operativa', description: 'La carga y el estado del activo deben ser representativos para que una comparación térmica tenga sentido.' },
          { title: 'Entorno y material', description: 'Emisividad, reflejos, viento, humedad y radiación solar pueden alterar la lectura y deben registrarse.' },
          { title: 'Interpretación competente', description: 'Temperatura aparente no equivale por sí sola a una falla; el patrón se analiza con contexto del activo.' },
        ],
        faqs: [
          { question: '¿Cuál es el mejor momento para una inspección térmica?', answer: 'Depende del activo. Se busca una carga y condición estables, contraste suficiente y menor interferencia de sol, lluvia, viento o reflejos.' },
          { question: '¿La termografía indica la causa exacta de una falla?', answer: 'Identifica patrones y anomalías para priorizar diagnóstico. La causa puede requerir mediciones eléctricas, inspección física u otra prueba especializada.' },
          { question: '¿Qué diferencia hay frente a una cámara térmica manual?', answer: 'El dron aporta acceso y perspectiva en activos extensos o elevados; la inspección manual puede ofrecer proximidad y control en puntos accesibles. Pueden complementarse.' },
        ],
      },
      en: {
        eyebrow: 'Remote diagnostics · Thermography',
        title: 'Aerial thermography with controlled capture conditions and technical interpretation',
        metaTitle: 'Drone aerial thermography in Colombia | Focus',
        metaDescription: 'Drone thermographic inspection for electrical assets, roofs and processes with radiometric capture, visual context and technical analysis.',
        summary: 'A thermal image is useful only when load, emissivity, weather, distance and context are known. We design capture to compare anomalies and guide safe verification.',
        problem: 'Color palettes may suggest differences caused by reflections, materials or environmental conditions. Without radiometric records, visible imagery and capture parameters, a real anomaly is difficult to separate from an artifact.',
        scope: 'We define assets, operating condition and thresholds of interest; select weather window, geometry and calibrated sensor; capture radiometric thermal and visible evidence; adjust documented parameters; classify anomalies by pattern and context; and recommend confirmation or follow-up.',
        deliverables: [
          'Thermal plan with assets, expected load, window, risks and capture parameters.',
          'Paired, organized and traceable radiometric and visible images.',
          'Pattern, temperature-difference, assumption and attention-level analysis.',
          'Report with location, evidence, limitations and verification recommendation.',
        ],
        sectors: ['Substations and electrical networks', 'Solar plants', 'Roofs and building envelopes', 'Industrial processes and facilities'],
        criteria: [
          { title: 'Operating condition', description: 'Asset load and state should be representative for a meaningful thermal comparison.' },
          { title: 'Environment and material', description: 'Emissivity, reflections, wind, humidity and solar radiation can alter readings and should be recorded.' },
          { title: 'Competent interpretation', description: 'Apparent temperature alone does not prove a failure; patterns are interpreted in asset context.' },
        ],
        faqs: [
          { question: 'When is the best time for thermal inspection?', answer: 'It depends on the asset. The goal is stable, representative load, enough contrast and limited interference from sun, rain, wind or reflections.' },
          { question: 'Does thermography identify the exact failure cause?', answer: 'It identifies patterns and anomalies for diagnostic prioritization. Root cause may require electrical measurement, physical inspection or another specialist test.' },
          { question: 'How does it differ from a handheld thermal camera?', answer: 'A drone adds access and perspective for extensive or elevated assets; handheld inspection offers proximity and control at accessible points. They may complement each other.' },
        ],
      },
    },
  },
  {
    slug: 'fotogrametria-lidar',
    unit: 'UAS',
    index: '04.3',
    relatedSlugs: ['inspeccion-infraestructura-drones', 'redes-fibra-optica'],
    content: {
      es: {
        eyebrow: 'Captura geoespacial · Fotogrametría y LiDAR',
        title: 'Levantamientos con drones definidos por precisión, superficie y producto final',
        metaTitle: 'Fotogrametría y LiDAR con drones | Focus Ingeniería',
        metaDescription: 'Levantamientos aéreos con fotogrametría o LiDAR, control, procesamiento y QA para ortomosaicos, modelos, nubes de puntos y cartografía.',
        summary: 'Elegimos sensor y método después de definir precisión, cobertura, vegetación, sistema de coordenadas y uso del producto. La resolución visual no sustituye control geométrico.',
        problem: 'Un vuelo puede producir un modelo atractivo pero inadecuado para medición si faltan control, solapes, calibración o criterios de precisión. También se desperdicia presupuesto al usar LiDAR donde fotogrametría es suficiente, o viceversa.',
        scope: 'Acordamos producto, escala y tolerancias; planificamos control y verificación; seleccionamos cámara o LiDAR según superficie y vegetación; diseñamos vuelo y solapes; procesamos con sistema de referencia definido; depuramos, clasificamos y verificamos; y entregamos archivos y memoria de calidad compatibles con el flujo del cliente.',
        deliverables: [
          'Plan de levantamiento con cobertura, precisión objetivo, control y sistema de referencia.',
          'Registro de vuelo, calibración, puntos de control y puntos independientes de chequeo.',
          'Ortomosaico, nube de puntos, modelo de superficie o terreno según alcance.',
          'Informe de precisión, metadatos, formatos, limitaciones y criterios de uso.',
        ],
        sectors: ['Diseño y construcción', 'Corredores e infraestructura', 'Minería y canteras', 'Ambiente, catastro e inventarios'],
        criteria: [
          { title: 'Precisión antes que sensor', description: 'La tolerancia del uso final define altura, control, densidad y validación; no se deduce solo de la ficha del equipo.' },
          { title: 'Superficie y vegetación', description: 'Textura, sombras, agua y cobertura vegetal influyen en la elección entre fotogrametría, LiDAR o una combinación.' },
          { title: 'Producto interoperable', description: 'Coordenadas, unidades, clasificación, densidad y formato deben ajustarse al software y decisión del usuario.' },
        ],
        faqs: [
          { question: '¿Cuándo conviene LiDAR en lugar de fotogrametría?', answer: 'LiDAR suele aportar valor con vegetación, baja textura o necesidad de retornos y geometría directa. Fotogrametría puede ser muy eficiente en superficies visibles con buena textura.' },
          { question: '¿Qué precisión puede alcanzarse?', answer: 'Depende de altura, sensor, control, geometría, procesamiento y ambiente. Se acuerda un objetivo y se reporta precisión con puntos independientes.' },
          { question: '¿Pueden entregarse archivos para CAD, GIS o BIM?', answer: 'Sí. Sistema de coordenadas, estructura, densidad y formatos se definen antes de capturar para evitar conversiones que degraden el producto.' },
        ],
      },
      en: {
        eyebrow: 'Geospatial capture · Photogrammetry and LiDAR',
        title: 'Drone surveys defined by accuracy, surface and final deliverable',
        metaTitle: 'Drone photogrammetry and LiDAR surveys | Focus',
        metaDescription: 'Aerial photogrammetry or LiDAR surveys with control, processing and QA for orthomosaics, models, point clouds and mapping.',
        summary: 'We choose sensor and method after defining accuracy, coverage, vegetation, coordinate system and product use. Visual resolution does not replace geometric control.',
        problem: 'A flight may produce an attractive model that is unsuitable for measurement when control, overlap, calibration or accuracy criteria are missing. Budget is also wasted when LiDAR is used where photogrammetry is sufficient, or the reverse.',
        scope: 'We agree on product, scale and tolerances; plan control and verification; select camera or LiDAR for surface and vegetation; design flight and overlap; process in the defined reference system; clean, classify and verify data; and deliver files and quality records compatible with the client workflow.',
        deliverables: [
          'Survey plan with coverage, target accuracy, control and reference system.',
          'Flight, calibration, control-point and independent-check-point record.',
          'Orthomosaic, point cloud, surface or terrain model according to scope.',
          'Accuracy report, metadata, formats, limitations and use criteria.',
        ],
        sectors: ['Design and construction', 'Corridors and infrastructure', 'Mining and quarries', 'Environment, cadastre and inventories'],
        criteria: [
          { title: 'Accuracy before sensor', description: 'End-use tolerance defines altitude, control, density and validation; it cannot be inferred from the equipment specification alone.' },
          { title: 'Surface and vegetation', description: 'Texture, shadows, water and vegetation influence the choice of photogrammetry, LiDAR or a combination.' },
          { title: 'Interoperable product', description: 'Coordinates, units, classification, density and format should fit the user software and decision.' },
        ],
        faqs: [
          { question: 'When is LiDAR preferable to photogrammetry?', answer: 'LiDAR often adds value with vegetation, low texture or a need for returns and direct geometry. Photogrammetry may be highly efficient on visible, well-textured surfaces.' },
          { question: 'What accuracy can be achieved?', answer: 'It depends on altitude, sensor, control, geometry, processing and environment. A target is agreed and achieved accuracy is reported using independent checkpoints.' },
          { question: 'Can files be delivered for CAD, GIS or BIM?', answer: 'Yes. Coordinate system, structure, density and formats are defined before capture to avoid conversions that degrade the product.' },
        ],
      },
    },
  },
  {
    slug: 'deteccion-sistemas-antidrones',
    unit: 'UAS',
    index: '04.4',
    relatedSlugs: ['centros-comando-control', 'soc-ciberseguridad'],
    content: {
      es: {
        eyebrow: 'Protección del espacio aéreo · Counter-UAS',
        title: 'Detección antidrones por capas, integrada a un protocolo de respuesta autorizado',
        metaTitle: 'Detección y sistemas antidrones en Colombia | Focus',
        metaDescription: 'Evaluación e integración de detección RF, radar y sensores electroópticos para riesgos UAS, con fusión de alertas y respuesta autorizada.',
        summary: 'Diseñamos capacidad de detección desde amenaza, entorno y autoridad de respuesta. Ningún sensor cubre todos los drones y condiciones, por eso se evalúan capas complementarias.',
        problem: 'Una alerta aislada no indica necesariamente intención, ubicación precisa o acción permitida. Entornos con ruido RF, obstáculos, aves o tráfico legítimo pueden aumentar falsas alarmas, mientras algunos drones no emiten señales detectables por un único método.',
        scope: 'Caracterizamos activos, escenarios y rutas probables; estudiamos geometría, espectro y restricciones; evaluamos RF, radar, acústica y electroóptica según el caso; diseñamos fusión, clasificación, comando y registro; integramos alertas con seguridad física; y construimos procedimientos y ejercicios dentro del marco legal aplicable.',
        deliverables: [
          'Evaluación de amenaza, activos, escenarios, cobertura requerida y restricciones.',
          'Diseño por capas de sensores, comunicaciones, fusión, visualización y evidencia.',
          'Matriz de clasificación, responsables, escalamiento y acciones autorizadas.',
          'Pruebas con escenarios controlados, registro de desempeño y plan de mejora.',
        ],
        sectors: ['Aeropuertos y aviación', 'Energía e infraestructura crítica', 'Centros penitenciarios y gobierno', 'Eventos e instalaciones de alta seguridad'],
        criteria: [
          { title: 'Autoridad y legalidad', description: 'Detectar, identificar y mitigar son capacidades distintas. Cualquier acción activa depende de competencia, autorización y regulación aplicable.' },
          { title: 'Cobertura por capas', description: 'RF, radar y electroóptica tienen fortalezas y límites; la combinación se diseña según amenaza y entorno.' },
          { title: 'Falsas alarmas medibles', description: 'Las pruebas deben incluir tráfico legítimo y condiciones representativas, con reglas claras para confirmar un evento.' },
        ],
        faqs: [
          { question: '¿Un sistema puede detectar cualquier dron?', answer: 'No existe cobertura absoluta. El desempeño depende de firma, control, tamaño, trayectoria, entorno y sensores. Se documentan supuestos y límites.' },
          { question: '¿Detectar significa que se puede neutralizar?', answer: 'No. La mitigación puede estar restringida y corresponde a autoridades o actores habilitados. El diseño separa detección, evaluación y acciones autorizadas.' },
          { question: '¿Puede integrarse al centro de seguridad existente?', answer: 'Sí, cuando las interfaces y el flujo operativo lo permiten. Se define qué alerta mostrar, cómo verificarla, quién decide y cómo conservar evidencia.' },
        ],
      },
      en: {
        eyebrow: 'Airspace protection · Counter-UAS',
        title: 'Layered counter-drone detection tied to an authorized response protocol',
        metaTitle: 'Counter-drone detection systems in Colombia | Focus',
        metaDescription: 'Assessment and integration of RF, radar and electro-optical detection for UAS risk, with alert fusion and authorized response workflows.',
        summary: 'We design detection capability around the threat, environment and response authority. No sensor covers every drone and condition, so complementary layers are assessed.',
        problem: 'One alert does not necessarily reveal intent, precise location or a permitted action. RF noise, obstacles, birds and legitimate traffic may increase false alarms, while some drones do not emit signals visible to one detection method.',
        scope: 'We characterize assets, scenarios and likely approaches; study geometry, spectrum and constraints; assess RF, radar, acoustic and electro-optical methods; design fusion, classification, command and records; integrate alerts with physical security; and build procedures and exercises within the applicable legal framework.',
        deliverables: [
          'Threat, asset, scenario, required-coverage and constraint assessment.',
          'Layered sensor, communications, fusion, visualization and evidence design.',
          'Classification, ownership, escalation and authorized-action matrix.',
          'Controlled scenario tests, performance record and improvement plan.',
        ],
        sectors: ['Airports and aviation', 'Energy and critical infrastructure', 'Corrections and government', 'Events and high-security facilities'],
        criteria: [
          { title: 'Authority and legality', description: 'Detection, identification and mitigation are separate capabilities. Active measures depend on legal authority and applicable regulation.' },
          { title: 'Layered coverage', description: 'RF, radar and electro-optical methods have different strengths and limits; their combination follows threat and environment.' },
          { title: 'Measured false alarms', description: 'Tests should include legitimate traffic and representative conditions, with clear rules for confirming an event.' },
        ],
        faqs: [
          { question: 'Can one system detect every drone?', answer: 'No system provides absolute coverage. Performance depends on signature, control method, size, path, environment and sensors. Assumptions and limits are documented.' },
          { question: 'Does detection mean a drone can be neutralized?', answer: 'No. Mitigation may be restricted to authorized authorities or operators. The design separates detection, assessment and legally permitted actions.' },
          { question: 'Can it integrate with an existing security center?', answer: 'Yes, when interfaces and workflows permit. We define which alert appears, how it is verified, who decides and how evidence is retained.' },
        ],
      },
    },
  },
];

const solutionsBySlug = new Map(seoSolutions.map((solution) => [solution.slug, solution]));

export const solutionSlugs = seoSolutions.map((solution) => solution.slug);

export function getSolutionBySlug(slug?: string) {
  return slug ? solutionsBySlug.get(slug) : undefined;
}

export function getSolutionsByUnit(unit: SolutionUnit) {
  return seoSolutions.filter((solution) => solution.unit === unit);
}

export function getSolutionSeoEntry(slug: string, locale: Locale): SolutionSeoEntry | undefined {
  const solution = getSolutionBySlug(slug);
  if (!solution) return undefined;

  const content = solution.content[locale];
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    section: `${solution.unit} · ${content.eyebrow}`,
    pathname: `/soluciones/${solution.slug}`,
  };
}
