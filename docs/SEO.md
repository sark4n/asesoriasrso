# SEO y captación de RSO

## Estado al 2 de diciembre de 2026

El dominio principal es https://www.asesoriasrso.cl. Vercel redirige el dominio sin www al principal. SITE_URL concentra canonical, sitemap, Open Graph e identidad JSON-LD para coincidir con ese destino. DNS administrado en Vercel; Search Console verificado mediante TXT en la cuenta Google confirmada por el propietario. No eliminar ese registro mientras sea el método de verificación.

Ocho páginas prerenderizadas: inicio, cuatro servicios, índice de proyectos y dos casos. Un h1, descripción, canonical y contenido en HTML por página. Sitemap sin fechas inventadas. Robots permite rastreo general y OAI-SearchBot. Previews VERCEL_ENV=preview tienen X-Robots-Tag: noindex.

JSON-LD: Organization, WebSite, Service, BreadcrumbList, CollectionPage, ItemList y WebPage según la página. Sin calificaciones, direcciones o resultados comerciales inventados. Permitir rastreo no garantiza indexación ni recomendaciones de asistentes.

## Intenciones comerciales

| Intención | Página | Contenido que responde |
| --- | --- | --- |
| Software a medida para empresas en Chile | /servicios/software-a-medida | Alternativas, alcance y caso Sarkan Vault |
| ERP a medida para pymes en Chile | /servicios/erp-personalizado | Producción por pedido, inventario, migración y caso industrial |
| Integración de sistemas y automatización en Chile | /servicios/integraciones-automatizacion | APIs, duplicados, recuperación y costos de terceros |
| Inteligencia artificial para empresas en Chile | /servicios/inteligencia-artificial | Documentos, validación humana y costos de uso |
| Software para control de producción | Servicio ERP y caso de fábrica | Recorrido funcional y capturas de cotización y reportes |

Investigación cualitativa, sin estimaciones de volumen: [ColellaSoft](https://www.colellasoft.cl/servicios), [Digital Manager](https://www.digitalmanager.cl/sistemas-de-gestion), [COBAGU](https://cobagu.cl/) y [UPG](https://www.upg.cl/). No son posiciones ni demanda medidas. Mantener una página sólida por servicio; evitar duplicados por comuna o variaciones de palabras clave.

## Evidencia

ERP: revisión autorizada de la aplicación y sus módulos, empresa anónima. Capturas reales de reportes y formulario vacío sin datos comerciales. El recorrido describe áreas funcionales; no afirma automatización integral ni productividad medida.

Sarkan Vault: proyecto propio para Windows en beta. Descripción del desarrollador y capturas reales de la aplicación local. Distinguir integración propia de motores de terceros; compatibilidad depende de cada sistema. No atribuir usuarios o ventas.

Cada caso explica qué material respalda la descripción. Pendiente para ampliar autoridad externa: elegir sitios web que se puedan enlazar, obtener autorización para testimonios y medir resultados comparables. No contactar clientes ni publicar su identidad sin autorización.

## Rendimiento y comprobaciones

Lighthouse móvil inicial en producción: rendimiento 76, accesibilidad 97 y SEO técnico 100; LCP 1,0 s, TBT 1.170 ms y CLS 0. Medición puntual de laboratorio, no datos de visitantes ni nota de posicionamiento.

Cambios: contraste del primer paso, lecturas de posiciones antes de actualizar el navbar y trazos SVG estáticos en móvil para evitar repintados continuos. Se conservan las animaciones de desplazamiento y el diseño de escritorio.

Build y prueba HTTP de ocho páginas: canonical, Open Graph, un h1, JSON-LD, enlaces y fragmentos, sitemap, robots, imágenes y 404. Repetir Lighthouse en producción tras desplegar. Usar Search Console para Core Web Vitals reales cuando haya datos suficientes.

## Seguimiento

Enviar https://www.asesoriasrso.cl/sitemap.xml en Search Console e inspeccionar inicio y servicios. Solicitar indexación no garantiza inclusión ni plazos; los informes nuevos requieren procesamiento.

Revisar semanalmente consultas, impresiones, clics y páginas, junto con conversaciones y oportunidades según MEDICION-COMERCIAL.md. Vercel Analytics está habilitado; no se añadieron eventos personalizados de pago.

Referencias: [canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start/), [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals), [funciones de IA](https://developers.google.com/search/docs/appearance/ai-features).

## Resultado de publicación y Google

Commit de implementación c58c0cd desplegado correctamente en Vercel. Comprobación HTTP en producción: ocho páginas correctas, con canonical www coherente, enlaces y fragmentos válidos, robots y sitemap accesibles, imagen social PNG 1200x630 y ruta inexistente 404.

Search Console aceptó el sitemap con estado Correcto y ocho páginas descubiertas. La portada conservaba un rastreo del 17 de noviembre con redirección antigua; la prueba en vivo del 2 de diciembre confirmó que ahora está disponible para Google y se puede indexar. Solicitudes de indexación aceptadas para portada y servicio ERP. Las páginas de servicios inspeccionadas estaban descubiertas sin indexar: no presentar la solicitud como indexación efectiva.

Lighthouse tras publicar: SEO técnico 100 y accesibilidad 100. Rendimiento móvil variable: 73 en una ejecución concurrente y 100 en la repetición sin otras operaciones de navegador (LCP 1,5 s, TBT 0 ms, CLS 0). Local de producción: 96, LCP 0,9 s, TBT 230 ms, CLS 0. No deducir una mejora porcentual estable de estas mediciones; vigilar experiencia real cuando Search Console reúna datos.
