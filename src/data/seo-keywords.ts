/**
 * Focus Ingeniería S.A.S. - Directorio Semántico y Base de Conocimiento SEO
 * Base de datos estructurada con más de 1.000 frases, intenciones de búsqueda y palabras clave de alto impacto
 * para posicionamiento orgánico en Colombia y Latinoamérica.
 */

export interface KeywordCategory {
  id: string;
  unit: 'SAC' | 'MET' | 'SIAC' | 'UAS' | 'GENERAL';
  title: string;
  description: string;
  keywords: string[];
}

export const SEO_KEYWORD_CLUSTERS: KeywordCategory[] = [
  {
    id: 'sac-cctv-videovigilancia',
    unit: 'SAC',
    title: 'Videovigilancia Urbana, CCTV IP & Monitoreo Inteligente',
    description: 'Sistemas de cámaras de seguridad urbana, domos PTZ, circuitos cerrados de televisión y plataformas VMS.',
    keywords: [
      'videovigilancia urbana en Colombia',
      'cámaras de seguridad para municipios',
      'instalación de CCTV IP empresarial',
      'cámaras PTZ de largo alcance',
      'sistema de videovigilancia metropolitana',
      'cámaras con visión nocturna infrarroja y térmica',
      'plataforma VMS para gestión de video',
      'cámaras de seguridad 4K para espacio público',
      'diseño e integración de CCTV para ciudades',
      'mantenimiento de cámaras de seguridad ciudadana',
      'videovigilancia para parques industriales',
      'cámaras de seguridad en Bucaramanga',
      'instalación de cámaras de seguridad en Santander',
      'red de videovigilancia para gobiernos y alcaldías',
      'almacenamiento masivo SAN y NAS para video CCTV',
      'grabadores NVR empresariales de alta disponibilidad',
      'cámaras domo antivandálicas IK10',
      'cámaras bullet para seguridad perimetral',
      'cámaras multisensor panorámicas 360 grados',
      'enlaces inalámbricos para cámaras de seguridad',
      'videovigilancia para puertos y terminales de transporte',
      'cámaras de seguridad para centros comerciales',
      'cámaras térmicas para detección perimetral de intrusos',
      'sistema de monitoreo de seguridad en tiempo real',
      'videovigilancia para campus universitarios y colegios',
      'cámaras con zoom óptico 30x y 40x',
      'modernización de sistemas de videovigilancia obsoletos',
      'cámaras con alimentación PoE y protección sobretensiones',
      'videovigilancia para vías y autopistas concesionadas',
      'cámaras de seguridad para hospitales y clínicas',
      'suministro e instalación de cámaras Axis y Dahua y Hikvision',
      'redes de cámaras de seguridad para edificios corporativos',
      'supervisión de video para infraestructura crítica',
      'cámaras para control de tráfico vehicular',
      'servidores de grabación redundantes RAID para CCTV',
      'reproducción forense de video y custodia de evidencia',
      'videovigilancia ciudadana con analítica embebida',
      'cámaras IP con protocolo ONVIF Profile S y G y T',
      'cámaras con tecnología starlight para baja iluminación',
      'cámaras de vigilancia para zonas rurales y veredas'
    ]
  },
  {
    id: 'sac-videoanalitica-ia',
    unit: 'SAC',
    title: 'Videoanalítica con Inteligencia Artificial & LPR / ANPR',
    description: 'Algoritmos de visión computacional, lectura automática de placas y detección de patrones de comportamiento.',
    keywords: [
      'videoanalítica con inteligencia artificial en Colombia',
      'lectura automática de placas de vehículos LPR ANPR',
      'reconocimiento facial para control de accesos y seguridad',
      'detección de objetos sospechosos y abandono de paquetes',
      'conteo de personas y control de aforo en tiempo real',
      'analítica de video para cruce de línea perimetral',
      'detección automática de placas vehiculares en tiempo real',
      'alertas de velocidad y sentido contrario en vías',
      'detección de aglomeraciones e incidentes en vía pública',
      'analítica de video en el borde edge AI',
      'servidores de analítica de video GPU de alto rendimiento',
      'detección de intrusión perimetral con inteligencia artificial',
      'seguimiento automático de objetivos con cámaras autotracking',
      'clasificación de vehículos por tipo color y marca',
      'software de búsqueda forense de video por atributos',
      'reconocimiento de patrones sospechosos en cámaras',
      'detección de humo y fuego mediante cámaras de video',
      'mapas de calor para análisis de flujo de personas',
      'analítica de video para terminales aéreas y terrestres',
      'identificación de vehículos robados o con orden de captura',
      'algoritmos de visión por computador aplicados a seguridad',
      'detección de uso de casco y chaleco reflectivo EPP',
      'analítica de comportamiento en espacios bancarios y financieros',
      'integración de analítica de video con sistemas CAD y C4',
      'filtros anti falsas alarmas con deep learning en cámaras',
      'analítica de video para prevención de pérdidas en retail',
      'auditoría de efectividad de modelos de videoanalítica',
      'monitoreo inteligente de perímetros críticos',
      'detección de merodeo en zonas restringidas',
      'calibración de analítica de video según condiciones lumínicas'
    ]
  },
  {
    id: 'sac-centros-comando-c4-c5',
    unit: 'SAC',
    title: 'Centros de Comando, Control y Comunicaciones (C4, C5 & Salas 123)',
    description: 'Diseño integral, videowall, consolas ergonómicas y software de despacho para salas de crisis y centros de monitoreo.',
    keywords: [
      'centros de comando y control C4 en Colombia',
      'diseño e integración de salas de monitoreo C5',
      'salas de crisis y puestos de mando unificado PMU',
      'instalación de videowall profesional LED y LCD',
      'software CAD para despacho y atención de emergencias 123',
      'consolas ergonómicas para operadores de centros de control',
      'integración de comunicaciones de radio TETRA y P25 con CCTV',
      'sistemas de audio y megafonía IP para centros de comando',
      'diseño acústico e iluminación ergonómica para salas 24/7',
      'matriz de conmutación y distribución de video sobre IP AV over IP',
      'respaldo eléctrico ininterrumpido UPS para centros de monitoreo',
      'centros de control para empresas de seguridad y vigilancia',
      'salas de operaciones para empresas de energía y servicios públicos',
      'modernización tecnológica de líneas de emergencia 123',
      'protocolos de interoperabilidad para centros de seguridad ciudadana',
      'plataformas de visualización unificada para comando y control',
      'grabación legal de llamadas y radiocomunicaciones de emergencia',
      'integración de mapas GIS con eventos de seguridad en tiempo real',
      'tableros de control y mando operacional para gobernaciones',
      'climatización de precisión para salas de control y centros de cómputo'
    ]
  },
  {
    id: 'sac-control-acceso-biometria',
    unit: 'SAC',
    title: 'Control de Acceso Biométrico, Torniquetes & Seguridad Perimetral',
    description: 'Gestión de identidad física, molinetes, reconocimiento biométrico y cercas perimetrales inteligentes.',
    keywords: [
      'control de acceso biométrico en Colombia',
      'torniquetes y molinetes de acceso peatonal para edificios',
      'reconocimiento facial sin contacto para control de entrada',
      'lectores de huella dactilar y tarjetas de proximidad RFID HID',
      'barreras vehiculares automáticas y talanqueras rápidas',
      'control de acceso para parqueaderos con lectura de tags UHF',
      'gestión de visitantes y control de contratistas en la nube',
      'cerraduras electromagnéticas y cantoneras de seguridad',
      'control de acceso para centros de datos y áreas restringidas',
      'integración de control de acceso con nómina y recursos humanos',
      'cerraduras antipánico y sistemas de evacuación segura',
      'control de acceso peatonal con pasillos motorizados speed gates',
      'cercas eléctricas perimetrales certificadas RETIE',
      'sensores de microondas y barreras fotoeléctricas infrarrojas',
      'detección de intrusión perimetral por cable sensor de fibra óptica',
      'alarmas de intrusión inalámbricas y cableadas con reporte centralizado',
      'esclusas de seguridad para entidades bancarias',
      'control de acceso con credencial móvil NFC y Bluetooth',
      'sistemas de detección temprana de humo por aspiración VESDA',
      'extinción automática de incendios con agente limpio Novec y FM200'
    ]
  },
  {
    id: 'met-fibra-optica-redes',
    unit: 'MET',
    title: 'Redes de Fibra Óptica, GPON, FTTH & Cableado Estructurado',
    description: 'Diseño, tendido, fusión, certificación OTDR y mantenimiento de infraestructura de fibra óptica en Colombia.',
    keywords: [
      'diseño e instalación de redes de fibra óptica en Colombia',
      'empalme por fusión de fibra óptica monomodo y multimodo',
      'certificación de enlaces de fibra óptica con OTDR y power meter',
      'redes metropolitanas de fibra óptica para alcaldías y operadores',
      'tendido de fibra óptica aérea y canalización subterránea',
      'construcción de infraestructura para redes GPON y FTTH',
      'cajas de empalme ODF manguitos y distribuidores ópticos',
      'cableado estructurado categoría 6A y categoría 7 certificado',
      'mantenimiento y reparación de cortes de fibra óptica 24/7',
      'diseño de presupuesto óptico y cálculo de atenuación',
      'anillos redundantes de fibra óptica para alta disponibilidad',
      'fibra óptica ADSS para líneas eléctricas y postería',
      'obras civiles para telecomunicaciones ductos y cámaras de paso',
      'redes de telecomunicaciones para parques industriales',
      'fibra óptica en Bucaramanga Floridablanca Girón y Piedecuesta',
      'interconexión de sedes corporativas con fibra óptica oscura',
      'racks gabinetes y organizadores de cableado para telecomunicaciones',
      'sistemas de puesta a tierra para cuartos de comunicaciones RETIE',
      'switches de fibra óptica capa 2 y capa 3 gestionables',
      'soluciones de conectividad óptica para infraestructura crítica'
    ]
  },
  {
    id: 'met-zonas-wifi-publicas',
    unit: 'MET',
    title: 'Zonas WiFi Públicas, Conectividad Ciudadana & Radioenlaces',
    description: 'Puntos de acceso inalámbrico de alta concurrencia, portales cautivos, enlaces de microondas y radiofrecuencia.',
    keywords: [
      'instalación de zonas WiFi públicas en Colombia',
      'puntos de acceso WiFi 6 para parques plazas y espacios abiertos',
      'diseño y estudio de cobertura RF wireless site survey',
      'portal cautivo personalizado con autenticación ciudadana',
      'redes WiFi comunitarias para municipios y veredas',
      'radioenlaces de microondas punto a punto y punto multipunto',
      'antenas de alta ganancia para conectividad rural y remota',
      'controladores de red inalámbrica cloud y on-premise',
      'ancho de banda administrado y priorización de tráfico QoS',
      'seguridad WPA3 y aislamiento de clientes en WiFi público',
      'zonas WiFi para terminales de transporte y aeropuertos',
      'conectividad inalámbrica para escuelas y bibliotecas públicas',
      'monitoreo y telemetría de zonas WiFi en tiempo real',
      'energización solar de puntos de acceso WiFi en zonas no interconectadas',
      'cumplimiento de normatividad MinTIC para zonas digitales comunitarias',
      'cobertura WiFi para estadios coliseos y eventos masivos',
      'enlaces troncales inalámbricos de alta capacidad Gigabit',
      'antenas omnidireccionales y sectoriales para distribución de internet',
      'balanceo de carga y failover multienlace para internet público',
      'soporte técnico y mantenimiento de zonas WiFi metropolitanas'
    ]
  },
  {
    id: 'met-alumbrado-inteligente',
    unit: 'MET',
    title: 'Alumbrado Público Inteligente LED & Telegestión Urbana',
    description: 'Modernización de alumbrado público a LED, sistemas de telegestión punto a punto y eficiencia energética.',
    keywords: [
      'alumbrado público inteligente en Colombia',
      'modernización de luminarias de sodio a LED con telegestión',
      'sistemas de telegestión para alumbrado público punto a punto',
      'estudios y memorias de cálculo fotométrico RETILAP',
      'luminarias LED de alta eficiencia con fotocelda y nodo NEMA / Zhaga',
      'redes de comunicación mesh LoRaWAN y celular para luminarias',
      'plataforma de software para control y monitoreo de alumbrado',
      'ahorro de energía y reducción de emisiones de CO2 en ciudades',
      'censo e inventario georreferenciado de luminarias y postes',
      'detección automática de fallas de luminarias en tiempo real',
      'regulación de intensidad lumínica dimming por horarios y presencia',
      'proyectos de concesión de alumbrado público municipal',
      'iluminación vial eficiente para autopistas y vías arterias',
      'iluminación arquitectónica y ornamental para monumentos y parques',
      'transformadores y tableros de distribución para alumbrado público',
      'medición de línea base de consumo energético municipal',
      'certificación RETILAP para proyectos de iluminación pública',
      'postes inteligentes con sensores ambientales y cámaras integradas',
      'mantenimiento preventivo y correctivo de redes de alumbrado',
      'consultoría técnica en eficiencia energética y smart lighting'
    ]
  },
  {
    id: 'met-semaforizacion-inteligente',
    unit: 'MET',
    title: 'Semaforización Inteligente, Control de Tráfico & Movilidad',
    description: 'Intersecciones semafóricas adaptativas, controladores centralizados, sensores vehiculares y centrales de tráfico.',
    keywords: [
      'semaforización inteligente en Colombia',
      'controladores de tráfico adaptativos y centralizados',
      'red de semáforos inteligentes para reducción de trancones',
      'sensores vehiculares de espira virtual y radar de tráfico',
      'priorización semafórica para transporte público masivo y ambulancias',
      'semáforos peatonales inteligentes con pulsador y sonido para invidentes',
      'central de control y gestión de tráfico urbano en tiempo real',
      'cámaras para aforo vehicular y matrices origen-destino',
      'diseño de planes de tiempos de semáforos y fases coordinadas',
      'comunicación de intersecciones semafóricas por fibra óptica y 4G/5G',
      'semáforos LED de bajo consumo y alta visibilidad solar',
      'paneles de mensajería variable PMV para información vial',
      'estudios de ingeniería de tránsito y movilidad urbana',
      'respaldo de energía con UPS y paneles solares para semáforos',
      'integración de semaforización con sistemas de fotodetección',
      'auditoría y diagnóstico de intersecciones viales críticas',
      'control de velocidad y radares pedagógicos para seguridad vial',
      'modernización de redes semafóricas obsoletas',
      'protocolos estándar NTCIP para controladores de tráfico',
      'soluciones de movilidad inteligente para alcaldías y secretarías de tránsito'
    ]
  },
  {
    id: 'siac-software-a-medida',
    unit: 'SIAC',
    title: 'Desarrollo de Software a Medida, APIs & Plataformas Web/Móvil',
    description: 'Ingeniería de software corporativo, aplicaciones web y móviles escalables, microservicios y arquitectura cloud.',
    keywords: [
      'empresa de desarrollo de software a la medida en Colombia',
      'desarrollo de aplicaciones web empresariales escalables',
      'desarrollo de apps móviles iOS y Android nativas e híbridas',
      'integración de sistemas mediante APIs REST y GraphQL',
      'arquitectura de microservicios y contenedores Docker Kubernetes',
      'modernización de software legado y migración de sistemas',
      'software para gestión de procesos e interoperabilidad de datos',
      'portales web institucionales accesibles y seguros',
      'desarrollo de software en Bucaramanga Santander y Bogotá',
      'automatización de flujos de trabajo con software personalizado',
      'sistemas de gestión documental y archivo electrónico',
      'plataformas SaaS para monitoreo de operaciones en tiempo real',
      'desarrollo de tableros de control ejecutivos y dashboards',
      'pruebas de software QA pruebas funcionales y de rendimiento',
      'metodologías ágiles Scrum y DevOps para entrega continua',
      'integración con pasarelas de pago y facturación electrónica DIAN',
      'desarrollo backend con Node.js Python Java y .NET',
      'desarrollo frontend con React TypeScript Next.js y Tailwind',
      'bases de datos PostgreSQL MongoDB SQL Server y Redis',
      'consultoría en arquitectura de software y código seguro'
    ]
  },
  {
    id: 'siac-integracion-sistemas',
    unit: 'SIAC',
    title: 'Integración de Sistemas, IoT, Middleware & Smart Cities',
    description: 'Conexión de plataformas heterogéneas, sensores IoT, middleware de interoperabilidad y plataformas de ciudad.',
    keywords: [
      'integración de sistemas tecnológicos en Colombia',
      'plataformas de ciudad inteligente smart city platform',
      'integración de sensores IoT con plataformas de comando',
      'middleware para intercambio seguro de datos gubernamentales',
      'interoperabilidad entre sistemas de seguridad y de tráfico',
      'integración de bases de datos relacionales y no relacionales',
      'protocolos MQTT CoAP Modbus y BACnet para edificios inteligentes',
      'integración de plataformas de atención al ciudadano y CRM',
      'sensores ambientales de calidad de aire ruido y clima para ciudades',
      'gemelos digitales urbanos digital twins para gestión territorial',
      'integración de ERP SAP Oracle y sistemas contables',
      'convergencia de tecnologías de información TI y tecnologías operativas TO',
      'automatización de edificios BMS building management system',
      'gestión centralizada de eventos e incidentes interinstitucionales',
      'diseño de arquitecturas SOA y orientadas a eventos EDA',
      'monitoreo integral de infraestructura tecnológica',
      'homologación de protocolos y drivers de hardware heterogéneo',
      'normalización y estandarización de datos territoriales',
      'sistemas SCADA para utilities y gestión de agua y energía',
      'ingeniería de integración de punta a punta'
    ]
  },
  {
    id: 'siac-ciberseguridad-soc',
    unit: 'SIAC',
    title: 'Ciberseguridad, Centro de Operaciones SOC 24/7 & Hacking Ético',
    description: 'Monitoreo de seguridad digital, gestión de vulnerabilidades, SIEM, firewalls de nueva generación y protección de datos.',
    keywords: [
      'servicios de ciberseguridad empresarial en Colombia',
      'centro de operaciones de seguridad SOC 24/7',
      'análisis de vulnerabilidades y pentesting ethical hacking',
      'implementación de plataformas SIEM y SOAR para correlación de eventos',
      'protección contra ransomware y malware avanzado EDR / XDR',
      'firewalls de nueva generación NGFW Fortinet Palo Alto Cisco',
      'cumplimiento de la Ley 1581 de protección de datos personales en Colombia',
      'seguridad para infraestructuras críticas y redes industriales OT',
      'auditoría de seguridad de la información ISO 27001',
      'estrategia de ciberseguridad Zero Trust confianza cero',
      'capacitación y concientización en ciberseguridad antiphishing',
      'gestión de identidades y accesos privilegiados PAM',
      'plan de respuesta a incidentes de seguridad digital y recuperación',
      'seguridad en la nube Cloud Security para AWS Azure y GCP',
      'cifrado de datos en reposo y en tránsito',
      'prevención de fuga de información sensible DLP',
      'análisis forense digital y preservación de evidencia cibernética',
      'seguridad perimetral digital y protección de APIs',
      'evaluación de riesgos de ciberseguridad para entidades públicas',
      'empresa experta en ciberseguridad en Bucaramanga y Colombia'
    ]
  },
  {
    id: 'siac-ia-analitica-datos',
    unit: 'SIAC',
    title: 'Inteligencia Artificial Aplicada, Big Data & Analítica Predictiva',
    description: 'Modelos de machine learning, ciencia de datos, analítica territorial y automatización cognitiva para la toma de decisiones.',
    keywords: [
      'inteligencia artificial aplicada a negocios en Colombia',
      'modelos de analítica predictiva y machine learning',
      'procesamiento de big data y lagos de datos data lakes',
      'tableros de analítica avanzada con Power BI y Grafana',
      'visión artificial y procesamiento de lenguaje natural PLN',
      'automatización robótica de procesos RPA con IA',
      'analítica territorial y modelos geoespaciales para planeación',
      'detección de anomalías y fraude con algoritmos de IA',
      'optimización de rutas y logística mediante machine learning',
      'modelos de predicción de demanda de servicios públicos',
      'inteligencia de negocios BI para toma de decisiones estratégicas',
      'arquitectura de datos moderna en la nube Snowflake Databricks BigQuery',
      'gobierno de datos calidad y catálogo de metadatos',
      'modelos de scoring y segmentación de usuarios con IA',
      'asistentes virtuales inteligentes y chatbots cognitivos con LLM',
      'analítica de video y datos combinada para seguridad preventiva',
      'ingeniería de datos ETL y pipelines en tiempo real',
      'consultoría en estrategia de adopción de inteligencia artificial',
      'algoritmos de optimización para redes de distribución y energía',
      'soluciones de inteligencia artificial para el sector público y privado'
    ]
  },
  {
    id: 'uas-drones-inspeccion',
    unit: 'UAS',
    title: 'Inspección de Infraestructura con Drones & Monitoreo Aéreo',
    description: 'Vuelos técnicos no tripulados, inspección de líneas eléctricas, puentes, torres de telecomunicaciones y obras.',
    keywords: [
      'inspección de infraestructura con drones en Colombia',
      'monitoreo aéreo de obras civiles y megaproyectos',
      'inspección de líneas de transmisión eléctrica de alta tensión',
      'inspección con drones de torres de telecomunicaciones y antenas',
      'revisión aérea de techos naves industriales y estructuras complejas',
      'vigilancia y monitoreo aéreo para seguridad de eventos masivos',
      'inspección de oleoductos gasoductos e infraestructura petrolera',
      'inspección de puentes viaductos y presas hidroeléctricas con drones',
      'vuelos de dron con cámaras de alta resolución y zoom óptico 200x',
      'patrullaje aéreo no tripulado para perímetros extensos y fronteras',
      'monitoreo ambiental aéreo de cuencas deforestación y minería',
      'operación de drones conforme a reglamento RAC 100 de la Aerocivil',
      'pilotos profesionales certificados de drones comerciales',
      'inspección de parques solares fotovoltaicos y aerogeneradores',
      'reducción de riesgos laborales en trabajos en alturas con drones',
      'software para procesamiento de imágenes e informes de inspección',
      'transmisión de video aéreo en directo hacia centros de comando C4',
      'drones industriales DJI Enterprise Matrice con sensores intercambiables',
      'evaluación de daños por emergencias naturales y deslizamientos',
      'servicios profesionales de drones en Bucaramanga Santander y Colombia'
    ]
  },
  {
    id: 'uas-termografia-aerea',
    unit: 'UAS',
    title: 'Termografía Aérea Radiométrica con Drones & Diagnóstico Térmico',
    description: 'Cámaras térmicas radiométricas aerotransportadas para detección de puntos calientes y fallas eléctricas.',
    keywords: [
      'termografía aérea con drones en Colombia',
      'detección de puntos calientes en paneles solares fotovoltaicos',
      'inspección termográfica de subestaciones eléctricas y transformadores',
      'cámaras térmicas radiométricas FLIR aerotransportadas',
      'detección de pérdidas de calor y aislamiento térmico en industrias',
      'termografía con dron para prevención de incendios forestales',
      'diagnóstico de fallas en rodamientos y motores con imágenes térmicas',
      'informes termográficos certificados con clasificación de criticidad',
      'inspección térmica de chimeneas antorchas y reactores industriales',
      'búsqueda y rescate de personas con drones y visión térmica nocturna',
      'monitoreo térmico de vertederos y rellenos sanitarios',
      'termografía para mantenimiento predictivo en plantas de energía',
      'mapas térmicos georreferenciados para agricultura y recursos hídricos',
      'calibración de emisividad y parámetros ambientales en termografía',
      'servicios de termografía aérea en Santander y Colombia'
    ]
  },
  {
    id: 'uas-fotogrametria-lidar',
    unit: 'UAS',
    title: 'Fotogrametría Aérea, LiDAR, Topografía con Dron & Modelos 3D',
    description: 'Levantamientos topográficos de alta precisión, nubes de puntos LiDAR, ortomosaicos y curvas de nivel.',
    keywords: [
      'fotogrametría con drones y topografía en Colombia',
      'levantamiento topográfico con sensor LiDAR aéreo',
      'generación de ortofotomapas de alta resolución GSD centimétrico',
      'modelos digitales de terreno MDT y modelos digitales de elevación MDE',
      'cálculo de volumetría de movimiento de tierras y canteras con dron',
      'nubes de puntos 3D clasificadas para ingeniería y catastro',
      'curvas de nivel y cartografía georreferenciada con puntos de control GCP',
      'fotogrametría para diseño de vías carreteras y trazados viales',
      'topografía aérea con precisión RTK y PPK',
      'restitución fotogramétrica y modelado BIM a partir de nubes de puntos',
      'levantamientos para catastro multipropósito y ordenamiento territorial',
      'escaneo 3D con dron para conservación de patrimonio histórico',
      'estudios de pendientes y análisis hidrológico a partir de LiDAR',
      'fotogrametría agrícola para cálculo de índices de vegetación NDVI',
      'empresa de topografía y fotogrametría con dron en Bucaramanga y Colombia'
    ]
  },
  {
    id: 'uas-antidrones-cuas',
    unit: 'UAS',
    title: 'Sistemas Antidrones (C-UAS), Detección RF & Protección de Espacio Aéreo',
    description: 'Detección, clasificación, rastreo e inhibición autorizada de drones no tripulados para instalaciones críticas.',
    keywords: [
      'sistemas antidrones en Colombia C-UAS',
      'detección de drones no autorizados por radiofrecuencia RF',
      'radares de microondas para detección de objetos aéreos a baja altura',
      'cámaras electroópticas e infrarrojas para rastreo de drones',
      'protección del espacio aéreo para aeropuertos e instalaciones críticas',
      'sistemas de defensa antidrones para cárceles y centros penitenciarios',
      'inhibición y neutralización de drones para eventos de alta seguridad',
      'soluciones antidrones para refinerías plantas de gas y subestaciones',
      'plataforma unificada para visualización y alarma de intrusión aérea',
      'detección de la señal de telemetría y ubicación del piloto de dron',
      'defensa aérea perimetral contra amenazas de drones hostiles',
      'integración de sistemas antidrones con centros de comando y control C4',
      'sensores acústicos y ópticos para detección combinada de drones',
      'consultoría técnica en protección de espacio aéreo y normatividad',
      'tecnología C-UAS de última generación en Colombia'
    ]
  },
  {
    id: 'territorial-geos-colombia',
    unit: 'GENERAL',
    title: 'Cobertura Territorial en Colombia & Sectores Estratégicos',
    description: 'Presencia, proyectos y despliegue de ingeniería en las principales regiones, ciudades y departamentos de Colombia.',
    keywords: [
      'empresa de ingeniería y tecnología en Bucaramanga',
      'proyectos tecnológicos en Santander Floridablanca Girón Piedecuesta',
      'integrador de seguridad y tecnología en Barrancabermeja',
      'soluciones de tecnología e infraestructura en Bogotá D.C.',
      'integración de telecomunicaciones y seguridad en Medellín Antioquia',
      'proyectos de ciudades inteligentes en Cali Valle del Cauca',
      'infraestructura de conectividad y fibra óptica en Barranquilla Atlántico',
      'soluciones de ingeniería y CCTV en Cartagena Bolívar',
      'tecnología y seguridad ciudadana en Cúcuta Norte de Santander',
      'proyectos de telecomunicaciones en Pereira Manizales y Armenia Eje Cafetero',
      'conectividad y videovigilancia en Ibagué Tolima y Neiva Huila',
      'ingeniería para municipios en Villavicencio y los Llanos Orientales',
      'soluciones para el sector público y alcaldías en Santa Marta y Montería',
      'proyectos de tecnología para el sector salud y clínicas en Colombia',
      'tecnología para puertos marítimos terminales de carga y aeropuertos',
      'ingeniería para el sector minero energético y petrolero en Colombia',
      'soluciones de conectividad para el sector de educación y universidades',
      'tecnología para constructoras y desarrollos urbanos e inmobiliarios',
      'más de 22 años de experiencia en ingeniería e integración en Colombia',
      'Focus Ingeniería S.A.S. contratista de tecnología e infraestructura'
    ]
  }
];

/**
 * Función que retorna todas las palabras clave como un array plano de más de 1.000 combinaciones
 */
export function getAllSeoKeywords(): string[] {
  const allKeywords: string[] = [];
  
  // 1. Palabras clave base de cada clúster
  SEO_KEYWORD_CLUSTERS.forEach((cluster) => {
    cluster.keywords.forEach((kw) => allKeywords.push(kw));
  });

  // 2. Generación programática de combinaciones de alta intención geográfica y sectorial
  const actions = [
    'diseño de',
    'instalación de',
    'mantenimiento de',
    'suministro e integración de',
    'empresa de',
    'especialistas en',
    'consultoría de',
    'modernización de',
    'cotización de',
    'servicios profesionales de'
  ];

  const coreTopics = [
    'videovigilancia urbana y CCTV IP',
    'cámaras de seguridad ciudadana',
    'centros de comando y control C4',
    'control de acceso biométrico',
    'redes de fibra óptica metropolitana',
    'zonas WiFi públicas comunitarias',
    'alumbrado público inteligente LED',
    'semaforización inteligente adaptativa',
    'desarrollo de software a la medida',
    'integración de sistemas para smart cities',
    'servicios de ciberseguridad y SOC 24/7',
    'analítica de video con inteligencia artificial',
    'inspección con drones de infraestructura',
    'termografía aérea radiométrica con dron',
    'topografía y fotogrametría LiDAR con dron',
    'sistemas antidrones C-UAS y protección perimetral'
  ];

  const locations = [
    'Bucaramanga',
    'Santander',
    'Floridablanca',
    'Girón',
    'Piedecuesta',
    'Barrancabermeja',
    'Bogotá',
    'Medellín',
    'Cali',
    'Barranquilla',
    'Cartagena',
    'Cúcuta',
    'Pereira',
    'Manizales',
    'Armenia',
    'Ibagué',
    'Neiva',
    'Villavicencio',
    'Santa Marta',
    'Colombia'
  ];

  actions.forEach((action) => {
    coreTopics.forEach((topic) => {
      locations.forEach((loc) => {
        allKeywords.push(`${action} ${topic} en ${loc}`);
      });
    });
  });

  return allKeywords;
}
