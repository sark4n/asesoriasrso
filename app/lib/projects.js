// Descripciones basadas en los proyectos indicados por el propietario.
// No incluir accesos, datos de operación ni métricas sin respaldo.
export const projects = [
  {
    slug: 'erp-fabrica-puertas', id: 'erp-fabrica-puertas', label: 'EXPERIENCIA DE IMPLEMENTACIÓN · ERP EN USO',
    title: 'ERP a medida para una fábrica de puertas', shortTitle: 'De la cotización a la producción.',
    description: 'ERP a medida implementado y en uso en una fábrica de puertas: cotizaciones, inventario, compras, producción y despachos. Conoce el caso y sus pantallas.',
    summary: 'ERP implementado y utilizado actualmente en una fábrica de puertas. Reúne gestión comercial, materiales y producción, y cumple un papel clave en el funcionamiento de la empresa.',
    context: 'Este ERP fue desarrollado e implementado por quien está detrás de RSO para la fábrica donde trabaja. Conocer la operación desde dentro permitió organizar el sistema alrededor de las tareas comerciales, los materiales y las etapas de producción. Hoy continúa en uso y es una pieza clave del funcionamiento de la empresa. Esta experiencia de desarrollo e implementación forma parte de la trayectoria de quien impulsa RSO.',
    implemented: [
      ['Gestión comercial', 'Clientes, cotizaciones y ventas dentro del sistema de gestión.'],
      ['Materiales y abastecimiento', 'Inventario, productos, proveedores, compras y órdenes de compra.'],
      ['Coordinación de producción', 'Notas de trabajo, programación y control de producción con registro de avance por escaneo de códigos.'],
      ['Seguimiento operativo', 'Despachos y reportes como parte del recorrido de la operación.'],
    ],
    flow: ['Cotizaciones y ventas', 'Programación y producción', 'Despachos y reportes'],
    walkthrough: [
      ['Cotizaciones y ventas', 'El área comercial registra clientes, cotizaciones y ventas. El formulario de cotización reúne cliente, proyecto u obra y productos.'],
      ['Materiales y compras', 'Inventario, productos y abastecimiento tienen módulos propios para consultar y gestionar esa parte de la operación.'],
      ['Trabajo en fábrica', 'Las notas de trabajo, la programación y el control de producción representan las tareas y etapas de fabricación. El proyecto incluye registro de avance por escaneo.'],
      ['Despachos y análisis', 'El sistema incorpora despachos y un centro de reportes para consultar distintas áreas del negocio.'],
    ],
    designDecision: 'La estructura distingue las tareas comerciales, el abastecimiento y el trabajo de fábrica. El control por escaneo responde a una interacción concreta de producción: registrar el avance sin depender únicamente de formularios administrativos.',

    lessonTitle: 'La herramienta sigue el recorrido de la fábrica.',
    lesson: 'Lo que distingue a este proyecto es la relación entre las funciones comerciales y las tareas de producción. El control por escaneo es un ejemplo concreto de cómo una interfaz puede responder a una forma de trabajo industrial. La experiencia permite conversar sobre etapas, roles e información necesaria para diseñar otros sistemas operativos a medida.',
    scopeNote: 'Presentamos las funciones del proyecto sin exponer registros, montos, clientes ni accesos de la empresa. Las mejoras de productividad requieren una medición específica y no se afirman aquí.',
    related: 'erp-personalizado',
    relatedLabel: 'Conoce el servicio de ERP personalizados',
    contact: 'Hola RSO, vi el proyecto de ERP para una fábrica de puertas y me gustaría conversar sobre nuestra operación.',
    images: [
      { src: '/proyectos/erp-reportes.webp', width: 1009, height: 712, alt: 'Centro de informes del ERP industrial con opciones de análisis financiero', caption: 'Centro de reportes para consultar distintas áreas de la operación.' },
      { src: '/proyectos/erp-cotizacion.webp', width: 1009, height: 712, alt: 'Formulario del ERP para crear una cotización con cliente, obra y productos', caption: 'Creación de cotizaciones. Formulario sin completar para proteger los datos de la empresa.' },
    ],
    kind: 'En operación · ERP industrial',
  },
  {
    slug: 'sarkan-vault', id: 'sarkan-vault', label: 'PRODUCTO PROPIO · APLICACIÓN PARA WINDOWS',
    title: 'Sarkan Vault: una experiencia de videojuegos con ingeniería propia', shortTitle: 'De elegir un juego a disfrutarlo.',
    seoTitle: 'Sarkan Vault: software para Windows e integración nativa',
    description: 'Sarkan Vault, proyecto propio para Windows: biblioteca de videojuegos, navegación con mando, integración nativa, perfiles y actualizaciones. Conoce su ingeniería.',
    summary: 'Aplicación para Windows que unifica bibliotecas de videojuegos en una experiencia visual pensada para jugar con mando. Integra perfiles, controles, descargas y actualizaciones.',
    context: 'Entre elegir un juego y comenzar a jugar intervienen archivos, metadatos, motores de emulación, perfiles y dispositivos. Sarkan Vault coordina esas piezas desde una misma interfaz para hacer más accesible y consistente la experiencia. Nació como un proyecto personal para reunir distintas consolas y bibliotecas en un centro de entretenimiento. Su desarrollo reúne gestión de biblioteca, preparación de componentes y funciones disponibles durante la partida.',
    implemented: [
      ['Biblioteca unificada y visual', 'Juegos de distintas consolas con carátulas, fichas, búsqueda, favoritos, actividad reciente y agrupación de contenido relacionado.'],
      ['Una experiencia pensada para el mando', 'Navegación de la interfaz y acceso a funciones durante la partida desde un overlay propio, con controles adaptados a las capacidades de cada motor.'],
      ['Integración técnica profunda', 'Desarrollos propios coordinan lanzamiento, pausa, reanudación, cierre y remapeo de controles en vivo en los motores compatibles.'],
      ['Perfiles y multijugador', 'Preferencias por usuario y asignaciones independientes de controles para hasta cuatro jugadores en sistemas y juegos compatibles.'],
      ['Preparación y recuperación guiadas', 'Preparación de componentes y caminos de recuperación ante problemas de lanzamiento, conexión o almacenamiento.'],
      ['Centro de descargas integrado', 'Seguimiento centralizado de descargas, con reintentos y reanudación cuando la fuente lo permite.'],
      ['Actualizaciones desde la aplicación', 'Distribución de versiones por un canal beta y verificación de integridad de las descargas, manteniendo separados los archivos de la aplicación y los datos personales.'],
      ['Calidad y mantenimiento', 'Pruebas automatizadas, comprobaciones de integridad, registros de diagnóstico y validaciones de interfaz en distintas resoluciones.'],
    ],
    flow: ['Biblioteca y perfiles', 'Integración con motores', 'Experiencia con mando'],
    engineering: {
      title: 'Una solución completa, de la interfaz a Windows.',
      text: 'El proyecto combina diseño de producto, desarrollo de interfaces y arquitectura de software con integración de componentes nativos de Windows. Electron, React y TypeScript se complementan con componentes nativos propios para funciones específicas de coordinación.',
      stack: ['Electron', 'React', 'TypeScript', 'Windows', 'Componentes nativos propios'],
      areas: [
        ['Coordinación de procesos', 'Integración con motores de emulación de terceros y control de su ciclo de ejecución, según las capacidades de cada motor.'],
        ['Persistencia y transferencias', 'Gestión de datos, preferencias y archivos junto con seguimiento de descargas, recuperación de errores y actualización de versiones.'],
        ['Diseño de experiencia', 'Interfaz visual y navegación con mando que conectan biblioteca, configuración y funciones durante la partida.'],
      ],
    },
    lessonTitle: 'La ingeniería se convierte en experiencia de uso.',
    lesson: 'Sarkan Vault muestra cómo abordar un producto completo: una interfaz cuidada, coordinación de procesos externos, persistencia de datos, transferencias de archivos y recuperación de errores. Ese trabajo busca reducir la configuración manual y dar continuidad a la experiencia. Como proyecto de RSO, permite mostrar capacidad de desarrollo e integración tanto en la parte visible como en los componentes que hacen funcionar una aplicación.',
    status: {
      label: 'Desarrollo activo · Versiones beta',
      text: 'Sarkan Vault dispone de versiones beta distribuidas mediante su propio sistema de actualización. Las funciones disponibles dependen de la plataforma, del motor y de la compatibilidad de cada juego. Las pruebas con juegos y mandos físicos forman parte del proceso de validación.',
      distribution: 'Integra motores de emulación de terceros con desarrollos propios de interfaz y coordinación. No incluye ROMs, BIOS, claves ni firmware.',
    },
    scopeNote: 'Proyecto propio en evolución. No se presentan cifras de usuarios, ventas ni resultados comerciales. Las funciones descritas corresponden al trabajo documentado del proyecto.',
    related: 'software-a-medida',
    relatedLabel: 'Conoce el servicio de software a medida',
    contact: 'Hola RSO, conocí Sarkan Vault y quiero conversar sobre el desarrollo de una aplicación.',
    images: [
      { src: '/proyectos/sarkan-vault-inicio.webp', width: 1366, height: 768, alt: 'Inicio de Sarkan Vault con juego destacado y últimas partidas', caption: 'Inicio con acceso al juego destacado y a la actividad reciente.' },
      { src: '/proyectos/sarkan-vault-plataformas.webp', width: 1366, height: 768, alt: 'Selector visual de plataformas en la biblioteca de Sarkan Vault', caption: 'Navegación por plataformas. La compatibilidad depende del motor y de cada juego.' },
      { src: '/proyectos/sarkan-vault-ficha.webp', width: 1366, height: 768, alt: 'Ficha de juego de Sarkan Vault con información y herramientas de preparación', caption: 'Ficha de juego con información, multimedia y herramientas de preparación.' },
    ],
    kind: 'Proyecto propio · Aplicación de escritorio',
  },
];
export const findProject = slug => projects.find(project => project.slug === slug);
