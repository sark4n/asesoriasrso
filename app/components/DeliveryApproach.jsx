export default function DeliveryApproach() {
  const commitments = [
    ['Alcance por escrito', 'Definimos funciones, exclusiones, responsabilidades y dependencias antes de construir. Los cambios se evalúan por su impacto en costo y plazo.'],
    ['Avances que puedes revisar', 'Acordamos hitos y demostraciones para revisar el trabajo contigo y resolver dudas durante el desarrollo.'],
    ['Una forma de comprobar la entrega', 'Definimos recorridos de prueba y criterios de aceptación según el uso real: qué debe hacer el sistema y qué resultado esperamos.'],
    ['Puesta en marcha y continuidad', 'Dejamos acordados los accesos, la documentación, la capacitación y las condiciones de soporte que incluye tu proyecto.'],
  ];
  return <section className="section-space delivery-section" id="proceso" aria-labelledby="delivery-title"><div className="container">
    <div className="section-heading"><div><p className="eyebrow">CÓMO DEFINIMOS UNA ENTREGA</p><h2 id="delivery-title">Sabes qué se construye.<br /> Y cómo lo revisaremos.</h2></div><p>Una interfaz es una parte de la solución. También importa cómo se valida, se entrega y se mantiene. Estas condiciones se concretan en la propuesta de cada proyecto.</p></div>
    <div className="delivery-grid">{commitments.map(([title, text], index) => <article key={title}><span className="delivery-number" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    <details className="acceptance-example"><summary>Un ejemplo: cómo revisar una integración de pedidos</summary><p>Podemos acordar que un pedido válido se registre una sola vez, que un envío duplicado no cree otro pedido y que un error quede identificado para su revisión. Los casos, resultados esperados y responsables se definen según la integración.</p></details>
  </div></section>;
}
