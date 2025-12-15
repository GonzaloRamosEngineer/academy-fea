import React from 'react';
import { 
  BookOpen, Users, TrendingUp, ShieldCheck, Monitor, ChevronRight, 
  Star, BarChart3, Trophy, ArrowRight, CheckCircle2, Play, 
  HelpCircle, Instagram, Linkedin, Mail, Globe 
} from 'lucide-react';

export default function AcademyLanding() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500 selection:text-white overflow-x-hidden">
      
      {/* --- BACKGROUND FX (Malla Cuántica Azul) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black"></div>
        {/* Línea de horizonte azul */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
        </div>
      </div>

      {/* --- NAVBAR FLOTANTE --- */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-lg">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]">
              EA
            </div>
            <span className="font-bold text-white tracking-wide">ACADEMY</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#programa" className="hover:text-cyan-400 transition-colors">Programa</a>
            <a href="#metodologia" className="hover:text-cyan-400 transition-colors">Metodología</a>
            <a href="#mentor" className="hover:text-cyan-400 transition-colors">Mentor</a>
          </div>
          <a href="https://forms.gle/XQikJsvAfJSbtj5y6" target="_blank" className="bg-white/5 hover:bg-blue-600/20 hover:border-blue-500/50 text-white px-4 py-2 rounded-full text-xs font-bold transition-all border border-white/10 shadow-lg">
            CAMPUS VIRTUAL
          </a>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative z-10 pt-40 pb-20 lg:pt-52 lg:pb-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center">
            
            {/* Badge Tech Azul */}
            <div className="inline-flex items-center gap-2 py-1.5 px-4 bg-blue-900/30 border border-blue-500/30 rounded-full mb-8 animate-fade-in backdrop-blur-md shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-cyan-400 text-xs font-bold tracking-[0.2em] uppercase">Inscripciones Cohorte 2025</span>
            </div>

            {/* Titulo Masivo */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-8 text-white tracking-tight">
              Gestión Deportiva <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600">
                Next-Gen.
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-slate-400 mb-12 max-w-3xl leading-relaxed font-light">
              La era del voluntarismo puro terminó. <br className="hidden md:block"/>
              Bienvenido a la primera <strong>Diplomatura de Alto Rendimiento</strong> diseñada para digitalizar tu club de punta a punta.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
              <a 
                href="https://forms.gle/XQikJsvAfJSbtj5y6" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-blue-700 hover:bg-blue-600 text-white rounded-xl font-bold text-lg transition-all shadow-[0_0_40px_-10px_rgba(29,78,216,0.5)] flex items-center justify-center gap-3 overflow-hidden"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                <span>Aplicar Ahora</span>
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              
              <button className="px-8 py-4 bg-slate-900 border border-slate-800 hover:border-cyan-500/30 text-slate-300 rounded-xl font-medium text-lg transition-all flex items-center justify-center gap-2 hover:bg-slate-800/50">
                <Play size={18} className="fill-current" /> Ver Trailer (Pronto)
              </button>
            </div>

            {/* Social Proof */}
            <div className="mt-16 pt-8 border-t border-white/5 flex flex-col items-center">
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">Stack Tecnológico Educativo</p>
              <div className="flex gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="text-xl font-bold text-white">Google <span className="font-normal">for Nonprofits</span></div>
                <div className="text-xl font-bold text-white">Classroom</div>
                <div className="text-xl font-bold text-white">Meet</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* --- INFINITE MARQUEE (CINTA CORREDORA AZUL) --- */}
      <div className="w-full bg-blue-700 overflow-hidden py-3 rotate-1 md:rotate-1 scale-105 z-20 relative shadow-2xl shadow-blue-900/50">
        <div className="whitespace-nowrap flex gap-8 animate-scroll text-white font-black uppercase tracking-wider text-sm md:text-base">
          {Array(10).fill("TRANSFORMACIÓN DIGITAL • GESTIÓN DEPORTIVA • LIDERAZGO • INNOVACIÓN •").map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </div>
      </div>

      {/* --- BENTO GRID STATS --- */}
      <section className="relative z-10 py-32 bg-slate-950" id="metodologia">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-cyan-500 font-bold tracking-[0.2em] uppercase mb-4 text-sm">El Problema Real</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                El modelo del siglo XX <br/>
                <span className="text-slate-500">ya no funciona.</span>
              </h3>
            </div>
            <p className="text-slate-400 max-w-md text-right md:text-left">
              Los datos son alarmantes. La brecha entre los clubes que gestionan datos y los que gestionan &quot;a ojo&quot; es cada vez mayor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-[500px]">
            {/* Card Grande 1 */}
            <div className="col-span-1 md:col-span-2 row-span-2 bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-3xl border border-white/10 flex flex-col justify-between group hover:border-blue-500/30 transition-colors shadow-lg">
              <div>
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mb-6 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                  <BarChart3 />
                </div>
                <h4 className="text-4xl font-bold text-white mb-2">80%</h4>
                <p className="text-slate-400 text-lg">De los clubes son gestionados exclusivamente por voluntarios sin herramientas profesionales.</p>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden mt-8">
                <div className="h-full bg-blue-600 w-[80%] shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
              </div>
            </div>

            {/* Card Mediana */}
            <div className="col-span-1 md:col-span-1 row-span-1 bg-slate-900 p-6 rounded-3xl border border-white/10 flex flex-col justify-center items-center text-center hover:bg-slate-800/50 transition-colors">
              <Trophy className="text-yellow-500 mb-4 h-10 w-10" />
              <span className="text-3xl font-bold text-white">+18.000</span>
              <p className="text-xs text-slate-500 uppercase mt-2">Clubes en Argentina</p>
            </div>

            {/* Card Mediana Color (Azul Eléctrico) */}
            <div className="col-span-1 md:col-span-1 row-span-1 bg-blue-700 p-6 rounded-3xl border border-blue-500 flex flex-col justify-center text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400 rounded-full blur-[50px] opacity-20 -translate-y-10 translate-x-10 group-hover:opacity-30 transition-opacity"></div>
              <TrendingUp className="mb-4 h-8 w-8 text-cyan-200 relative z-10" />
              <p className="font-bold text-xl leading-tight relative z-10">Eficiencia Operativa</p>
              <span className="text-4xl font-black mt-2 relative z-10">+200%</span>
            </div>

             {/* Card Larga Horizontal */}
             <div className="col-span-1 md:col-span-2 row-span-1 bg-slate-900/50 p-6 rounded-3xl border border-white/5 flex items-center justify-between backdrop-blur-sm hover:border-white/10 transition-colors">
               <div>
                  <h5 className="text-white font-bold text-lg mb-1">Brecha Digital</h5>
                  <p className="text-slate-400 text-sm">7 de cada 10 dirigentes no tienen formación tech.</p>
               </div>
               <div className="w-16 h-16 rounded-full border-4 border-red-500/20 flex items-center justify-center text-red-500 font-bold">
                 70%
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CURRICULUM ACCORDION (DETAILED) --- */}
      <section className="relative z-10 py-32 bg-black" id="programa">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-cyan-500 font-bold tracking-[0.2em] uppercase mb-4 text-sm">Plan de Estudios</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Ingeniería Institucional</h3>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
              Un recorrido de 12 semanas diseñado quirúrgicamente para ir de la teoría a la implementación real.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            <AccordionItem 
              module="01"
              title="Gestión Deportiva Moderna & Marco Legal"
              duration="Semana 1-2"
              content="Analizamos el ecosistema deportivo actual. Personería jurídica, estatutos, asambleas y responsabilidades civiles. Cómo blindar legalmente a la institución."
            />
            <AccordionItem 
              module="02"
              title="Administración, Finanzas & Sustentabilidad"
              duration="Semana 3-4"
              content="Presupuestos reales, flujo de caja y control de gestión. Estrategias para diversificar ingresos más allá de la cuota social. Modelos de sponsoreo moderno."
            />
            <AccordionItem 
              module="03"
              title="Marketing Deportivo & Fan Engagement"
              duration="Semana 5-6"
              content="De 'socios' a 'comunidad'. Branding institucional, gestión de redes sociales y campañas de fidelización. Cómo llenar la cancha y las redes."
            />
            <AccordionItem 
              module="04"
              title="Transformación Digital & Data (Core)"
              duration="Semana 7-8"
              content="El corazón del programa. Implementación de CRM, digitalización de carnets, automatización de cobranzas y uso de IA para la gestión diaria."
            />
            <AccordionItem 
              module="05"
              title="Proyecto Integrador Final"
              duration="Semana 9-12"
              content="No hay examen teórico. Desarrollarás un Plan de Transformación real para tu club, tutoreado por expertos, listo para presentar a tu comisión directiva."
              isLast
            />
          </div>
        </div>
      </section>

      {/* --- COORDINATOR PROFILE --- */}
      <section className="py-24 bg-slate-900 border-y border-white/5" id="mentor">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="relative">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl relative z-10 bg-slate-800 flex items-center justify-center">
                 {/* Placeholder for Photo */}
                 <span className="text-6xl">👨‍💻</span>
              </div>
              <div className="absolute inset-0 bg-blue-600 blur-[80px] opacity-20"></div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="inline-block px-3 py-1 bg-slate-800 rounded text-xs text-cyan-400 font-bold mb-4 uppercase tracking-wider border border-slate-700">
                Coordinador Académico
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Ing. Gonzalo A. Ramos</h3>
              <p className="text-slate-400 mb-6 italic text-lg">
                &quot;El futuro de los clubes no depende solo de lo que pasa en la cancha, sino de lo que sucede en sus oficinas.&quot;
              </p>
              <div className="space-y-2 text-sm text-slate-500">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <CheckCircle2 size={16} className="text-cyan-500"/> Diplomado en Gestión Deportiva CONMEBOL
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <CheckCircle2 size={16} className="text-cyan-500"/> Experto en Transformación Digital UTN
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <CheckCircle2 size={16} className="text-cyan-500"/> Fundador Fundación EA
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24 bg-slate-950">
        <div className="container mx-auto px-6 max-w-3xl">
          <h3 className="text-3xl font-bold text-white mb-12 text-center">Preguntas Frecuentes</h3>
          <div className="space-y-6">
            <FaqItem q="¿Necesito conocimientos previos de programación?" a="Absolutamente no. La diplomatura es de gestión. Aprenderás a USAR la tecnología, no a programarla." />
            <FaqItem q="¿Es 100% online?" a="Sí. Las clases sincrónicas quedan grabadas en nuestro Campus (Google Classroom) para que las veas cuando puedas." />
            <FaqItem q="¿Entregan certificado?" a="Sí, certificado oficial emitido por la Fundación Evolución Antoniana con validación en blockchain (próximamente)." />
            <FaqItem q="¿Puedo aplicar si no soy dirigente?" a="Sí. El programa está abierto a socios, deportistas, periodistas y cualquier persona que quiera profesionalizar su perfil en la industria deportiva." />
          </div>
        </div>
      </section>

      {/* --- FINAL CTA (Azul Eléctrico) --- */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-blue-700"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-40 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-transparent to-transparent"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">
            ¿Listo para jugar en primera?
          </h2>
          <p className="text-blue-100 text-xl mb-12 max-w-2xl mx-auto">
            Las plazas son limitadas para garantizar el seguimiento personalizado de los proyectos. No te quedes en el banco.
          </p>
          <a 
            href="https://forms.gle/XQikJsvAfJSbtj5y6" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-blue-700 hover:bg-slate-100 px-10 py-5 rounded-xl font-bold text-xl transition-transform hover:scale-105 shadow-2xl shadow-blue-900/50"
          >
            Asegurar mi cupo ahora <ArrowRight />
          </a>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 pt-20 pb-10 border-t border-white/5 text-slate-400 text-sm">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center font-bold text-white border border-white/10">F</div>
                <span className="font-bold text-white text-lg">Fund. Evolución Antoniana</span>
              </div>
              <p className="max-w-xs mb-6">
                Impulsando la profesionalización del deporte en el Norte Grande a través de la educación y la tecnología.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all"><Instagram size={18}/></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all"><Linkedin size={18}/></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all"><Mail size={18}/></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Plataforma</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Campus Virtual</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Soporte Alumno</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Comunidad Discord</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Legal</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Términos y Condiciones</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Reglamento Académico</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2025 Fundación EA.</p>
            <div className="flex items-center gap-2 opacity-50">
              <Globe size={14}/>
              <span>Salta, Argentina</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- SUB COMPONENTS ---

function AccordionItem({ module, title, duration, content, isLast = false }: { module: string, title: string, duration: string, content: string, isLast?: boolean }) {
  return (
    <div className={`group border-l-2 border-slate-800 hover:border-cyan-500 pl-6 py-4 transition-all duration-300 ${isLast ? '' : 'mb-8'}`}>
      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
        <span className="text-xs font-bold text-cyan-500 tracking-widest uppercase">Módulo {module}</span>
        <span className="hidden md:block w-1 h-1 bg-slate-700 rounded-full"></span>
        <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 group-hover:text-cyan-200 transition-colors">{duration}</span>
      </div>
      <h4 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{title}</h4>
      <p className="text-slate-400 leading-relaxed max-w-2xl">{content}</p>
    </div>
  );
}

function FaqItem({ q, a }: { q: string, a: string }) {
  return (
    <div className="border border-white/10 rounded-xl p-6 hover:bg-white/5 transition-colors cursor-default hover:border-blue-500/30">
      <div className="flex items-start gap-4">
        <HelpCircle className="text-blue-500 shrink-0 mt-1" size={20} />
        <div>
          <h5 className="text-lg font-bold text-white mb-2">{q}</h5>
          <p className="text-slate-400 leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}