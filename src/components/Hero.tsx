import { ArrowDown, ChevronRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-[#F4F3F0] flex flex-col justify-between isolate">
      {/* Background editorial imagery layered */}
      <div className="absolute inset-0 z-0">
        <img src="/images/hero-print.jpg" alt="" className="w-full h-full object-cover opacity-[0.15] mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F3F0]/60 via-[#F4F3F0]/30 to-[#F4F3F0]/90"></div>
      </div>

      <div className="absolute top-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full bg-brand/[0.05] blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#0A0A0A]/[0.04] blur-[120px] pointer-events-none z-0"></div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 sm:px-8 lg:px-16 pt-28 pb-20 text-center max-w-6xl mx-auto">
        <div className="mb-8 animate-in fade-in duration-700 slide-in-from-bottom-3">
          <img src="https://synergydr.com/wp-content/uploads/2015/11/SynergyLogo-10.svg" alt="Synergy" className="h-14 md:h-20 w-auto mx-auto drop-shadow-lg opacity-95" />
        </div>

        <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-black uppercase tracking-tighter text-[#0A0A0A] mb-6 leading-[0.82] text-balance">
          Ignite <br />
          <span className="italic font-editorial font-normal text-brand text-6xl md:text-8xl lg:text-9xl tracking-normal">Your</span><br />
          Brand.
        </h1>
        
        <p className="max-w-2xl text-xl md:text-2xl lg:text-[1.65rem] text-[#444] font-medium tracking-wide mb-12 leading-relaxed text-balance">
          Direct response marketing built around creativity, data, production, and measurable results.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center">
          <a href="#contact" className="group inline-flex items-center justify-center gap-3 bg-[#0A0A0A] px-10 py-5 text-base font-extrabold text-white transition-all hover:bg-brand hover:scale-[1.03] uppercase tracking-[0.15em] shadow-2xl shadow-black/15 rounded-full w-full sm:w-auto">
            Let's Synergize <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#services" className="group inline-flex items-center justify-center px-10 py-5 text-base font-extrabold text-[#0A0A0A] transition-all hover:text-brand uppercase tracking-[0.15em] underline underline-offset-8 decoration-1 decoration-brand/30 hover:decoration-brand w-full sm:w-auto">
            Explore Services
          </a>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-2 text-[#777] pb-10 animate-bounce">
        <span className="text-[10px] uppercase tracking-[0.45em] font-black">Scroll</span>
        <ArrowDown className="w-4 h-4" />
      </div>
    </section>
  );
};
