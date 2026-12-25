import React from 'react';
import { Award, ExternalLink } from 'lucide-react';

const CERTIFICATES_DETAIL = [
  {
    id: 'analisis-datos-power-bi',
    title: 'Análisis de Datos con Power BI',
    issuer: 'UPC · Becas Grupo Romero',
    issuedAt: '25/12/2026',
    hours: '10 horas académicas',
    code: 'Ircm8lz3dz',
    pdfUrl: '/certificados/analisis-datos-power-bi-upc.pdf',
    description:
      'Curso enfocado en utilizar Power BI para convertir datos en dashboards (paneles con indicadores) fáciles de entender. Abarcó leer y crear dashboards, ordenar los datos en un modelo y construir indicadores, cerrando con un ejercicio práctico integrador.',
    tags: ['Power BI', 'Dashboards', 'Modelado de datos', 'Indicadores'],
  },
  {
    id: 'intro-power-bi',
    title: 'Introducción a Power BI',
    issuer: 'UPC · Becas Grupo Romero',
    issuedAt: '19/12/2026',
    hours: '05 horas académicas',
    code: '3xY1qja6ob',
    pdfUrl: '/certificados/power-bi-upc.pdf',
    description:
      'Curso enfocado en convertir datos en reportes visuales con Power BI y presentar la información con claridad. Abarcó desde conectar y cargar datos, relacionarlos entre sí y armar un primer dashboard con gráficos, hasta practicar con casos reales, publicar y compartir los resultados.',
    tags: ['Power BI', 'Dashboards', 'Visualización de datos', 'Análisis de datos'],
  },
];

const Certificates: React.FC = () => {
  return (
    <section id="certificados" className="py-24 bg-[#0F0F0F] relative overflow-hidden">
      {/* Background noise/grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-50"></div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        {/* HEADER */}
        <div className="mb-20 flex flex-col items-start gap-2">
          <span className="text-[#E11C23] font-bold tracking-widest uppercase text-sm border-l-4 border-[#E11C23] pl-3">
            Formación continua
          </span>
          <h2 className="text-5xl md:text-7xl font-['Anton'] text-white uppercase tracking-wide">
            Certificados
          </h2>
        </div>

        <div className="space-y-16 relative">
          {/* Línea vertical continua para desktop */}
          <div className="hidden md:block absolute left-[27px] top-4 bottom-0 w-1 bg-gradient-to-b from-[#E11C23] via-gray-800 to-transparent"></div>

          {CERTIFICATES_DETAIL.map((cert, index) => (
            <div key={cert.id} className="relative group perspective-1000">
              <div className="flex flex-col md:flex-row gap-8 items-stretch md:items-start">
                {/* --- IZQUIERDA: LÍNEA DE TIEMPO Y CONECTOR --- */}
                <div className="hidden md:flex flex-col items-center flex-shrink-0 relative">
                  <div className="w-14 h-14 bg-[#0F0F0F] text-white group-hover:bg-[#E11C23] group-hover:text-black transition-colors duration-300 font-black text-xl flex items-center justify-center border-4 border-[#E11C23] z-20 rounded-full relative">
                    {index + 1}
                  </div>
                  <div className="absolute top-7 left-14 w-8 h-1 bg-[#E11C23] -z-10"></div>
                </div>

                {/* --- DERECHA: LA TARJETA (CARD) --- */}
                <div className="flex-1 bg-[#141414] p-8 border-2 border-white/10 hover:border-[#E11C23] transition-all duration-300 ease-out transform group-hover:-translate-y-2 group-hover:shadow-[8px_8px_0px_0px_#E11C23] shadow-[8px_8px_0px_0px_#2a2a2a] relative">
                  {/* Esquina decorativa animada */}
                  <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-[#2a2a2a] border-l-[40px] border-l-transparent group-hover:border-t-[#E11C23] transition-colors duration-300"></div>

                  <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-4 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 md:w-16 md:h-16 flex-shrink-0 bg-white border-2 border-black rounded-lg flex items-center justify-center text-[#0F0F0F]">
                        <Award size={28} className="text-[#E11C23]" />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-['Anton'] tracking-wide text-white group-hover:text-[#E11C23] transition-colors">
                          {cert.title}
                        </h3>
                        <div className="flex items-center gap-3 flex-wrap">
                          <h4 className="text-lg text-gray-400 font-['Poppins'] font-medium">
                            {cert.issuer}
                          </h4>
                        </div>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2 md:flex-col md:items-end md:gap-1 text-xs font-bold uppercase tracking-wider">
                      <span className="bg-white/10 text-white px-3 py-1 border border-white/20">
                        {cert.issuedAt}
                      </span>
                      <span className="bg-[#E11C23] text-black px-3 py-1">
                        {cert.hours}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-300 font-['Poppins'] font-light text-base md:text-lg leading-relaxed mb-6">
                    {cert.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
                    <div className="flex flex-wrap gap-2">
                      {cert.tags.map((t, i) => (
                        <span
                          key={i}
                          className="text-xs font-mono text-gray-400 border border-gray-700 px-2 py-1 hover:text-white hover:border-[#E11C23] transition-colors cursor-default"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:underline transition-colors"
                    >
                      <span>Ver certificado</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Conector Vertical Mobile */}
              <div className="md:hidden absolute left-0 top-0 bottom-0 w-1 bg-[#E11C23]/20"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
