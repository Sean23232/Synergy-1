import { ArrowRight } from 'lucide-react';

export const VisualBreak = () => {
  return (
    <section className="relative h-[65vh] min-h-[500px] w-full overflow-hidden flex items-center justify-center bg-[#0A0A0A]">
      <img 
        src="/images/production-line.jpg" 
        alt="Premium Production" 
        className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-[#0A0A0A]/80"></div>
      
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h2 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white mb-10 leading-[0.85]">
          Make Great<br/>
          <span className="font-editorial italic font-normal text-brand tracking-normal">Things Happen.</span>
        </h2>
        <a href="#contact" className="group inline-flex items-center justify-center bg-brand text-white px-10 py-5 text-base font-extrabold uppercase tracking-[0.15em] transition-all hover:bg-white hover:text-[#0A0A0A] shadow-2xl shadow-brand/25 rounded-full">
          Start A Conversation <ArrowRight className="w-5 h-5 ml-3 transition-transform group-hover:translate-x-2" />
        </a>
      </div>
    </section>
  );
};
