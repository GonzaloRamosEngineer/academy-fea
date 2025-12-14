import React from 'react';
import { BookOpen, Users, TrendingUp, ShieldCheck, Monitor, ChevronRight } from 'lucide-react';

export default function AcademyLanding() {
  return (
    <div className="min-h-screen bg-stone-50 text-slate-900 font-sans selection:bg-orange-200">
      {/* --- HERO SECTION --- */}
      <header className="relative bg-slate-900 text-stone-100 pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-600 to-red-700"></div>
        <div className="container mx-auto px-6 relative z-10">
          <span className="inline-block py-1 px-3 border border-orange-500/50 rounded-full text-orange-400 text-sm font-semibold mb-6 tracking-wider">
            COHORTE 2025 - EDICIÓN I
          </span>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 max-w-4xl">
            Diplomatura en Gestión Deportiva y{" "}
            <span className="text-orange-500">Transformación Digital</span>
          </h1>
          <p className="text-xl text-stone-300 mb-10 max-w-2xl leading-relaxed">
            Transforma la pasión en gestión profesional. Una formación intensiva
            de 12 semanas para dirigentes que quieren modernizar sus clubes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://forms.gle/XQikJsvAfJSbtj5y6"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-600 ..."
            >
              Pre-inscribirse Ahora <ChevronRight size={20} />
            </a>
            <button className="border border-stone-600 hover:border-stone-400 text-stone-300 px-8 py-4 rounded-lg font-medium transition-all">
              Descargar Programa PDF
            </button>
          </div>
        </div>
      </header>

      {/* --- STATS / PROBLEM SECTION (Datos del PDF) --- */}
      <section className="py-20 bg-stone-100">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-slate-800">
                El deporte argentino necesita gestión, no solo voluntad.
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Más del{" "}
                <strong className="text-slate-900">80% de los clubes</strong>{" "}
                son gestionados por voluntarios. La pasión es el motor, pero sin
                herramientas, el crecimiento tiene un techo.
              </p>
              <ul className="space-y-4">
                {[
                  "7 de cada 10 no tiene formación en gestión.",
                  "Solo 3 de cada 10 usa herramientas digitales.",
                  "Dependencia crítica del trabajo voluntario manual.",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-slate-700"
                  >
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <StatCard number="+18.000" label="Clubes en Argentina" />
              <StatCard
                number="200%"
                label="Aumento de eficiencia al digitalizar"
                highlight
              />
              <StatCard number="90hs" label="Carga horaria total" />
              <StatCard number="100%" label="Modalidad Virtual" />
            </div>
          </div>
        </div>
      </section>

      {/* --- SYLLABUS SECTION (Módulos del PDF) --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-orange-600 tracking-widest uppercase mb-2">
              Plan de Estudios
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">
              De la teoría a la acción en 5 pasos
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ModuleCard
              num="01"
              title="Gestión y Marco Institucional"
              desc="Ecosistema deportivo, marco legal, estatutos y gobernanza."
              icon={<ShieldCheck size={24} />}
            />
            <ModuleCard
              num="02"
              title="Finanzas y Sustentabilidad"
              desc="Presupuesto, control financiero y automatización de cobros."
              icon={<TrendingUp size={24} />}
            />
            <ModuleCard
              num="03"
              title="Comunicación y Marketing"
              desc="Branding, redes sociales y fidelización de socios."
              icon={<Users size={24} />}
            />
            <ModuleCard
              num="04"
              title="Transformación Digital"
              desc="Uso de datos, CRM, IA aplicada y digitalización de procesos."
              icon={<Monitor size={24} />}
            />
            <ModuleCard
              num="05"
              title="Proyecto Integrador"
              desc="Diagnóstico y plan estratégico real para tu institución."
              icon={<BookOpen size={24} />}
              highlight
            />
          </div>
        </div>
      </section>

      {/* --- COORDINATOR SECTION --- */}
      <section className="py-20 bg-slate-900 text-stone-200 border-t border-slate-800">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Coordinación Académica
            </h3>
            <p className="text-lg mb-8 italic">
              &quot;El futuro de los clubes no depende solo de lo que pasa en la
              cancha, sino de lo que sucede en sus oficinas.&quot;
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 bg-stone-700 rounded-full flex items-center justify-center text-xl font-bold text-orange-500 border-2 border-slate-600">
                GR
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-lg">
                  Ing. Gonzalo A. Ramos
                </p>
                <p className="text-stone-400 text-sm">
                  Diplomado en Gestión Deportiva CONMEBOL
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-black text-stone-500 py-8 text-center text-sm">
        <p>
          © 2025 Fundación Evolución Antoniana. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  );
}

// Sub-componentes
function StatCard({ number, label, highlight = false }: { number: string, label: string, highlight?: boolean }) {
  return (
    <div className={`p-6 rounded-xl border ${highlight ? 'bg-orange-50 border-orange-100' : 'bg-white border-stone-200'} shadow-sm`}>
      <p className={`text-3xl font-bold mb-1 ${highlight ? 'text-orange-600' : 'text-slate-900'}`}>{number}</p>
      <p className="text-sm text-slate-500 leading-tight">{label}</p>
    </div>
  );
}

function ModuleCard({ num, title, desc, icon, highlight = false }: { num: string, title: string, desc: string, icon: React.ReactNode, highlight?: boolean }) {
  return (
    <div className={`p-8 rounded-2xl border transition-all hover:shadow-lg ${highlight ? 'bg-slate-900 text-white border-slate-800' : 'bg-white border-stone-100 hover:border-orange-200'}`}>
      <div className="flex justify-between items-start mb-6">
        <span className={`text-sm font-bold tracking-widest ${highlight ? 'text-orange-400' : 'text-stone-300'}`}>MÓDULO {num}</span>
        <div className={`${highlight ? 'text-orange-400' : 'text-orange-600'}`}>{icon}</div>
      </div>
      <h4 className={`text-xl font-bold mb-3 ${highlight ? 'text-white' : 'text-slate-900'}`}>{title}</h4>
      <p className={`${highlight ? 'text-stone-400' : 'text-slate-600'} text-sm leading-relaxed`}>{desc}</p>
    </div>
  );
}