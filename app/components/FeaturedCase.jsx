import Image from 'next/image';

export default function FeaturedCase() {
  return <section className="section-space featured-case" aria-labelledby="caso-erp"><div className="container featured-case-grid">
    <div><p className="eyebrow">EXPERIENCIA REAL · ERP IMPLEMENTADO</p><h2 id="caso-erp">Un ERP que forma parte<br /> del trabajo de una fábrica.</h2>
      <dl className="case-summary"><div><dt>El desafío</dt><dd>Relacionar la información comercial, los materiales y las etapas de trabajo de una fábrica de puertas.</dd></div><div><dt>La solución</dt><dd>Un ERP a medida con cotizaciones, inventario, compras, programación, producción y despachos.</dd></div><div><dt>Hoy en operación</dt><dd>Implementado y utilizado actualmente en la fábrica. Desarrollado por quien está detrás de RSO, como parte de su trabajo dentro de la empresa.</dd></div></dl>
      <a className="button button-dark" href="/proyectos/erp-fabrica-puertas">Conocer el caso ERP <span aria-hidden="true">↗</span></a>
    </div><figure><div className="capture-frame"><span>ERP A MEDIDA · CENTRO DE REPORTES</span><Image src="/proyectos/erp-reportes.webp" width={1009} height={712} alt="Centro de informes del ERP para una fábrica de puertas" sizes="(max-width: 900px) 90vw, 560px" /></div><figcaption>Una solución en uso, desarrollada desde el conocimiento de la operación.</figcaption></figure>
  </div></section>;
}
