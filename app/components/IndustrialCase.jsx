import Image from 'next/image';
import { whatsappUrl } from '../lib/contact';

export function IndustrialChallenge() {
  return <section className="section-space industrial-challenge"><div className="container">
    <div className="editorial-grid"><div><p className="eyebrow">EL PROBLEMA QUE HABÍA QUE RESOLVER</p><h2>Coordinar lo que se vende<br /> con lo que se fabrica.</h2></div><p>Una fábrica necesita relacionar lo que cotiza con los materiales, las tareas de producción y los despachos. El desafío fue construir una herramienta que representara esas áreas y permitiera trabajar con las particularidades de la fabricación de puertas.</p></div>
    <dl className="industrial-facts"><div><dt>Implementación real</dt><dd>Desarrollado e implementado desde dentro de la empresa.</dd></div><div><dt>Uso actual</dt><dd>Continúa funcionando y cumple un papel clave en la operación.</dd></div><div><dt>Experiencia aplicada</dt><dd>Gestión comercial, materiales y trabajo de fábrica en un ERP a medida.</dd></div></dl>
  </div></section>;
}

export function IndustrialWalkthrough({ project }) {
  const steps = [
    { shot: project.images[1], title: 'Registrar una cotización', text: 'El formulario reúne cliente, obra y productos para preparar una cotización. Esta pantalla muestra cómo el sistema representa la información comercial que necesita la fábrica.', look: 'Observa los campos de cliente, obra y detalle de productos. Mostramos el formulario vacío.' },
    { shot: project.images[0], title: 'Consultar los reportes', text: 'El centro de informes organiza las opciones de consulta del sistema. Es otra parte del trabajo: acceder a reportes de las áreas de la operación desde una interfaz común.', look: 'Observa las opciones de informes disponibles. La captura muestra el centro de reportes, sin resultados ni montos.' },
  ];
  return <section className="section-space project-gallery-section industrial-tour" id="recorrido" aria-labelledby="recorrido-titulo"><div className="container">
    <p className="eyebrow">RECORRIDO GUIADO · CAPTURAS REALES</p><h2 id="recorrido-titulo">Dos pantallas para<br /> conocer el sistema.</h2><p className="project-gallery-intro">Abre cada paso para ver la interfaz y entender qué tarea representa.</p>
    <div className="industrial-tour-steps">{steps.map(({ shot, title, text, look }, index) => <details key={shot.src} open={index === 0}>
      <summary><span className="tour-step-number">0{index + 1}</span><span>{title}</span><span className="tour-toggle" aria-hidden="true">+</span></summary>
      <div className="tour-step-content"><p>{text}</p><figure className="project-shot"><a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar captura: ${shot.alt} (abre en otra pestaña)`}><span className="capture-label">ERP INDUSTRIAL · {title.toUpperCase()}</span><Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 740px) 90vw, 860px" /></a><figcaption>{look}<span>Selecciona la imagen para ampliarla.</span></figcaption></figure></div>
    </details>)}</div><p className="industrial-evidence-note">Capturas reales del ERP implementado en la fábrica. Mostramos las interfaces sin registros comerciales y mantenemos reservada la identidad de la empresa.</p>
  </div></section>;
}

export function IndustrialFit({ message }) {
  return <section className="section-space industrial-fit"><div className="container">
    <div className="editorial-grid"><div><p className="eyebrow">QUÉ PUEDE SERVIRLE A TU EMPRESA</p><h2>Tu proceso puede ser distinto.<br /> El punto de partida es conocerlo.</h2></div><p>Esta experiencia permite abordar otras operaciones que necesitan coordinar pedidos, materiales y trabajo. Evaluamos qué conviene desarrollar, qué herramientas conservar y cuál puede ser una primera etapa útil para tu equipo.</p></div>
    <div className="scope-grid"><article><h3>Fabricas por pedido</h3><p>Necesitas representar las características del trabajo y consultar sus etapas de producción.</p></article><article><h3>Coordinas varias áreas</h3><p>Ventas, bodega y producción necesitan relacionar su información para trabajar sobre el mismo pedido.</p></article><article><h3>Tienes herramientas que conservar</h3><p>Quieres evaluar una solución operativa o una integración antes de reemplazar sistemas que ya utilizas.</p></article></div>
    <div className="industrial-next-step"><div><h3>Conversemos sobre un pedido de tu empresa.</h3><p>Cuéntanos cómo llega, quién lo prepara y cómo se entrega. Con ese ejemplo podemos empezar a evaluar tu necesidad.</p></div><a className="button button-dark" href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">Evaluar una operación similar <span aria-hidden="true">↗</span></a></div>
  </div></section>;
}

