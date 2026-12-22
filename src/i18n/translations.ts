export type LanguageCode = 'en' | 'es' | 'fr' | 'pt' | 'ja';

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'es', shortLabel: 'ES', nativeName: 'Español' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français' },
  { code: 'pt', shortLabel: 'PT', nativeName: 'Português' },
  { code: 'ja', shortLabel: 'JA', nativeName: '日本語' },
];

export interface TranslationContent {
  metaTitle: string;
  nav: {
    home: string;
    services: string;
    architecture: string;
    android: string;
    projects: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    selectLanguage: string;
    exploreSection: string;
  };
  hero: {
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    specs: {
      title: string;
      subtitle: string;
    }[];
    ide: {
      workspaceLabel: string;
      audioOn: string;
      audioOff: string;
      audioToggleOnTitle: string;
      audioToggleOffTitle: string;
      replayTitle: string;
      activeEnvLabel: string;
      stagesLabel: string;
      buildingTitle: string;
      readyTitle: string;
      readySubtitle: string;
      verifying: string;
      inProgress: string;
      queued: string;
      footerCompleted: string;
      footerRunning: string;
      totalTime: string;
      deploySuccessful: string;
      steps: {
        id: string;
        folder: string;
        file: string;
        typedText: string;
        subtitle: string;
        statusDone: string;
        accentHex: string;
        icon: 'code' | 'db' | 'server' | 'cloud';
      }[];
    };
    ribbon: string[];
  };
  services: {
    eyebrow: string;
    heading: string;
    description: string;
    software: {
      title: string;
      description: string;
      node1Label: string;
      node1Title: string;
      node2Label: string;
      node2Title: string;
    };
    ai: {
      title: string;
      description: string;
      rows: [string, string][];
    };
    database: {
      title: string;
      description: string;
      badges: { code: string; label: string }[];
    };
    cloud: {
      title: string;
      description: string;
      regions: { id: string; name: string; latency: string; route: string }[];
    };
    automation: {
      title: string;
      description: string;
      runBtn: string;
      runningBtn: string;
      stepPrefix: string;
      nodes: { id: string; label: string; detail: string }[];
    };
  };
  engineering: {
    eyebrow: string;
    heading: string;
    modes: {
      id: string;
      tabLabel: string;
      title: string;
      summary: string;
      accent: string;
      nodes: { id: string; role: string; title: string; metric: string }[];
      highlights: string[];
    }[];
  };
  android: {
    eyebrow: string;
    heading: string;
    description: string;
    imageCaption: string;
    focusSimTitle: string;
    focusSimHint: string;
    currentFocusLabel: string;
    miniTiles: { id: string; label: string; accent: string; count: string }[];
    pillars: {
      id: string;
      title: string;
      subtitle: string;
      description: string;
      codeSnippet: string;
      metric: string;
    }[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    projectPrefix: string;
    techDetailsBtn: string;
    modalFeaturesTitle: string;
    closeModalLabel: string;
    items: {
      id: string;
      index: string;
      name: string;
      category: string;
      availability: string;
      shortDesc: string;
      fullDesc: string;
      image: string;
      imageAlt: string;
      stack: string;
      highlights: string[];
      links: {
        label: string;
        href: string;
        primary?: boolean;
        kind: 'playstore' | 'web';
      }[];
    }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    officialEmailLabel: string;
    copyBtn: string;
    copiedBtn: string;
    writeNowBtn: string;
    capabilitiesLine: string;
    topicPrompt: string;
    topics: string[];
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    destinationLabel: string;
    submitBtn: string;
    errors: {
      name: string;
      email: string;
      message: string;
    };
    success: {
      title: string;
      thanksPrefix: string;
      bodyMiddle: string;
      bodyEnd: string;
      openMailBtn: string;
      resetBtn: string;
      mailSubjectPrefix: string;
      mailGreeting: string;
      mailFallbackSender: string;
      mailInterestLabel: string;
    };
    footer: {
      tagline: string;
      copyright: string;
      contactLabel: string;
    };
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationContent> = {
  en: {
    metaTitle: 'KoraBase — Innovate & Automate | Software, Cloud, Android & AI',
    nav: {
      home: 'Home',
      services: 'Services',
      architecture: 'Architecture',
      android: 'Android',
      projects: 'Projects',
      cta: 'Let’s Talk',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      selectLanguage: 'Select language',
      exploreSection: 'Open page',
    },
    hero: {
      eyebrow: 'Software Engineering · Cloud · Artificial Intelligence',
      headlineBefore: 'Innovate, build, and ',
      headlineAccent: 'automate',
      headlineAfter: ' your digital ecosystem.',
      description:
        'At KoraBase we design and engineer custom software, reliable databases, cloud servers, modern websites, native Android apps, and AI-powered workflows ready for production.',
      primaryCta: 'Start a Project',
      secondaryCta: 'Explore Projects',
      specs: [
        { title: 'Full-Stack', subtitle: 'Web, APIs & Cloud' },
        { title: 'Android', subtitle: 'Kotlin & Play Store' },
        { title: 'AI & Data', subtitle: 'Automated workflows' },
      ],
      ide: {
        workspaceLabel: 'korabase-workspace — Building software',
        audioOn: 'Audio',
        audioOff: 'Mute',
        audioToggleOnTitle: 'Mute interface sounds',
        audioToggleOffTitle: 'Enable interface sounds',
        replayTitle: 'Replay build sequence',
        activeEnvLabel: 'Active environment',
        stagesLabel: 'stages',
        buildingTitle: 'Building software',
        readyTitle: 'Software Ready & Deployed',
        readySubtitle: 'All engineering, database & cloud deploy checks passed',
        verifying: 'Verifying...',
        inProgress: 'Running',
        queued: 'Queued',
        footerCompleted: '✓ Cloud Deploy completed — Platform live in production',
        footerRunning: 'Running KoraBase automated build pipeline...',
        totalTime: '3.92s total',
        deploySuccessful: 'Deploy: Successful',
        steps: [
          {
            id: 'code',
            folder: 'src',
            file: 'core.module',
            typedText: 'Writing source code & compiling modules...',
            subtitle: 'Building software · Core logic & APIs',
            statusDone: 'Successful',
            accentHex: '#10B981',
            icon: 'code',
          },
          {
            id: 'database',
            folder: 'database',
            file: 'cluster.db',
            typedText: 'Mounting database cluster & schemas...',
            subtitle: 'Database provisioning · High-speed indexing',
            statusDone: 'Successful',
            accentHex: '#34D399',
            icon: 'db',
          },
          {
            id: 'servers',
            folder: 'infra',
            file: 'servers.net',
            typedText: 'Provisioning cloud servers & TLS security...',
            subtitle: 'Server orchestration · Edge nodes online',
            statusDone: 'Successful',
            accentHex: '#A7F3D0',
            icon: 'server',
          },
          {
            id: 'deploy',
            folder: 'cloud',
            file: 'web.deploy',
            typedText: 'Executing Cloud Deploy & launching web...',
            subtitle: 'Cloud deploy · Live in production',
            statusDone: 'Successful',
            accentHex: '#34D399',
            icon: 'cloud',
          },
        ],
      },
      ribbon: [
        'Software Development',
        'Databases',
        'Cloud & Servers',
        'High-Performance Websites',
        'Automations',
        'AI Integration',
        'Android Mobile Development',
        'API Architecture',
      ],
    },
    services: {
      eyebrow: '01. Services & Capabilities',
      heading: 'Engineering solutions built for speed and precision.',
      description:
        'Every engagement combines clean software engineering, structured databases, cloud deployment, and intelligent automation tailored to your operations.',
      software: {
        title: 'Custom software & application development',
        description:
          'We build web platforms, internal tools, dashboards, and applications designed to scale without technical debt. Maintainable code, automated checks, and responsive interfaces.',
        node1Label: '01. Frontend',
        node1Title: 'React & Android',
        node2Label: '02. Core API',
        node2Title: 'Services & Auth',
      },
      ai: {
        title: 'Artificial Intelligence integration',
        description:
          'We connect AI models directly to your databases and workflows to analyze documents, answer queries, classify information, and accelerate operational decisions.',
        rows: [
          ['Structured input', 'JSON / Docs'],
          ['Contextual inference', 'Validated'],
          ['Action execution', 'Real time'],
        ],
      },
      database: {
        title: 'Databases & data engineering',
        description:
          'Relational and document data modeling, query optimization, high-speed indexing, safe migrations, and automated backups to safeguard your core business data.',
        badges: [
          { code: 'ACID', label: 'Integrity' },
          { code: 'Indexes', label: 'Low latency' },
          { code: 'Backup', label: 'Continuous' },
        ],
      },
      cloud: {
        title: 'Cloud infrastructure, servers & websites',
        description:
          'We provision high-availability servers, SSL certificates, continuous delivery pipelines, and modern websites engineered to load in milliseconds.',
        regions: [
          { id: 'latam', name: 'Latin America', latency: '24 ms', route: 'Edge Proxy + Cache' },
          { id: 'us', name: 'North America', latency: '18 ms', route: 'Primary Compute Cluster' },
          { id: 'eu', name: 'Europe', latency: '31 ms', route: 'Read Replica + CDN' },
        ],
      },
      automation: {
        title: 'End-to-end connected automations',
        description:
          'We eliminate repetitive manual work by connecting forms, databases, webhooks, external platforms, and AI into reliable, auditable workflows.',
        runBtn: 'Simulate automation',
        runningBtn: 'Running flow...',
        stepPrefix: 'Step',
        nodes: [
          { id: 'trigger', label: 'Event / Webhook', detail: 'Incoming payload received' },
          { id: 'ai', label: 'AI Processing', detail: 'Classification & context' },
          { id: 'db', label: 'Database', detail: 'Transactional write' },
          { id: 'action', label: 'Automated Action', detail: 'Sync & notification' },
        ],
      },
    },
    engineering: {
      eyebrow: '02. Engineering in Motion',
      heading: 'From code to cloud: live architecture across every layer.',
      modes: [
        {
          id: 'software',
          tabLabel: 'Software & Web',
          title: 'Modular architecture built for speed and maintainability',
          summary:
            'We decouple business logic, interactive interfaces, and data contracts so your product evolves quickly without breaking existing functionality.',
          accent: '#10B981',
          nodes: [
            { id: 'client', role: 'Visual layer', title: 'Web / Mobile Client', metric: '60–120 FPS' },
            { id: 'gateway', role: 'Orchestration', title: 'API Gateway & Auth', metric: 'REST / GraphQL' },
            { id: 'domain', role: 'Core logic', title: 'Domain Services', metric: 'Strict typing' },
            { id: 'cache', role: 'Acceleration', title: 'In-Memory Cache', metric: '< 15 ms response' },
          ],
          highlights: [
            'Reactive interfaces with low-latency micro-animations',
            'Documented APIs ready for third-party integrations',
            'Automated validation prior to every production release',
          ],
        },
        {
          id: 'database',
          tabLabel: 'Databases',
          title: 'Consistent, indexed data engineered to scale',
          summary:
            'We design relational and NoSQL schemas with tuned queries, replication, and backup policies so your operations remain consistent at any load.',
          accent: '#34D399',
          nodes: [
            { id: 'ingest', role: 'Validation', title: 'Schemas & Contracts', metric: 'Zero corruption' },
            { id: 'primary', role: 'Write layer', title: 'PostgreSQL Cluster', metric: 'ACID transactions' },
            { id: 'replica', role: 'Fast reads', title: 'Indexes & Replicas', metric: 'Sub-ms queries' },
            { id: 'snapshot', role: 'Resilience', title: 'Encrypted Backups', metric: 'Point-in-time' },
          ],
          highlights: [
            'Clean relational modeling and versioned migrations',
            'Composite and JSONB indexing for complex filtering',
            'Automated encrypted backups at rest',
          ],
        },
        {
          id: 'cloud',
          tabLabel: 'Cloud & Servers',
          title: 'Continuous deployment with security and constant uptime',
          summary:
            'We provision containers, load balancers, TLS certificates, and edge CDN networks to deliver your sites and apps reliably worldwide.',
          accent: '#A7F3D0',
          nodes: [
            { id: 'ci', role: 'Compilation', title: 'CI/CD Pipeline', metric: 'Verified build' },
            { id: 'containers', role: 'Compute', title: 'Cloud Containers', metric: 'Auto-scaling' },
            { id: 'edge', role: 'Delivery', title: 'Edge Network & SSL', metric: 'HTTP/3 + TLS 1.3' },
            { id: 'observe', role: 'Control', title: 'Monitoring & Alerts', metric: 'Real visibility' },
          ],
          highlights: [
            'Zero-downtime releases for uninterrupted user access',
            'Hardened DNS, domains, and edge firewall configuration',
            'Right-sized scaling matched to real usage',
          ],
        },
        {
          id: 'ai',
          tabLabel: 'AI Automation',
          title: 'Autonomous flows connecting AI models to your business',
          summary:
            'We integrate AI directly over your real data to automate responses, summarize records, extract structured data from documents, and trigger actions.',
          accent: '#34D399',
          nodes: [
            { id: 'hook', role: 'Trigger', title: 'Webhooks & Email', metric: 'Instant event' },
            { id: 'context', role: 'Memory', title: 'Context Retrieval', metric: 'Private data' },
            { id: 'llm', role: 'Reasoning', title: 'AI Engine', metric: 'Structured output' },
            { id: 'sync', role: 'Outcome', title: 'System Action', metric: 'CRM / DB / Alerts' },
          ],
          highlights: [
            'Strict output validation before executing downstream actions',
            'Saves hours of repetitive manual operational tasks',
            'Direct integration with APIs, databases, and messaging',
          ],
        },
      ],
    },
    android: {
      eyebrow: '03. Android Mobile Development',
      heading: 'Native Android applications crafted for fluidity and detail.',
      description:
        'We do not simply wrap web pages. We engineer genuine native Android apps that leverage device hardware, run offline-first, and respond instantaneously to every touch or controller input.',
      imageCaption: 'Native experience engineered for immediate tactile responsiveness',
      focusSimTitle: 'Native Android focus simulator',
      focusSimHint: 'Click a collection',
      currentFocusLabel: 'Active focus:',
      miniTiles: [
        { id: 't1', label: 'Adventure', accent: '#10B981', count: '14 titles' },
        { id: 't2', label: 'Arcade', accent: '#34D399', count: '22 titles' },
        { id: 't3', label: 'Strategy', accent: '#34D399', count: '9 titles' },
        { id: 't4', label: 'Favorites', accent: '#A7F3D0', count: '11 titles' },
      ],
      pillars: [
        {
          id: 'kotlin',
          title: 'Kotlin & Jetpack Compose',
          subtitle: 'Declarative native UI built for 120 Hz smoothness',
          description:
            'We craft modern Android apps using clean architecture (MVVM), coroutines, native animations, and adaptive layouts for phones, tablets, and Android handhelds.',
          codeSnippet: 'val libraryState by viewModel.games.collectAsStateWithLifecycle()',
          metric: 'Kotlin 2.0 · Material 3',
        },
        {
          id: 'hardware',
          title: 'Performance & Gamepad Support',
          subtitle: 'D-Pad navigation, local caching & instant cold start',
          description:
            'We optimize memory footprint, asynchronous artwork loading, local Room databases, and full navigation with Bluetooth or built-in handheld controllers.',
          codeSnippet: 'Modifier.onPreviewKeyEvent { handleGamepadFocus(it) }',
          metric: 'Room DB · Gamepad API',
        },
        {
          id: 'playstore',
          title: 'Google Play Store Publishing',
          subtitle: 'Secure signing, App Bundle optimization & releases',
          description:
            'We manage the full Google Play Store launch lifecycle: AAB packaging, policy compliance, closed testing tracks, and reliable production rollouts.',
          codeSnippet: './gradlew bundleRelease --parallel --build-cache',
          metric: 'Play Console · AAB',
        },
      ],
    },
    projects: {
      eyebrow: '04. Featured Projects',
      heading: 'Real products live in production and in users’ hands.',
      subheading:
        'From native Android applications published on Google Play Store to institutional web platforms crafted with precision.',
      projectPrefix: 'Project',
      techDetailsBtn: 'Technical sheet',
      modalFeaturesTitle: 'Key capabilities',
      closeModalLabel: 'Close project details',
      items: [
        {
          id: 'cos-launcher',
          index: '01',
          name: 'COS Launcher',
          category: 'Android Game Library Frontend',
          availability: 'Available on Google Play Store · Official Website',
          shortDesc:
            'A native library-style frontend engineered to organize, customize, and launch your Android game collection with a console-grade interface, controller support, and its own official website.',
          fullDesc:
            'COS Launcher transforms Android smartphones, tablets, and handheld consoles into a unified gaming library. It organizes installed games into a fast visual catalog with artwork, custom categories, full physical controller support, and a dedicated official website—published directly on Google Play Store.',
          image: '/src/assets/images/cos_launcher_showcase_1797950217621.jpg',
          imageAlt: 'COS Launcher running on an Android handheld displaying a visual game library',
          stack: 'Android · Kotlin · Console-style UI · Google Play Store · Website',
          highlights: [
            'Clean visual game library frontend built specifically for Android devices',
            'Officially published and available on Google Play Store',
            'Dedicated official website for showcase, updates, and user support',
            'Fluid navigation engineered for both touchscreens and physical gamepads',
          ],
          links: [
            {
              label: 'Google Play Store',
              href: 'https://play.google.com/store/search?q=COS%20Launcher&c=apps',
              primary: true,
              kind: 'playstore',
            },
            {
              label: 'COS Launcher Website',
              href: '#contacto',
              kind: 'web',
            },
          ],
        },
        {
          id: 'centro-japon-occidente',
          index: '02',
          name: 'Centro Japón Occidente',
          category: 'Institutional Web Platform · centrojaponoccidente.org',
          availability: 'Live in production · Official Website',
          shortDesc:
            'Web design and development for centrojaponoccidente.org. A fast, responsive, and clear institutional platform created to showcase cultural programs, identity, and community activities.',
          fullDesc:
            'Official website for Centro Japón Occidente (centrojaponoccidente.org), engineered with refined editorial clarity, high-speed loading across desktop and mobile devices, and structured navigation to present Japanese cultural programs, events, and institutional news.',
          image: '/src/assets/images/centro_japon_web_1797950210581.jpg',
          imageAlt: 'Official centrojaponoccidente.org website shown on a modern ultrabook',
          stack: 'Web Development · Editorial Design · Technical SEO · Cloud Hosting',
          highlights: [
            'Official institutional digital presence at centrojaponoccidente.org',
            'Optimized web architecture for rapid mobile and desktop loading',
            'Clean, legible design honoring the center’s cultural identity',
            'Secure SSL deployment and continuous cloud maintenance',
          ],
          links: [
            {
              label: 'Visit centrojaponoccidente.org',
              href: 'https://centrojaponoccidente.org',
              primary: true,
              kind: 'web',
            },
          ],
        },
      ],
    },
    contact: {
      eyebrow: '05. Direct Contact',
      heading: 'Let’s build your next software, app, or automation.',
      description:
        'Tell us what you need to build, migrate, or automate. We respond with a clear, practical technical proposal.',
      officialEmailLabel: 'Official email address',
      copyBtn: 'Copy email',
      copiedBtn: 'Email copied',
      writeNowBtn: 'Write now',
      capabilitiesLine:
        'Custom Software · Databases · Cloud Servers · Android Apps · Websites · AI Integration',
      topicPrompt: 'What would you like to build?',
      topics: ['Custom Software', 'Android App', 'Website', 'Database / Cloud', 'AI Automation'],
      nameLabel: 'Name or company',
      namePlaceholder: 'Your name',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Project details',
      messagePlaceholder:
        'Tell us about the app, web platform, database, or automation workflow you have in mind...',
      destinationLabel: 'Destination:',
      submitBtn: 'Prepare message',
      errors: {
        name: 'Please enter your name or company.',
        email: 'Please enter a valid email address.',
        message: 'Tell us a bit more about your project (at least 10 characters).',
      },
      success: {
        title: 'Summary ready to send to KoraBase',
        thanksPrefix: 'Thank you,',
        bodyMiddle: 'We prepared your inquiry regarding',
        bodyEnd: 'Click below to send it directly to',
        openMailBtn: 'Open email & send',
        resetBtn: 'Write another inquiry',
        mailSubjectPrefix: '[KoraBase] Inquiry about',
        mailGreeting: 'Hello KoraBase,',
        mailFallbackSender: 'an interested client',
        mailInterestLabel: 'Service of interest:',
      },
      footer: {
        tagline: 'Innovate & automate · Software, Databases, Cloud, Android & AI',
        copyright: 'All rights reserved.',
        contactLabel: 'Contact:',
      },
    },
  },

  es: {
    metaTitle: 'KoraBase — Innova y Automatiza | Software, Cloud, Android & IA',
    nav: {
      home: 'Inicio',
      services: 'Servicios',
      architecture: 'Arquitectura',
      android: 'Android',
      projects: 'Proyectos',
      cta: 'Hablemos',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      selectLanguage: 'Seleccionar idioma',
      exploreSection: 'Ver página',
    },
    hero: {
      eyebrow: 'Ingeniería de software · Cloud · Inteligencia artificial',
      headlineBefore: 'Innova, desarrolla y ',
      headlineAccent: 'automatiza',
      headlineAfter: ' tu ecosistema digital.',
      description:
        'En KoraBase diseñamos y construimos software a medida, bases de datos sólidas, servidores en la nube, sitios web modernos, aplicaciones nativas Android y flujos potenciados con inteligencia artificial.',
      primaryCta: 'Iniciar un proyecto',
      secondaryCta: 'Ver proyectos',
      specs: [
        { title: 'Full-Stack', subtitle: 'Web, APIs y Cloud' },
        { title: 'Android', subtitle: 'Kotlin y Play Store' },
        { title: 'IA & Datos', subtitle: 'Flujos automatizados' },
      ],
      ide: {
        workspaceLabel: 'korabase-workspace — Building software',
        audioOn: 'Audio',
        audioOff: 'Silencio',
        audioToggleOnTitle: 'Silenciar sonidos de interfaz',
        audioToggleOffTitle: 'Activar sonidos de interfaz',
        replayTitle: 'Reiniciar secuencia de compilación',
        activeEnvLabel: 'Entorno activo',
        stagesLabel: 'etapas',
        buildingTitle: 'Building software',
        readyTitle: 'Software Ready & Deployed',
        readySubtitle: 'Código, base de datos, servidores y Cloud Deploy aprobados',
        verifying: 'Verificando...',
        inProgress: 'En progreso',
        queued: 'Pendiente',
        footerCompleted: '✓ Cloud Deploy completado — Plataforma activa en producción',
        footerRunning: 'Ejecutando secuencia automatizada de KoraBase...',
        totalTime: '3.92s total',
        deploySuccessful: 'Deploy: Successful',
        steps: [
          {
            id: 'code',
            folder: 'src',
            file: 'core.module',
            typedText: 'Creando código y compilando arquitectura...',
            subtitle: 'Building software · Lógica central y APIs',
            statusDone: 'Successful',
            accentHex: '#10B981',
            icon: 'code',
          },
          {
            id: 'database',
            folder: 'database',
            file: 'cluster.db',
            typedText: 'Montando base de datos y esquemas...',
            subtitle: 'Aprovisionamiento de datos · Índices rápidos',
            statusDone: 'Successful',
            accentHex: '#34D399',
            icon: 'db',
          },
          {
            id: 'servers',
            folder: 'infra',
            file: 'servers.net',
            typedText: 'Configurando servidores y seguridad TLS...',
            subtitle: 'Orquestación de servidores · Nodos activos',
            statusDone: 'Successful',
            accentHex: '#A7F3D0',
            icon: 'server',
          },
          {
            id: 'deploy',
            folder: 'cloud',
            file: 'web.deploy',
            typedText: 'Ejecutando Cloud Deploy y publicando web...',
            subtitle: 'Cloud deploy · En producción',
            statusDone: 'Successful',
            accentHex: '#34D399',
            icon: 'cloud',
          },
        ],
      },
      ribbon: [
        'Desarrollo de Software',
        'Bases de Datos',
        'Cloud & Servidores',
        'Sitios Web de Alto Rendimiento',
        'Automatizaciones',
        'Integración con IA',
        'Desarrollo Móvil Android',
        'Arquitectura API',
      ],
    },
    services: {
      eyebrow: '01. Servicios y capacidades',
      heading: 'Soluciones diseñadas para operar con velocidad y precisión.',
      description:
        'Cada proyecto combina ingeniería de software limpia, bases de datos estructuradas, despliegue en la nube y automatización inteligente adaptada a tu negocio.',
      software: {
        title: 'Desarrollo de software y aplicaciones a medida',
        description:
          'Construimos plataformas web, sistemas internos, paneles de control y aplicaciones pensadas para crecer sin deuda técnica. Código mantenible, pruebas automatizadas e interfaces ágiles.',
        node1Label: '01. Frontend',
        node1Title: 'React & Android',
        node2Label: '02. Core API',
        node2Title: 'Servicios & Auth',
      },
      ai: {
        title: 'Integración con Inteligencia Artificial',
        description:
          'Conectamos modelos de IA directamente a tus bases de datos y procesos para analizar documentos, responder consultas, clasificar información y acelerar decisiones operativas.',
        rows: [
          ['Entrada estructurada', 'JSON / Docs'],
          ['Inferencia contextual', 'Validada'],
          ['Ejecución de acciones', 'Tiempo real'],
        ],
      },
      database: {
        title: 'Bases de datos e ingeniería de datos',
        description:
          'Modelado relacional y documental, optimización de consultas, índices de alta velocidad, migraciones seguras y respaldos automáticos para proteger el núcleo de tu información.',
        badges: [
          { code: 'ACID', label: 'Integridad' },
          { code: 'Índices', label: 'Baja latencia' },
          { code: 'Backup', label: 'Continuo' },
        ],
      },
      cloud: {
        title: 'Infraestructura cloud, servidores y sitios web',
        description:
          'Desplegamos servidores configurados para alta disponibilidad, certificados SSL, despliegues continuos y sitios web modernos que cargan en milisegundos.',
        regions: [
          { id: 'latam', name: 'América Latina', latency: '24 ms', route: 'Edge Proxy + Cache' },
          { id: 'us', name: 'Norteamérica', latency: '18 ms', route: 'Clúster Principal' },
          { id: 'eu', name: 'Europa', latency: '31 ms', route: 'Réplica + CDN' },
        ],
      },
      automation: {
        title: 'Automatizaciones conectadas de principio a fin',
        description:
          'Eliminamos tareas repetitivas conectando formularios, bases de datos, webhooks, plataformas externas e inteligencia artificial en flujos auditables.',
        runBtn: 'Simular automatización',
        runningBtn: 'Ejecutando flujo...',
        stepPrefix: 'Paso',
        nodes: [
          { id: 'trigger', label: 'Evento / Webhook', detail: 'Nuevo registro recibido' },
          { id: 'ai', label: 'Procesamiento IA', detail: 'Clasificación y contexto' },
          { id: 'db', label: 'Base de datos', detail: 'Registro transaccional' },
          { id: 'action', label: 'Acción automática', detail: 'Sincronización y aviso' },
        ],
      },
    },
    engineering: {
      eyebrow: '02. Ingeniería en movimiento',
      heading: 'Del código al servidor: arquitectura viva en cada capa.',
      modes: [
        {
          id: 'software',
          tabLabel: 'Software & Web',
          title: 'Arquitectura modular orientada a velocidad y mantenimiento',
          summary:
            'Separamos la lógica de negocio, las interfaces interactivas y los contratos de datos para que tu producto evolucione rápido sin romper lo que ya funciona.',
          accent: '#10B981',
          nodes: [
            { id: 'client', role: 'Capa visual', title: 'Cliente Web / App', metric: '60–120 FPS' },
            { id: 'gateway', role: 'Orquestación', title: 'API Gateway & Auth', metric: 'REST / GraphQL' },
            { id: 'domain', role: 'Lógica central', title: 'Servicios de dominio', metric: 'Tipado estricto' },
            { id: 'cache', role: 'Aceleración', title: 'Caché en memoria', metric: '< 15 ms respuesta' },
          ],
          highlights: [
            'Interfaces reactivas con micro-animaciones de baja latencia',
            'APIs documentadas listas para integrarse con terceros',
            'Pruebas automatizadas antes de cada pase a producción',
          ],
        },
        {
          id: 'database',
          tabLabel: 'Bases de Datos',
          title: 'Datos íntegros, indexados y preparados para escalar',
          summary:
            'Diseñamos esquemas relacionales y NoSQL con consultas optimizadas, replicación y políticas de respaldo para que tu operación nunca pierda consistencia.',
          accent: '#34D399',
          nodes: [
            { id: 'ingest', role: 'Validación', title: 'Esquemas y contratos', metric: 'Cero corrupción' },
            { id: 'primary', role: 'Escritura', title: 'Clúster PostgreSQL', metric: 'Transacciones ACID' },
            { id: 'replica', role: 'Lectura rápida', title: 'Índices & Réplicas', metric: 'Consultas en ms' },
            { id: 'snapshot', role: 'Resiliencia', title: 'Respaldo cifrado', metric: 'Recuperación puntual' },
          ],
          highlights: [
            'Modelado de relaciones claras y migraciones versionadas',
            'Índices compuestos y JSONB para búsquedas complejas',
            'Copias de seguridad automatizadas con cifrado en reposo',
          ],
        },
        {
          id: 'cloud',
          tabLabel: 'Cloud & Servidores',
          title: 'Despliegue continuo con seguridad y disponibilidad constante',
          summary:
            'Aprovisionamos contenedores, balanceadores de carga, certificados TLS y redes CDN para servir tus sitios y aplicaciones con estabilidad global.',
          accent: '#A7F3D0',
          nodes: [
            { id: 'ci', role: 'Compilación', title: 'Pipeline CI/CD', metric: 'Build verificado' },
            { id: 'containers', role: 'Cómputo', title: 'Contenedores Cloud', metric: 'Auto-escalado' },
            { id: 'edge', role: 'Distribución', title: 'Red Edge & SSL', metric: 'HTTP/3 + TLS 1.3' },
            { id: 'observe', role: 'Control', title: 'Monitoreo y alertas', metric: 'Trazabilidad real' },
          ],
          highlights: [
            'Despliegues sin tiempos de caída para tus usuarios',
            'Configuración segura de dominios, DNS y firewalls',
            'Escalado eficiente ajustado al consumo real',
          ],
        },
        {
          id: 'ai',
          tabLabel: 'Automatización IA',
          title: 'Flujos autónomos que conectan modelos de IA con tu operación',
          summary:
            'Integramos inteligencia artificial sobre tus datos reales para automatizar respuestas, generar resúmenes, extraer datos de documentos y disparar tareas.',
          accent: '#34D399',
          nodes: [
            { id: 'hook', role: 'Disparador', title: 'Webhooks & Correos', metric: 'Evento inmediato' },
            { id: 'context', role: 'Memoria', title: 'Búsqueda contextual', metric: 'Datos propios' },
            { id: 'llm', role: 'Razonamiento', title: 'Motor de IA', metric: 'Salida estructurada' },
            { id: 'sync', role: 'Resultado', title: 'Acción en sistemas', metric: 'CRM / BD / Alertas' },
          ],
          highlights: [
            'Validación estricta de salidas de IA antes de ejecutar cambios',
            'Ahorro de horas operativas en procesos repetitivos',
            'Integración directa con APIs, bases de datos y mensajería',
          ],
        },
      ],
    },
    android: {
      eyebrow: '03. Desarrollo móvil Android',
      heading: 'Aplicaciones Android nativas con foco en fluidez y detalle.',
      description:
        'No nos limitamos a envolver páginas web. Construimos aplicaciones Android reales que aprovechan el hardware del dispositivo, funcionan sin conexión y se sienten instantáneas en cada gesto.',
      imageCaption: 'Experiencia nativa diseñada para respuesta táctil inmediata',
      focusSimTitle: 'Simulador de enfoque nativo Android',
      focusSimHint: 'Haz clic en una colección',
      currentFocusLabel: 'Enfoque actual:',
      miniTiles: [
        { id: 't1', label: 'Aventura', accent: '#10B981', count: '14 títulos' },
        { id: 't2', label: 'Arcade', accent: '#34D399', count: '22 títulos' },
        { id: 't3', label: 'Estrategia', accent: '#34D399', count: '9 títulos' },
        { id: 't4', label: 'Favoritos', accent: '#A7F3D0', count: '11 títulos' },
      ],
      pillars: [
        {
          id: 'kotlin',
          title: 'Kotlin & Jetpack Compose',
          subtitle: 'Interfaces nativas declarativas con fluidez de 120 Hz',
          description:
            'Desarrollamos apps Android modernas usando arquitectura limpia (MVVM), corrutinas, animaciones nativas y diseño adaptado a teléfonos, tablets y consolas portátiles.',
          codeSnippet: 'val libraryState by viewModel.games.collectAsStateWithLifecycle()',
          metric: 'Kotlin 2.0 · Material 3',
        },
        {
          id: 'hardware',
          title: 'Rendimiento y soporte de mandos',
          subtitle: 'Navegación D-Pad, caché local y arranque instantáneo',
          description:
            'Optimizamos el manejo de memoria, carga diferida de carátulas, bases de datos locales con Room y navegación completa con controles Bluetooth o integrados.',
          codeSnippet: 'Modifier.onPreviewKeyEvent { handleGamepadFocus(it) }',
          metric: 'Room DB · Gamepad API',
        },
        {
          id: 'playstore',
          title: 'Publicación en Google Play',
          subtitle: 'Firmado seguro, optimización de APK/AAB y actualizaciones',
          description:
            'Acompañamos todo el ciclo de lanzamiento en Google Play Store: empaquetado App Bundle, cumplimiento de políticas, pruebas cerradas y despliegue estable.',
          codeSnippet: './gradlew bundleRelease --parallel --build-cache',
          metric: 'Play Console · AAB',
        },
      ],
    },
    projects: {
      eyebrow: '04. Proyectos destacados',
      heading: 'Productos reales en producción y en manos de usuarios.',
      subheading:
        'Desde aplicaciones nativas publicadas en Google Play hasta plataformas web institucionales diseñadas con precisión.',
      projectPrefix: 'Proyecto',
      techDetailsBtn: 'Ficha técnica',
      modalFeaturesTitle: 'Características clave',
      closeModalLabel: 'Cerrar detalles del proyecto',
      items: [
        {
          id: 'cos-launcher',
          index: '01',
          name: 'COS Launcher',
          category: 'Frontend y biblioteca de juegos para Android',
          availability: 'Disponible en Google Play Store · Página web oficial',
          shortDesc:
            'Frontend nativo tipo biblioteca diseñado para organizar, personalizar y lanzar tu colección de videojuegos en Android con estética de consola, soporte de mandos y su propia página web oficial.',
          fullDesc:
            'COS Launcher transforma smartphones, tablets y dispositivos portátiles Android en una consola organizada. Centraliza tus juegos instalados en una biblioteca visual rápida con carátulas, categorías personalizadas, soporte completo para controles físicos y una experiencia fluida publicada oficialmente en Google Play Store junto con su portal web.',
          image: '/src/assets/images/cos_launcher_showcase_1797950217621.jpg',
          imageAlt: 'COS Launcher ejecutándose en un dispositivo Android con biblioteca visual de juegos',
          stack: 'Android · Kotlin · Interfaz tipo consola · Google Play Store · Sitio Web',
          highlights: [
            'Organización inteligente de biblioteca de juegos en Android con vista visual limpia',
            'Publicado y disponible directamente en Google Play Store',
            'Página web oficial dedicada para presentación, novedades y soporte',
            'Navegación fluida optimizada tanto para pantalla táctil como para mandos',
          ],
          links: [
            {
              label: 'Google Play Store',
              href: 'https://play.google.com/store/search?q=COS%20Launcher&c=apps',
              primary: true,
              kind: 'playstore',
            },
            {
              label: 'Sitio web de COS Launcher',
              href: '#contacto',
              kind: 'web',
            },
          ],
        },
        {
          id: 'centro-japon-occidente',
          index: '02',
          name: 'Centro Japón Occidente',
          category: 'Plataforma web institucional · centrojaponoccidente.org',
          availability: 'En producción · Sitio web oficial',
          shortDesc:
            'Diseño y desarrollo web para centrojaponoccidente.org. Una plataforma clara, rápida y adaptable construida para proyectar la identidad cultural, programas y actividades de la institución.',
          fullDesc:
            'Sitio web oficial de Centro Japón Occidente (centrojaponoccidente.org), diseñado con equilibrio editorial, arquitectura web optimizada para velocidad de carga, compatibilidad móvil total y estructura clara para informar a la comunidad sobre eventos, formación y cultura japonesa.',
          image: '/src/assets/images/centro_japon_web_1797950210581.jpg',
          imageAlt: 'Sitio web oficial centrojaponoccidente.org mostrado en un portátil moderno',
          stack: 'Desarrollo Web · Diseño Editorial · SEO Técnico · Hosting Cloud',
          highlights: [
            'Presencia digital oficial bajo el dominio centrojaponoccidente.org',
            'Arquitectura optimizada para carga rápida en móviles y escritorio',
            'Diseño limpio, legible y respetuoso con la identidad cultural del centro',
            'Despliegue seguro con certificado SSL y mantenimiento continuo',
          ],
          links: [
            {
              label: 'Visitar centrojaponoccidente.org',
              href: 'https://centrojaponoccidente.org',
              primary: true,
              kind: 'web',
            },
          ],
        },
      ],
    },
    contact: {
      eyebrow: '05. Contacto directo',
      heading: 'Construyamos tu próximo software, app o automatización.',
      description:
        'Cuéntanos qué necesitas desarrollar, migrar o automatizar. Respondemos con una propuesta técnica clara y sin rodeos.',
      officialEmailLabel: 'Correo electrónico oficial',
      copyBtn: 'Copiar correo',
      copiedBtn: 'Correo copiado',
      writeNowBtn: 'Escribir ahora',
      capabilitiesLine:
        'Software a medida · Bases de datos · Servidores Cloud · Desarrollo Android · Sitios Web · Integración con IA',
      topicPrompt: '¿Qué área quieres impulsar?',
      topics: ['Software a medida', 'App Android', 'Sitio Web', 'Base de Datos / Cloud', 'Automatización IA'],
      nameLabel: 'Nombre o empresa',
      namePlaceholder: 'Tu nombre',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@correo.com',
      messageLabel: 'Detalles del proyecto',
      messagePlaceholder:
        'Cuéntanos qué aplicación, plataforma, base de datos o automatización tienes en mente...',
      destinationLabel: 'Destino:',
      submitBtn: 'Preparar mensaje',
      errors: {
        name: 'Por favor ingresa tu nombre o empresa.',
        email: 'Ingresa un correo electrónico válido.',
        message: 'Cuéntanos un poco más sobre tu proyecto (mínimo 10 caracteres).',
      },
      success: {
        title: 'Resumen listo para enviar a KoraBase',
        thanksPrefix: 'Gracias,',
        bodyMiddle: 'Hemos preparado los detalles de tu solicitud sobre',
        bodyEnd: 'Haz clic abajo para enviarlo directamente a',
        openMailBtn: 'Abrir correo y enviar',
        resetBtn: 'Redactar otra consulta',
        mailSubjectPrefix: '[KoraBase] Consulta sobre',
        mailGreeting: 'Hola KoraBase,',
        mailFallbackSender: 'un cliente interesado',
        mailInterestLabel: 'Servicio de interés:',
      },
      footer: {
        tagline: 'Innova y automatiza · Software, Bases de Datos, Cloud, Android e IA',
        copyright: 'Todos los derechos reservados.',
        contactLabel: 'Contacto:',
      },
    },
  },

  fr: {
    metaTitle: 'KoraBase — Innovez et Automatisez | Logiciels, Cloud, Android & IA',
    nav: {
      home: 'Accueil',
      services: 'Services',
      architecture: 'Architecture',
      android: 'Android',
      projects: 'Projets',
      cta: 'Contact',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      selectLanguage: 'Choisir la langue',
      exploreSection: 'Ouvrir la page',
    },
    hero: {
      eyebrow: 'Ingénierie logicielle · Cloud · Intelligence artificielle',
      headlineBefore: 'Innovez, concevez et ',
      headlineAccent: 'automatisez',
      headlineAfter: ' votre écosystème numérique.',
      description:
        'Chez KoraBase, nous concevons des logiciels sur mesure, des bases de données fiables, des serveurs cloud, des sites web modernes, des applications Android natives et des flux IA prêts pour la production.',
      primaryCta: 'Démarrer un projet',
      secondaryCta: 'Voir les projets',
      specs: [
        { title: 'Full-Stack', subtitle: 'Web, API et Cloud' },
        { title: 'Android', subtitle: 'Kotlin et Play Store' },
        { title: 'IA & Données', subtitle: 'Flux automatisés' },
      ],
      ide: {
        workspaceLabel: 'korabase-workspace — Building software',
        audioOn: 'Audio',
        audioOff: 'Muet',
        audioToggleOnTitle: 'Couper les sons de l’interface',
        audioToggleOffTitle: 'Activer les sons de l’interface',
        replayTitle: 'Relancer la séquence',
        activeEnvLabel: 'Environnement actif',
        stagesLabel: 'étapes',
        buildingTitle: 'Building software',
        readyTitle: 'Logiciel prêt et déployé',
        readySubtitle: 'Code, base de données, serveurs et Cloud Deploy validés',
        verifying: 'Vérification...',
        inProgress: 'En cours',
        queued: 'En attente',
        footerCompleted: '✓ Cloud Deploy terminé — Plateforme active en production',
        footerRunning: 'Exécution du pipeline automatisé KoraBase...',
        totalTime: '3.92s total',
        deploySuccessful: 'Deploy: Successful',
        steps: [
          {
            id: 'code',
            folder: 'src',
            file: 'core.module',
            typedText: 'Création du code source et compilation...',
            subtitle: 'Building software · Logique centrale & APIs',
            statusDone: 'Successful',
            accentHex: '#10B981',
            icon: 'code',
          },
          {
            id: 'database',
            folder: 'database',
            file: 'cluster.db',
            typedText: 'Montage de la base de données et schémas...',
            subtitle: 'Provisionnement BD · Indexation rapide',
            statusDone: 'Successful',
            accentHex: '#34D399',
            icon: 'db',
          },
          {
            id: 'servers',
            folder: 'infra',
            file: 'servers.net',
            typedText: 'Configuration des serveurs et sécurité TLS...',
            subtitle: 'Orchestration cloud · Nœuds actifs',
            statusDone: 'Successful',
            accentHex: '#A7F3D0',
            icon: 'server',
          },
          {
            id: 'deploy',
            folder: 'cloud',
            file: 'web.deploy',
            typedText: 'Exécution du Cloud Deploy et mise en ligne...',
            subtitle: 'Cloud deploy · Actif en production',
            statusDone: 'Successful',
            accentHex: '#34D399',
            icon: 'cloud',
          },
        ],
      },
      ribbon: [
        'Développement Logiciel',
        'Bases de Données',
        'Cloud & Serveurs',
        'Sites Web Performants',
        'Automatisations',
        'Intégration IA',
        'Développement Mobile Android',
        'Architecture API',
      ],
    },
    services: {
      eyebrow: '01. Services et expertises',
      heading: 'Des solutions pensées pour la vitesse et la précision.',
      description:
        'Chaque projet réunit ingénierie logicielle soignée, bases de données structurées, déploiement cloud et automatisation intelligente adaptée à votre activité.',
      software: {
        title: 'Développement logiciel et applications sur mesure',
        description:
          'Nous créons des plateformes web, outils internes, tableaux de bord et applications conçus pour évoluer sans dette technique.',
        node1Label: '01. Frontend',
        node1Title: 'React & Android',
        node2Label: '02. Core API',
        node2Title: 'Services & Auth',
      },
      ai: {
        title: 'Intégration d’Intelligence Artificielle',
        description:
          'Nous connectons des modèles d’IA directement à vos données pour analyser des documents, répondre aux requêtes, classer les informations et accélérer vos décisions.',
        rows: [
          ['Entrée structurée', 'JSON / Docs'],
          ['Inférence contextuelle', 'Validée'],
          ['Exécution d’actions', 'Temps réel'],
        ],
      },
      database: {
        title: 'Bases de données et ingénierie des données',
        description:
          'Modélisation relationnelle et NoSQL, optimisation des requêtes, indexation rapide, migrations sécurisées et sauvegardes automatiques.',
        badges: [
          { code: 'ACID', label: 'Intégrité' },
          { code: 'Index', label: 'Faible latence' },
          { code: 'Backup', label: 'Continu' },
        ],
      },
      cloud: {
        title: 'Infrastructure cloud, serveurs et sites web',
        description:
          'Nous déployons des serveurs haute disponibilité, certificats SSL, pipelines continus et sites web modernes au chargement instantané.',
        regions: [
          { id: 'latam', name: 'Amérique latine', latency: '24 ms', route: 'Edge Proxy + Cache' },
          { id: 'us', name: 'Amérique du Nord', latency: '18 ms', route: 'Cluster Principal' },
          { id: 'eu', name: 'Europe', latency: '31 ms', route: 'Réplica + CDN' },
        ],
      },
      automation: {
        title: 'Automatisations connectées de bout en bout',
        description:
          'Éliminez les tâches répétitives en reliant formulaires, bases de données, webhooks, outils externes et IA dans des flux fiables et traçables.',
        runBtn: 'Simuler l’automatisation',
        runningBtn: 'Exécution...',
        stepPrefix: 'Étape',
        nodes: [
          { id: 'trigger', label: 'Événement / Webhook', detail: 'Donnée entrante reçue' },
          { id: 'ai', label: 'Traitement IA', detail: 'Classification & contexte' },
          { id: 'db', label: 'Base de données', detail: 'Écriture transactionnelle' },
          { id: 'action', label: 'Action automatique', detail: 'Synchro & alerte' },
        ],
      },
    },
    engineering: {
      eyebrow: '02. Ingénierie en mouvement',
      heading: 'Du code au serveur : une architecture vivante à chaque couche.',
      modes: [
        {
          id: 'software',
          tabLabel: 'Logiciel & Web',
          title: 'Architecture modulaire conçue pour durer',
          summary:
            'Nous séparons logique métier, interfaces réactives et contrats de données pour faire évoluer votre produit rapidement en toute sécurité.',
          accent: '#10B981',
          nodes: [
            { id: 'client', role: 'Interface', title: 'Client Web / Mobile', metric: '60–120 FPS' },
            { id: 'gateway', role: 'Orchestration', title: 'API Gateway & Auth', metric: 'REST / GraphQL' },
            { id: 'domain', role: 'Cœur métier', title: 'Services de domaine', metric: 'Typage strict' },
            { id: 'cache', role: 'Accélération', title: 'Cache mémoire', metric: '< 15 ms réponse' },
          ],
          highlights: [
            'Interfaces réactives avec micro-animations fluides',
            'APIs documentées prêtes pour vos intégrations',
            'Validation automatisée avant chaque mise en production',
          ],
        },
        {
          id: 'database',
          tabLabel: 'Bases de données',
          title: 'Des données intègres, indexées et évolutives',
          summary:
            'Schémas relationnels et NoSQL optimisés, réplication et sauvegardes automatisées pour garantir la fiabilité de vos opérations.',
          accent: '#34D399',
          nodes: [
            { id: 'ingest', role: 'Validation', title: 'Schémas & contrats', metric: 'Zéro corruption' },
            { id: 'primary', role: 'Écriture', title: 'Cluster PostgreSQL', metric: 'Transactions ACID' },
            { id: 'replica', role: 'Lecture rapide', title: 'Index & Réplicas', metric: 'Requêtes en ms' },
            { id: 'snapshot', role: 'Résilience', title: 'Sauvegarde chiffrée', metric: 'Restauration précise' },
          ],
          highlights: [
            'Modélisation relationnelle claire et migrations versionnées',
            'Index composés et JSONB pour recherches complexes',
            'Sauvegardes automatiques chiffrées au repos',
          ],
        },
        {
          id: 'cloud',
          tabLabel: 'Cloud & Serveurs',
          title: 'Déploiement continu avec sécurité et haute disponibilité',
          summary:
            'Conteneurs, répartiteurs de charge, certificats TLS et réseau CDN pour servir vos plateformes avec stabilité à l’échelle mondiale.',
          accent: '#A7F3D0',
          nodes: [
            { id: 'ci', role: 'Compilation', title: 'Pipeline CI/CD', metric: 'Build vérifié' },
            { id: 'containers', role: 'Calcul', title: 'Conteneurs Cloud', metric: 'Auto-scaling' },
            { id: 'edge', role: 'Diffusion', title: 'Réseau Edge & SSL', metric: 'HTTP/3 + TLS 1.3' },
            { id: 'observe', role: 'Suivi', title: 'Monitoring & alertes', metric: 'Visibilité réelle' },
          ],
          highlights: [
            'Mises en ligne sans interruption de service',
            'Configuration sécurisée des domaines, DNS et pare-feux',
            'Dimensionnement ajusté à la charge réelle',
          ],
        },
        {
          id: 'ai',
          tabLabel: 'Automatisation IA',
          title: 'Flux autonomes reliant l’IA à vos opérations',
          summary:
            'Intégration de modèles d’IA sur vos propres données pour automatiser les réponses, résumer des dossiers et déclencher des actions métier.',
          accent: '#34D399',
          nodes: [
            { id: 'hook', role: 'Déclencheur', title: 'Webhooks & E-mails', metric: 'Événement immédiat' },
            { id: 'context', role: 'Mémoire', title: 'Recherche contextuelle', metric: 'Données privées' },
            { id: 'llm', role: 'Raisonnement', title: 'Moteur IA', metric: 'Sortie structurée' },
            { id: 'sync', role: 'Résultat', title: 'Action système', metric: 'CRM / BD / Alertes' },
          ],
          highlights: [
            'Validation stricte des sorties IA avant chaque exécution',
            'Gain de temps significatif sur les tâches répétitives',
            'Connexion directe aux APIs, bases de données et messageries',
          ],
        },
      ],
    },
    android: {
      eyebrow: '03. Développement mobile Android',
      heading: 'Applications Android natives conçues pour la fluidité.',
      description:
        'Nous concevons de véritables applications Android natives qui tirent parti du matériel, fonctionnent hors ligne et répondent instantanément au tactile comme aux manettes.',
      imageCaption: 'Expérience native conçue pour une réactivité tactile immédiate',
      focusSimTitle: 'Simulateur de focus natif Android',
      focusSimHint: 'Cliquez sur une collection',
      currentFocusLabel: 'Focus actif :',
      miniTiles: [
        { id: 't1', label: 'Aventure', accent: '#10B981', count: '14 titres' },
        { id: 't2', label: 'Arcade', accent: '#34D399', count: '22 titres' },
        { id: 't3', label: 'Stratégie', accent: '#34D399', count: '9 titres' },
        { id: 't4', label: 'Favoris', accent: '#A7F3D0', count: '11 titres' },
      ],
      pillars: [
        {
          id: 'kotlin',
          title: 'Kotlin & Jetpack Compose',
          subtitle: 'Interfaces natives déclaratives fluides à 120 Hz',
          description:
            'Applications Android modernes en architecture propre (MVVM), coroutines, animations natives et mise en page adaptée aux smartphones, tablettes et consoles portables.',
          codeSnippet: 'val libraryState by viewModel.games.collectAsStateWithLifecycle()',
          metric: 'Kotlin 2.0 · Material 3',
        },
        {
          id: 'hardware',
          title: 'Performance et support manettes',
          subtitle: 'Navigation D-Pad, cache local et démarrage instantané',
          description:
            'Optimisation mémoire, chargement fluide des jaquettes, stockage local Room et prise en charge complète des manettes Bluetooth ou intégrées.',
          codeSnippet: 'Modifier.onPreviewKeyEvent { handleGamepadFocus(it) }',
          metric: 'Room DB · Gamepad API',
        },
        {
          id: 'playstore',
          title: 'Publication sur Google Play',
          subtitle: 'Signature sécurisée, App Bundle et mises à jour stables',
          description:
            'Gestion complète du cycle de publication sur Google Play Store : packaging AAB, conformité, tests fermés et déploiement fiable.',
          codeSnippet: './gradlew bundleRelease --parallel --build-cache',
          metric: 'Play Console · AAB',
        },
      ],
    },
    projects: {
      eyebrow: '04. Projets phares',
      heading: 'Des produits réels en production et utilisés au quotidien.',
      subheading:
        'Des applications Android publiées sur le Google Play Store aux plateformes web institutionnelles conçues avec soin.',
      projectPrefix: 'Projet',
      techDetailsBtn: 'Fiche technique',
      modalFeaturesTitle: 'Points clés',
      closeModalLabel: 'Fermer les détails du projet',
      items: [
        {
          id: 'cos-launcher',
          index: '01',
          name: 'COS Launcher',
          category: 'Frontend bibliothèque de jeux pour Android',
          availability: 'Disponible sur Google Play Store · Site web officiel',
          shortDesc:
            'Frontend natif en bibliothèque conçu pour organiser, personnaliser et lancer vos jeux sur Android avec une interface console, support manette et site web officiel dédié.',
          fullDesc:
            'COS Launcher transforme smartphones, tablettes et consoles portables Android en une bibliothèque de jeux élégante et rapide. Gestion visuelle des jaquettes, catégories personnalisées, prise en charge complète des manettes et publication officielle sur Google Play Store avec son site dédié.',
          image: '/src/assets/images/cos_launcher_showcase_1797950217621.jpg',
          imageAlt: 'COS Launcher sur une console portable Android affichant une bibliothèque de jeux',
          stack: 'Android · Kotlin · Interface console · Google Play Store · Site Web',
          highlights: [
            'Bibliothèque visuelle fluide pour organiser vos jeux sur Android',
            'Publié et disponible officiellement sur Google Play Store',
            'Site web officiel dédié pour présentation, nouveautés et support',
            'Navigation fluide pensée pour le tactile et les manettes physiques',
          ],
          links: [
            {
              label: 'Google Play Store',
              href: 'https://play.google.com/store/search?q=COS%20Launcher&c=apps',
              primary: true,
              kind: 'playstore',
            },
            {
              label: 'Site web COS Launcher',
              href: '#contacto',
              kind: 'web',
            },
          ],
        },
        {
          id: 'centro-japon-occidente',
          index: '02',
          name: 'Centro Japón Occidente',
          category: 'Plateforme web institutionnelle · centrojaponoccidente.org',
          availability: 'En production · Site web officiel',
          shortDesc:
            'Conception et développement du site centrojaponoccidente.org. Une plateforme rapide, claire et adaptative dédiée à la culture japonaise, aux programmes et aux activités du centre.',
          fullDesc:
            'Site web officiel de Centro Japón Occidente (centrojaponoccidente.org), conçu avec sobriété éditoriale, temps de chargement rapides sur mobile et ordinateur, et architecture claire pour informer la communauté sur les événements et programmes culturels.',
          image: '/src/assets/images/centro_japon_web_1797950210581.jpg',
          imageAlt: 'Site officiel centrojaponoccidente.org affiché sur un ordinateur portable',
          stack: 'Développement Web · Design Éditorial · SEO Technique · Cloud',
          highlights: [
            'Présence numérique officielle sur centrojaponoccidente.org',
            'Architecture web rapide sur mobile comme sur ordinateur',
            'Design épuré et fidèle à l’identité culturelle de l’institution',
            'Déploiement SSL sécurisé et maintenance cloud continue',
          ],
          links: [
            {
              label: 'Visiter centrojaponoccidente.org',
              href: 'https://centrojaponoccidente.org',
              primary: true,
              kind: 'web',
            },
          ],
        },
      ],
    },
    contact: {
      eyebrow: '05. Contact direct',
      heading: 'Construisons votre prochain logiciel, application ou automatisation.',
      description:
        'Expliquez-nous votre besoin en développement, infrastructure ou automatisation. Nous répondons avec une proposition technique claire.',
      officialEmailLabel: 'Adresse e-mail officielle',
      copyBtn: 'Copier l’e-mail',
      copiedBtn: 'E-mail copié',
      writeNowBtn: 'Écrire maintenant',
      capabilitiesLine:
        'Logiciels sur mesure · Bases de données · Serveurs Cloud · Apps Android · Sites Web · Intégration IA',
      topicPrompt: 'Quel projet souhaitez-vous lancer ?',
      topics: ['Logiciel sur mesure', 'App Android', 'Site Web', 'Base de données / Cloud', 'Automatisation IA'],
      nameLabel: 'Nom ou entreprise',
      namePlaceholder: 'Votre nom',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'vous@entreprise.com',
      messageLabel: 'Détails du projet',
      messagePlaceholder:
        'Décrivez l’application, la plateforme web, la base de données ou l’automatisation souhaitée...',
      destinationLabel: 'Destinataire :',
      submitBtn: 'Préparer le message',
      errors: {
        name: 'Veuillez indiquer votre nom ou entreprise.',
        email: 'Veuillez saisir une adresse e-mail valide.',
        message: 'Décrivez brièvement votre projet (10 caractères minimum).',
      },
      success: {
        title: 'Résumé prêt à envoyer à KoraBase',
        thanksPrefix: 'Merci,',
        bodyMiddle: 'Nous avons préparé votre demande concernant',
        bodyEnd: 'Cliquez ci-dessous pour l’envoyer directement à',
        openMailBtn: 'Ouvrir l’e-mail et envoyer',
        resetBtn: 'Rédiger un autre message',
        mailSubjectPrefix: '[KoraBase] Demande concernant',
        mailGreeting: 'Bonjour KoraBase,',
        mailFallbackSender: 'un client intéressé',
        mailInterestLabel: 'Service souhaité :',
      },
      footer: {
        tagline: 'Innovez et automatisez · Logiciels, Bases de données, Cloud, Android & IA',
        copyright: 'Tous droits réservés.',
        contactLabel: 'Contact :',
      },
    },
  },

  pt: {
    metaTitle: 'KoraBase — Inove e Automatize | Software, Cloud, Android & IA',
    nav: {
      home: 'Início',
      services: 'Serviços',
      architecture: 'Arquitetura',
      android: 'Android',
      projects: 'Projetos',
      cta: 'Contato',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      selectLanguage: 'Selecionar idioma',
      exploreSection: 'Abrir página',
    },
    hero: {
      eyebrow: 'Engenharia de software · Cloud · Inteligência artificial',
      headlineBefore: 'Inove, construa e ',
      headlineAccent: 'automatize',
      headlineAfter: ' seu ecossistema digital.',
      description:
        'Na KoraBase projetamos e desenvolvemos software sob medida, bancos de dados sólidos, servidores em nuvem, sites modernos, aplicativos Android nativos e fluxos com inteligência artificial prontos para produção.',
      primaryCta: 'Iniciar projeto',
      secondaryCta: 'Ver projetos',
      specs: [
        { title: 'Full-Stack', subtitle: 'Web, APIs e Cloud' },
        { title: 'Android', subtitle: 'Kotlin e Play Store' },
        { title: 'IA & Dados', subtitle: 'Fluxos automatizados' },
      ],
      ide: {
        workspaceLabel: 'korabase-workspace — Building software',
        audioOn: 'Áudio',
        audioOff: 'Mudo',
        audioToggleOnTitle: 'Silenciar sons da interface',
        audioToggleOffTitle: 'Ativar sons da interface',
        replayTitle: 'Repetir sequência de build',
        activeEnvLabel: 'Ambiente ativo',
        stagesLabel: 'etapas',
        buildingTitle: 'Building software',
        readyTitle: 'Software pronto e publicado',
        readySubtitle: 'Código, banco de dados, servidores e Cloud Deploy aprovados',
        verifying: 'Verificando...',
        inProgress: 'Em andamento',
        queued: 'Na fila',
        footerCompleted: '✓ Cloud Deploy concluído — Plataforma ativa em produção',
        footerRunning: 'Executando pipeline automatizado da KoraBase...',
        totalTime: '3.92s total',
        deploySuccessful: 'Deploy: Successful',
        steps: [
          {
            id: 'code',
            folder: 'src',
            file: 'core.module',
            typedText: 'Criando código-fonte e compilando módulos...',
            subtitle: 'Building software · Lógica central & APIs',
            statusDone: 'Successful',
            accentHex: '#10B981',
            icon: 'code',
          },
          {
            id: 'database',
            folder: 'database',
            file: 'cluster.db',
            typedText: 'Montando banco de dados e esquemas...',
            subtitle: 'Provisionamento de dados · Índices rápidos',
            statusDone: 'Successful',
            accentHex: '#34D399',
            icon: 'db',
          },
          {
            id: 'servers',
            folder: 'infra',
            file: 'servers.net',
            typedText: 'Configurando servidores e segurança TLS...',
            subtitle: 'Orquestração de servidores · Nós online',
            statusDone: 'Successful',
            accentHex: '#A7F3D0',
            icon: 'server',
          },
          {
            id: 'deploy',
            folder: 'cloud',
            file: 'web.deploy',
            typedText: 'Executando Cloud Deploy e publicando web...',
            subtitle: 'Cloud deploy · Online em produção',
            statusDone: 'Successful',
            accentHex: '#34D399',
            icon: 'cloud',
          },
        ],
      },
      ribbon: [
        'Desenvolvimento de Software',
        'Bancos de Dados',
        'Cloud & Servidores',
        'Sites de Alta Performance',
        'Automações',
        'Integração com IA',
        'Desenvolvimento Mobile Android',
        'Arquitetura de APIs',
      ],
    },
    services: {
      eyebrow: '01. Serviços e capacidades',
      heading: 'Soluções projetadas para operar com velocidade e precisão.',
      description:
        'Cada projeto combina engenharia de software limpa, bancos de dados estruturados, nuvem confiável e automação inteligente adaptada ao seu negócio.',
      software: {
        title: 'Desenvolvimento de software e aplicativos sob medida',
        description:
          'Construímos plataformas web, sistemas internos, painéis e aplicativos feitos para escalar sem dívida técnica.',
        node1Label: '01. Frontend',
        node1Title: 'React & Android',
        node2Label: '02. Core API',
        node2Title: 'Serviços & Auth',
      },
      ai: {
        title: 'Integração com Inteligência Artificial',
        description:
          'Conectamos modelos de IA diretamente aos seus bancos de dados e processos para analisar documentos, responder dúvidas e acelerar decisões.',
        rows: [
          ['Entrada estruturada', 'JSON / Docs'],
          ['Inferência contextual', 'Validada'],
          ['Execução de ações', 'Tempo real'],
        ],
      },
      database: {
        title: 'Bancos de dados e engenharia de dados',
        description:
          'Modelagem relacional e documental, otimização de consultas, índices de alta velocidade, migrações seguras e backups automáticos.',
        badges: [
          { code: 'ACID', label: 'Integridade' },
          { code: 'Índices', label: 'Baixa latência' },
          { code: 'Backup', label: 'Contínuo' },
        ],
      },
      cloud: {
        title: 'Infraestrutura cloud, servidores e sites',
        description:
          'Provisionamos servidores de alta disponibilidade, certificados SSL, entregas contínuas e sites modernos que carregam em milissegundos.',
        regions: [
          { id: 'latam', name: 'América Latina', latency: '24 ms', route: 'Edge Proxy + Cache' },
          { id: 'us', name: 'América do Norte', latency: '18 ms', route: 'Cluster Principal' },
          { id: 'eu', name: 'Europa', latency: '31 ms', route: 'Réplica + CDN' },
        ],
      },
      automation: {
        title: 'Automações conectadas de ponta a ponta',
        description:
          'Eliminamos tarefas manuais conectando formulários, bancos de dados, webhooks, sistemas externos e IA em fluxos auditáveis.',
        runBtn: 'Simular automação',
        runningBtn: 'Executando fluxo...',
        stepPrefix: 'Etapa',
        nodes: [
          { id: 'trigger', label: 'Evento / Webhook', detail: 'Novo registro recebido' },
          { id: 'ai', label: 'Processamento IA', detail: 'Classificação e contexto' },
          { id: 'db', label: 'Banco de dados', detail: 'Gravação transacional' },
          { id: 'action', label: 'Ação automática', detail: 'Sincronização e aviso' },
        ],
      },
    },
    engineering: {
      eyebrow: '02. Engenharia em movimento',
      heading: 'Do código ao servidor: arquitetura viva em cada camada.',
      modes: [
        {
          id: 'software',
          tabLabel: 'Software & Web',
          title: 'Arquitetura modular focada em velocidade e manutenção',
          summary:
            'Separamos lógica de negócio, interfaces reativas e contratos de dados para que seu produto evolua rápido com estabilidade.',
          accent: '#10B981',
          nodes: [
            { id: 'client', role: 'Camada visual', title: 'Cliente Web / App', metric: '60–120 FPS' },
            { id: 'gateway', role: 'Orquestração', title: 'API Gateway & Auth', metric: 'REST / GraphQL' },
            { id: 'domain', role: 'Lógica central', title: 'Serviços de domínio', metric: 'Tipagem estrita' },
            { id: 'cache', role: 'Aceleração', title: 'Cache em memória', metric: '< 15 ms resposta' },
          ],
          highlights: [
            'Interfaces reativas com micro-animações fluidas',
            'APIs documentadas prontas para integrações externas',
            'Validação automatizada antes de cada lançamento',
          ],
        },
        {
          id: 'database',
          tabLabel: 'Bancos de Dados',
          title: 'Dados íntegros, indexados e prontos para escalar',
          summary:
            'Esquemas relacionais e NoSQL otimizados com replicação e backups automáticos para manter sua operação consistente.',
          accent: '#34D399',
          nodes: [
            { id: 'ingest', role: 'Validação', title: 'Esquemas e contratos', metric: 'Zero corrupção' },
            { id: 'primary', role: 'Escrita', title: 'Cluster PostgreSQL', metric: 'Transações ACID' },
            { id: 'replica', role: 'Leitura rápida', title: 'Índices & Réplicas', metric: 'Consultas em ms' },
            { id: 'snapshot', role: 'Resiliência', title: 'Backup criptografado', metric: 'Recuperação pontual' },
          ],
          highlights: [
            'Modelagem clara com migrações versionadas',
            'Índices compostos e JSONB para buscas complexas',
            'Cópias de segurança automáticas com criptografia',
          ],
        },
        {
          id: 'cloud',
          tabLabel: 'Cloud & Servidores',
          title: 'Entrega contínua com segurança e disponibilidade constante',
          summary:
            'Contêineres, balanceadores de carga, TLS e redes CDN para servir seus sites e apps com estabilidade global.',
          accent: '#A7F3D0',
          nodes: [
            { id: 'ci', role: 'Compilação', title: 'Pipeline CI/CD', metric: 'Build verificado' },
            { id: 'containers', role: 'Computação', title: 'Contêineres Cloud', metric: 'Auto-escala' },
            { id: 'edge', role: 'Distribuição', title: 'Rede Edge & SSL', metric: 'HTTP/3 + TLS 1.3' },
            { id: 'observe', role: 'Controle', title: 'Monitoramento', metric: 'Visibilidade real' },
          ],
          highlights: [
            'Atualizações sem tempo de inatividade',
            'Configuração segura de domínios, DNS e firewalls',
            'Escala eficiente alinhada ao uso real',
          ],
        },
        {
          id: 'ai',
          tabLabel: 'Automação IA',
          title: 'Fluxos autônomos conectando IA à sua operação',
          summary:
            'Modelos de IA integrados aos seus dados reais para automatizar respostas, resumir documentos e disparar tarefas.',
          accent: '#34D399',
          nodes: [
            { id: 'hook', role: 'Gatilho', title: 'Webhooks & E-mails', metric: 'Evento imediato' },
            { id: 'context', role: 'Memória', title: 'Busca contextual', metric: 'Dados próprios' },
            { id: 'llm', role: 'Raciocínio', title: 'Motor de IA', metric: 'Saída estruturada' },
            { id: 'sync', role: 'Resultado', title: 'Ação em sistemas', metric: 'CRM / BD / Alertas' },
          ],
          highlights: [
            'Validação rigorosa das saídas de IA antes de agir',
            'Economia real de horas em processos repetitivos',
            'Integração direta com APIs, bancos de dados e alertas',
          ],
        },
      ],
    },
    android: {
      eyebrow: '03. Desenvolvimento mobile Android',
      heading: 'Aplicativos Android nativos feitos para fluidez e precisão.',
      description:
        'Não apenas empacotamos sites. Desenvolvemos apps Android nativos que aproveitam o hardware, funcionam offline e respondem instantaneamente ao toque e a controles.',
      imageCaption: 'Experiência nativa criada para resposta tátil imediata',
      focusSimTitle: 'Simulador de foco nativo Android',
      focusSimHint: 'Clique em uma coleção',
      currentFocusLabel: 'Foco atual:',
      miniTiles: [
        { id: 't1', label: 'Aventura', accent: '#10B981', count: '14 títulos' },
        { id: 't2', label: 'Arcade', accent: '#34D399', count: '22 títulos' },
        { id: 't3', label: 'Estratégia', accent: '#34D399', count: '9 títulos' },
        { id: 't4', label: 'Favoritos', accent: '#A7F3D0', count: '11 títulos' },
      ],
      pillars: [
        {
          id: 'kotlin',
          title: 'Kotlin & Jetpack Compose',
          subtitle: 'Interfaces nativas declarativas com fluidez de 120 Hz',
          description:
            'Apps Android modernos com arquitetura limpa (MVVM), coroutines, animações nativas e layout adaptado para smartphones, tablets e consoles portáteis.',
          codeSnippet: 'val libraryState by viewModel.games.collectAsStateWithLifecycle()',
          metric: 'Kotlin 2.0 · Material 3',
        },
        {
          id: 'hardware',
          title: 'Desempenho e suporte a controles',
          subtitle: 'Navegação D-Pad, cache local e abertura instantânea',
          description:
            'Otimização de memória, carregamento suave de capas, banco local Room e suporte total a controles Bluetooth ou integrados.',
          codeSnippet: 'Modifier.onPreviewKeyEvent { handleGamepadFocus(it) }',
          metric: 'Room DB · Gamepad API',
        },
        {
          id: 'playstore',
          title: 'Publicação na Google Play',
          subtitle: 'Assinatura segura, App Bundle e atualizações contínuas',
          description:
            'Conduzimos todo o lançamento na Google Play Store: pacote AAB, conformidade com políticas, testes fechados e entrega estável.',
          codeSnippet: './gradlew bundleRelease --parallel --build-cache',
          metric: 'Play Console · AAB',
        },
      ],
    },
    projects: {
      eyebrow: '04. Projetos em destaque',
      heading: 'Produtos reais em produção e nas mãos dos usuários.',
      subheading:
        'De aplicativos nativos publicados na Google Play Store a plataformas web institucionais construídas com cuidado.',
      projectPrefix: 'Projeto',
      techDetailsBtn: 'Ficha técnica',
      modalFeaturesTitle: 'Principais recursos',
      closeModalLabel: 'Fechar detalhes do projeto',
      items: [
        {
          id: 'cos-launcher',
          index: '01',
          name: 'COS Launcher',
          category: 'Frontend biblioteca de jogos para Android',
          availability: 'Disponível na Google Play Store · Site oficial',
          shortDesc:
            'Frontend nativo estilo biblioteca criado para organizar, personalizar e iniciar sua coleção de jogos no Android com visual de console, suporte a controles e site oficial próprio.',
          fullDesc:
            'COS Launcher transforma smartphones, tablets e portáteis Android em uma biblioteca de jogos organizada e rápida. Centraliza títulos com capas, categorias personalizadas, suporte completo a controles físicos e publicação oficial na Google Play Store junto com seu site.',
          image: '/src/assets/images/cos_launcher_showcase_1797950217621.jpg',
          imageAlt: 'COS Launcher rodando em um console portátil Android com biblioteca de jogos',
          stack: 'Android · Kotlin · Interface de console · Google Play Store · Site Web',
          highlights: [
            'Organização visual limpa para bibliotecas de jogos no Android',
            'Publicado e disponível oficialmente na Google Play Store',
            'Site oficial dedicado para apresentação, novidades e suporte',
            'Navegação fluida otimizada para toque e controles físicos',
          ],
          links: [
            {
              label: 'Google Play Store',
              href: 'https://play.google.com/store/search?q=COS%20Launcher&c=apps',
              primary: true,
              kind: 'playstore',
            },
            {
              label: 'Site do COS Launcher',
              href: '#contacto',
              kind: 'web',
            },
          ],
        },
        {
          id: 'centro-japon-occidente',
          index: '02',
          name: 'Centro Japón Occidente',
          category: 'Plataforma web institucional · centrojaponoccidente.org',
          availability: 'Em produção · Site oficial',
          shortDesc:
            'Design e desenvolvimento web para centrojaponoccidente.org. Uma plataforma rápida, clara e responsiva feita para apresentar a identidade cultural, cursos e eventos da instituição.',
          fullDesc:
            'Site oficial do Centro Japón Occidente (centrojaponoccidente.org), projetado com clareza editorial, carregamento veloz em dispositivos móveis e desktop e estrutura intuitiva para divulgar a cultura japonesa e atividades comunitárias.',
          image: '/src/assets/images/centro_japon_web_1797950210581.jpg',
          imageAlt: 'Site oficial centrojaponoccidente.org exibido em um notebook moderno',
          stack: 'Desenvolvimento Web · Design Editorial · SEO Técnico · Cloud',
          highlights: [
            'Presença digital oficial em centrojaponoccidente.org',
            'Arquitetura otimizada para carregamento rápido em mobile e desktop',
            'Visual limpo e fiel à identidade cultural da instituição',
            'Implantação segura com SSL e manutenção em nuvem',
          ],
          links: [
            {
              label: 'Visitar centrojaponoccidente.org',
              href: 'https://centrojaponoccidente.org',
              primary: true,
              kind: 'web',
            },
          ],
        },
      ],
    },
    contact: {
      eyebrow: '05. Contato direto',
      heading: 'Vamos construir seu próximo software, app ou automação.',
      description:
        'Conte o que você precisa desenvolver, migrar ou automatizar. Respondemos com uma proposta técnica clara e objetiva.',
      officialEmailLabel: 'E-mail oficial',
      copyBtn: 'Copiar e-mail',
      copiedBtn: 'E-mail copiado',
      writeNowBtn: 'Escrever agora',
      capabilitiesLine:
        'Software sob medida · Bancos de dados · Servidores Cloud · Apps Android · Sites Web · Integração IA',
      topicPrompt: 'Qual área você deseja impulsionar?',
      topics: ['Software sob medida', 'App Android', 'Site Web', 'Banco de Dados / Cloud', 'Automação IA'],
      nameLabel: 'Nome ou empresa',
      namePlaceholder: 'Seu nome',
      emailLabel: 'E-mail',
      emailPlaceholder: 'voce@empresa.com',
      messageLabel: 'Detalhes do projeto',
      messagePlaceholder:
        'Conte qual aplicativo, plataforma web, banco de dados ou automação você tem em mente...',
      destinationLabel: 'Destino:',
      submitBtn: 'Preparar mensagem',
      errors: {
        name: 'Por favor, informe seu nome ou empresa.',
        email: 'Informe um endereço de e-mail válido.',
        message: 'Conte um pouco mais sobre seu projeto (mínimo 10 caracteres).',
      },
      success: {
        title: 'Resumo pronto para enviar à KoraBase',
        thanksPrefix: 'Obrigado,',
        bodyMiddle: 'Preparamos os detalhes da sua consulta sobre',
        bodyEnd: 'Clique abaixo para enviar diretamente para',
        openMailBtn: 'Abrir e-mail e enviar',
        resetBtn: 'Escrever outra mensagem',
        mailSubjectPrefix: '[KoraBase] Consulta sobre',
        mailGreeting: 'Olá KoraBase,',
        mailFallbackSender: 'um cliente interessado',
        mailInterestLabel: 'Serviço de interesse:',
      },
      footer: {
        tagline: 'Inove e automatize · Software, Bancos de dados, Cloud, Android e IA',
        copyright: 'Todos os direitos reservados.',
        contactLabel: 'Contato:',
      },
    },
  },

  ja: {
    metaTitle: 'KoraBase — 革新と自動化 | ソフトウェア・クラウド・Android・AI開発',
    nav: {
      home: 'ホーム',
      services: 'サービス',
      architecture: 'アーキテクチャ',
      android: 'Android',
      projects: '実績',
      cta: 'お問い合わせ',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
      selectLanguage: '言語を選択',
      exploreSection: 'ページを見る',
    },
    hero: {
      eyebrow: 'ソフトウェア開発 · クラウド · AIインテグレーション',
      headlineBefore: 'デジタル基盤を革新し、',
      headlineAccent: '自動化',
      headlineAfter: 'するエンジニアリング。',
      description:
        'KoraBaseは、カスタムソフトウェア開発、堅牢なデータベース設計、クラウドサーバー構築、高速なWebサイト、ネイティブAndroidアプリ、そしてAI業務自動化を本番品質で提供します。',
      primaryCta: 'プロジェクトを相談',
      secondaryCta: '開発実績を見る',
      specs: [
        { title: 'Full-Stack', subtitle: 'Web・API・クラウド' },
        { title: 'Android', subtitle: 'Kotlin・Playストア' },
        { title: 'AI & Data', subtitle: '自動ワークフロー' },
      ],
      ide: {
        workspaceLabel: 'korabase-workspace — Building software',
        audioOn: 'サウンド',
        audioOff: 'ミュート',
        audioToggleOnTitle: 'UI効果音をミュート',
        audioToggleOffTitle: 'UI効果音を有効にする',
        replayTitle: 'ビルド演出を再生',
        activeEnvLabel: 'アクティブ環境',
        stagesLabel: 'ステージ',
        buildingTitle: 'Building software',
        readyTitle: 'ビルド完了・本番デプロイ済',
        readySubtitle: 'コード・データベース・サーバー・Cloud Deploy すべて完了',
        verifying: '検証中...',
        inProgress: '実行中',
        queued: '待機中',
        footerCompleted: '✓ Cloud Deploy 完了 — 本番プラットフォーム稼働中',
        footerRunning: 'KoraBase 自動ビルドパイプラインを実行中...',
        totalTime: '合計 3.92s',
        deploySuccessful: 'Deploy: Successful',
        steps: [
          {
            id: 'code',
            folder: 'src',
            file: 'core.module',
            typedText: 'ソースコード生成・モジュールをコンパイル中...',
            subtitle: 'Building software · コアロジック & API',
            statusDone: 'Successful',
            accentHex: '#10B981',
            icon: 'code',
          },
          {
            id: 'database',
            folder: 'database',
            file: 'cluster.db',
            typedText: 'データベースとスキーマをマウント中...',
            subtitle: 'Database provisioning · 高速インデックス構築',
            statusDone: 'Successful',
            accentHex: '#34D399',
            icon: 'db',
          },
          {
            id: 'servers',
            folder: 'infra',
            file: 'servers.net',
            typedText: 'クラウドサーバーとTLSセキュリティを構築中...',
            subtitle: 'Server orchestration · エッジノード稼働',
            statusDone: 'Successful',
            accentHex: '#A7F3D0',
            icon: 'server',
          },
          {
            id: 'deploy',
            folder: 'cloud',
            file: 'web.deploy',
            typedText: 'Cloud Deploy を実行しWebサイトを公開中...',
            subtitle: 'Cloud deploy · 本番環境へ公開完了',
            statusDone: 'Successful',
            accentHex: '#34D399',
            icon: 'cloud',
          },
        ],
      },
      ribbon: [
        'ソフトウェア開発',
        'データベース設計',
        'クラウド・サーバー構築',
        '高速Webサイト',
        '業務自動化',
        'AIインテグレーション',
        'Androidアプリ開発',
        'APIアーキテクチャ',
      ],
    },
    services: {
      eyebrow: '01. サービスと提供領域',
      heading: '速度と精度を両立するエンジニアリング。',
      description:
        'クリーンなソフトウェア設計、構造化されたデータベース、信頼性の高いクラウド基盤、そして業務に直結するAI自動化を一貫して構築します。',
      software: {
        title: 'カスタムソフトウェア・アプリ開発',
        description:
          'Webプラットフォーム、業務管理システム、ダッシュボードを技術的負債を抑えた保守性の高い設計で構築します。',
        node1Label: '01. Frontend',
        node1Title: 'React & Android',
        node2Label: '02. Core API',
        node2Title: 'サービス & 認証',
      },
      ai: {
        title: 'AI（人工知能）インテグレーション',
        description:
          'AIモデルをお客様のデータベースや業務フローに直接接続し、文書解析、問い合わせ対応、情報分類、意思決定を高速化します。',
        rows: [
          ['構造化データ入力', 'JSON / Docs'],
          ['コンテキスト推論', '検証済み'],
          ['自動アクション実行', 'リアルタイム'],
        ],
      },
      database: {
        title: 'データベース・データ基盤設計',
        description:
          'リレーショナル／NoSQL設計、クエリ最適化、高速インデックス、安全なマイグレーション、自動バックアップにより重要データを守ります。',
        badges: [
          { code: 'ACID', label: '高い整合性' },
          { code: 'Indexes', label: '低レイテンシ' },
          { code: 'Backup', label: '継続保護' },
        ],
      },
      cloud: {
        title: 'クラウドインフラ・サーバー・Webサイト',
        description:
          '高可用性サーバー、SSL証明書、継続的デプロイ（CI/CD）、ミリ秒単位で応答するモダンなWebサイトを構築します。',
        regions: [
          { id: 'latam', name: '中南米', latency: '24 ms', route: 'Edge Proxy + Cache' },
          { id: 'us', name: '北米', latency: '18 ms', route: 'プライマリクラスタ' },
          { id: 'eu', name: '欧州', latency: '31 ms', route: 'リードレプリカ + CDN' },
        ],
      },
      automation: {
        title: 'エンドツーエンドの業務自動化',
        description:
          'フォーム、データベース、Webhook、外部ツール、AIを連携させ、手作業を削減する信頼性の高い自動フローを構築します。',
        runBtn: '自動化をシミュレート',
        runningBtn: 'フロー実行中...',
        stepPrefix: 'ステップ',
        nodes: [
          { id: 'trigger', label: 'イベント / Webhook', detail: 'データ受信を検知' },
          { id: 'ai', label: 'AI処理', detail: '分類と文脈解析' },
          { id: 'db', label: 'データベース', detail: 'トランザクション保存' },
          { id: 'action', label: '自動アクション', detail: '同期と通知送信' },
        ],
      },
    },
    engineering: {
      eyebrow: '02. 動くアーキテクチャ',
      heading: 'コードからクラウドまで、すべての層を精密に設計。',
      modes: [
        {
          id: 'software',
          tabLabel: 'ソフトウェア & Web',
          title: '拡張性と保守性を備えたモジュラー設計',
          summary:
            'ビジネスロジック、UI、データ契約を明確に分離し、既存機能を壊すことなくスピーディに進化できる基盤を構築します。',
          accent: '#10B981',
          nodes: [
            { id: 'client', role: 'UI層', title: 'Web / モバイル', metric: '60–120 FPS' },
            { id: 'gateway', role: '制御層', title: 'APIゲートウェイ', metric: 'REST / GraphQL' },
            { id: 'domain', role: '中核ロジック', title: 'ドメインサービス', metric: '厳格な型設計' },
            { id: 'cache', role: '高速化', title: 'メモリキャッシュ', metric: '15ms未満応答' },
          ],
          highlights: [
            '低遅延なマイクロアニメーションを備えた応答性の高いUI',
            '外部連携しやすい明確なAPI設計',
            '本番リリース前の自動検証プロセス',
          ],
        },
        {
          id: 'database',
          tabLabel: 'データベース',
          title: '整合性とスケールを両立するデータ設計',
          summary:
            '最適化されたクエリ、レプリケーション、暗号化バックアップにより、高負荷時でも一貫したデータ運用を実現します。',
          accent: '#34D399',
          nodes: [
            { id: 'ingest', role: '検証', title: 'スキーマ契約', metric: 'データ破損ゼロ' },
            { id: 'primary', role: '書込層', title: 'PostgreSQLクラスタ', metric: 'ACID準拠' },
            { id: 'replica', role: '高速読取', title: 'インデックス＆複製', metric: 'ミリ秒検索' },
            { id: 'snapshot', role: '耐障害性', title: '暗号化バックアップ', metric: '時点復元対応' },
          ],
          highlights: [
            '明確なリレーション設計とバージョン管理マイグレーション',
            '複合インデックスとJSONBによる高速検索',
            '自動暗号化バックアップでデータを安全に保全',
          ],
        },
        {
          id: 'cloud',
          tabLabel: 'クラウド & サーバー',
          title: '安全で止まらない継続的デプロイ基盤',
          summary:
            'コンテナ、ロードバランサ、TLS証明書、エッジCDNを組み合わせ、世界中から安定してアクセスできる環境を提供します。',
          accent: '#A7F3D0',
          nodes: [
            { id: 'ci', role: 'ビルド', title: 'CI/CDパイプライン', metric: '自動テスト済' },
            { id: 'containers', role: '実行環境', title: 'クラウドコンテナ', metric: 'オートスケール' },
            { id: 'edge', role: '配信', title: 'エッジ網 & SSL', metric: 'HTTP/3 + TLS 1.3' },
            { id: 'observe', role: '監視', title: 'モニタリング', metric: 'リアルタイム検知' },
          ],
          highlights: [
            'ダウンタイムを抑えた安全な本番リリース',
            'ドメイン・DNS・エッジファイアウォールの堅牢設定',
            '実トラフィックに応じた効率的なスケーリング',
          ],
        },
        {
          id: 'ai',
          tabLabel: 'AI自動化',
          title: '実データとAIを結ぶ自律ワークフロー',
          summary:
            '社内データとAIを連携させ、応答作成、文書要約、データ抽出、システム更新を安全に自動化します。',
          accent: '#34D399',
          nodes: [
            { id: 'hook', role: 'トリガー', title: 'Webhook & メール', metric: '即時起動' },
            { id: 'context', role: '参照基盤', title: 'コンテキスト検索', metric: '独自データ連携' },
            { id: 'llm', role: '推論', title: 'AIエンジン', metric: '構造化出力' },
            { id: 'sync', role: '連携結果', title: 'システム実行', metric: 'CRM / DB / 通知' },
          ],
          highlights: [
            '実行前の出力バリデーションによる高い安全性',
            '定型業務の工数を大幅に削減',
            'API・データベース・通知ツールとシームレスに統合',
          ],
        },
      ],
    },
    android: {
      eyebrow: '03. Androidモバイル開発',
      heading: '滑らかな操作感と細部にこだわったネイティブAndroidアプリ。',
      description:
        'Webサイトの単なるラップではなく、端末性能を最大限に引き出し、オフライン対応やタッチ・ゲームパッド操作に即応する本格的なAndroidアプリを開発します。',
      imageCaption: '指先やコントローラーに即座に応答するネイティブ体験',
      focusSimTitle: 'Androidネイティブフォーカス体験',
      focusSimHint: 'コレクションを選択',
      currentFocusLabel: '選択中の構成:',
      miniTiles: [
        { id: 't1', label: 'アドベンチャー', accent: '#10B981', count: '14タイトル' },
        { id: 't2', label: 'アーケード', accent: '#34D399', count: '22タイトル' },
        { id: 't3', label: 'ストラテジー', accent: '#34D399', count: '9タイトル' },
        { id: 't4', label: 'お気に入り', accent: '#A7F3D0', count: '11タイトル' },
      ],
      pillars: [
        {
          id: 'kotlin',
          title: 'Kotlin & Jetpack Compose',
          subtitle: '120Hzの滑らかさを実現する宣言的ネイティブUI',
          description:
            'クリーンアーキテクチャ（MVVM）とコルーチンを活用し、スマートフォン、タブレット、Android携帯ゲーム機まで最適化したUIを構築します。',
          codeSnippet: 'val libraryState by viewModel.games.collectAsStateWithLifecycle()',
          metric: 'Kotlin 2.0 · Material 3',
        },
        {
          id: 'hardware',
          title: '高速動作とゲームパッド対応',
          subtitle: '十字キー操作、ローカルキャッシュ、高速起動',
          description:
            'メモリ効率化、アートワーク非同期読み込み、RoomローカルDB、Bluetooth／内蔵コントローラーでの完全操作に対応します。',
          codeSnippet: 'Modifier.onPreviewKeyEvent { handleGamepadFocus(it) }',
          metric: 'Room DB · Gamepad API',
        },
        {
          id: 'playstore',
          title: 'Google Play ストア公開支援',
          subtitle: '安全な署名、App Bundle最適化、継続アップデート',
          description:
            'AABパッケージ化、ストアポリシー準拠、クローズドテスト、安定した本番リリースまで一貫してサポートします。',
          codeSnippet: './gradlew bundleRelease --parallel --build-cache',
          metric: 'Play Console · AAB',
        },
      ],
    },
    projects: {
      eyebrow: '04. 開発実績',
      heading: '実際に稼働し、ユーザーに届けられているプロダクト。',
      subheading:
        'Google Playストア公開中のネイティブAndroidアプリから、公式機関Webプラットフォームまで。',
      projectPrefix: 'プロジェクト',
      techDetailsBtn: '技術仕様を見る',
      modalFeaturesTitle: '主な特徴',
      closeModalLabel: 'プロジェクト詳細を閉じる',
      items: [
        {
          id: 'cos-launcher',
          index: '01',
          name: 'COS Launcher',
          category: 'Android向けゲームライブラリ・フロントエンド',
          availability: 'Google Playストア配信中 · 公式Webサイト公開',
          shortDesc:
            'Android端末のゲームをコンソールのような美しいライブラリで整理・起動できるネイティブフロントエンド。コントローラー操作に対応し、Google Playストア配信と公式Webサイトを展開しています。',
          fullDesc:
            'COS Launcherは、Androidスマートフォン、タブレット、携帯ゲーム機を洗練されたゲームライブラリへ変えるネイティブアプリです。カバーアート整理、カスタム分類、物理コントローラー完全対応を備え、Google Playストアおよび公式Webサイトで提供されています。',
          image: '/src/assets/images/cos_launcher_showcase_1797950217621.jpg',
          imageAlt: 'Android携帯機上で動作するCOS Launcherのゲームライブラリ画面',
          stack: 'Android · Kotlin · コンソールUI · Google Playストア · 公式Web',
          highlights: [
            'Android上のゲームを美しく整理・起動できるライブラリ型フロントエンド',
            'Google Playストアにて公式配信中',
            '製品紹介・アップデート情報・サポート用の公式Webサイトを展開',
            'タッチ操作と物理ゲームパッドの双方で快適な操作性を実現',
          ],
          links: [
            {
              label: 'Google Play ストア',
              href: 'https://play.google.com/store/search?q=COS%20Launcher&c=apps',
              primary: true,
              kind: 'playstore',
            },
            {
              label: 'COS Launcher 公式サイト',
              href: '#contacto',
              kind: 'web',
            },
          ],
        },
        {
          id: 'centro-japon-occidente',
          index: '02',
          name: 'Centro Japón Occidente',
          category: '公式機関Webプラットフォーム · centrojaponoccidente.org',
          availability: '本番稼働中 · 公式Webサイト',
          shortDesc:
            'centrojaponoccidente.org のデザインおよびWeb開発。日本文化プログラムや活動情報をわかりやすく届ける、高速で洗練された公式プラットフォームです。',
          fullDesc:
            'Centro Japón Occidente（centrojaponoccidente.org）の公式Webサイト。静謐なエディトリアルデザイン、モバイル・デスクトップ双方での高速表示、文化イベントや講座情報を迷わず見つけられる明確な構造を備えています。',
          image: '/src/assets/images/centro_japon_web_1797950210581.jpg',
          imageAlt: 'ノートPC上に表示された centrojaponoccidente.org 公式Webサイト',
          stack: 'Web開発 · エディトリアルデザイン · テクニカルSEO · クラウド運用',
          highlights: [
            'centrojaponoccidente.org にて公式運用中',
            'モバイル・PC問わず高速に表示されるWebアーキテクチャ',
            '文化機関の品格を尊重した視認性の高いミニマルデザイン',
            'SSL暗号化デプロイと継続的なクラウド保守',
          ],
          links: [
            {
              label: 'centrojaponoccidente.org を見る',
              href: 'https://centrojaponoccidente.org',
              primary: true,
              kind: 'web',
            },
          ],
        },
      ],
    },
    contact: {
      eyebrow: '05. お問い合わせ',
      heading: '次のソフトウェア、アプリ、自動化を一緒に形にしましょう。',
      description:
        '開発・データベース構築・クラウド移行・AI自動化のご相談をお聞かせください。明確な技術提案でお応えします。',
      officialEmailLabel: '公式メールアドレス',
      copyBtn: 'メールをコピー',
      copiedBtn: 'コピーしました',
      writeNowBtn: '今すぐメールする',
      capabilitiesLine:
        'カスタムソフトウェア · データベース · クラウドサーバー · Android開発 · Webサイト · AI連携',
      topicPrompt: 'ご相談の分野をお選びください',
      topics: ['カスタムソフトウェア', 'Androidアプリ', 'Webサイト', 'データベース / クラウド', 'AI自動化'],
      nameLabel: 'お名前または会社名',
      namePlaceholder: 'お名前',
      emailLabel: 'メールアドレス',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'プロジェクト内容',
      messagePlaceholder:
        'ご希望のアプリ、Webサイト、データベース、自動化フローについてお聞かせください...',
      destinationLabel: '送信先:',
      submitBtn: 'メッセージを作成',
      errors: {
        name: 'お名前または会社名を入力してください。',
        email: '有効なメールアドレスを入力してください。',
        message: 'プロジェクト内容を10文字以上で入力してください。',
      },
      success: {
        title: 'KoraBase宛ての送信内容が準備できました',
        thanksPrefix: 'ありがとうございます、',
        bodyMiddle: '以下のテーマでお問い合わせ内容をまとめました：',
        bodyEnd: '下のボタンからそのまま送信できます：',
        openMailBtn: 'メールアプリを開いて送信',
        resetBtn: '別の内容を作成する',
        mailSubjectPrefix: '[KoraBase] お問い合わせ:',
        mailGreeting: 'KoraBase 様',
        mailFallbackSender: 'お問い合わせ',
        mailInterestLabel: 'ご希望のサービス:',
      },
      footer: {
        tagline: '革新と自動化 · ソフトウェア・データベース・クラウド・Android・AI',
        copyright: 'All rights reserved.',
        contactLabel: 'お問い合わせ:',
      },
    },
  },
};
