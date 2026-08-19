import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, Database, Printer, LineChart, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';

const services = [
  { id: '01', title: 'Creative', desc: 'Campaign strategy, design, and advertising that cuts through noise.', img: '/images/creative-strategy.jpg', icon: PenTool },
  { id: '02', title: 'Targeted Data', desc: 'Audience segments, ZIP targeting, demographics, and household intelligence.', img: '/images/target-data.jpg', icon: Database },
  { id: '03', title: 'Production', desc: 'Premium print fulfillment, direct mail, packaging, and digital execution.', img: '/images/production-line.jpg', icon: Printer },
  { id: '04', title: 'Analytics', desc: 'Campaign metrics, attribution, ROI tracking, and conversion dashboards.', img: '/images/analytics-dashboard.jpg', icon: LineChart },
];

export const CoreCapabilities = () => {
  const [activeId, setActiveId] = useState('01');
  const active = services.find(s => s.id === activeId) || services[0];

  return (
    <section id="services" className="bg-[#F4F3F0] py-24 lg:py-36 relative overflow-hidden">
      {/* Background editorial image */}
      <img 
        src="/images/hero-print.jpg" 
        alt="" 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] object-cover opacity-[0.07] pointer-events-none mix-blend-multiply z-0 rotate-3"
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 lg:mb-24">
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.35em] text-brand mb-3">Core Capabilities</h2>
            <h3 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#0A0A0A] leading-[0.9]">Full-Spectrum <br/><span className="font-editorial italic font-normal text-[#aaa]">Implementation.</span></h3>
          </div>
          <p className="md:text-right md:max-w-xs text-[#555] font-medium text-base leading-relaxed">Interactive exploration. Tap a service to reveal its full strategic depth.</p>
        </div>

        {/* Mobile Accordion */}
        <div className="lg:hidden mb-12 space-y-3">
          {services.map(s => (
            <button 
              key={s.id}
              onClick={() => setActiveId(s.id)}
              className={clsx(
                "w-full text-left p-5 rounded-2xl transition-all duration-300 border",
                activeId === s.id 
                  ? "bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-2xl shadow-black/10" 
                  : "bg-white text-[#0A0A0A] border-[#ddd9d0] hover:border-[#0A0A0A]/20"
              )}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-extrabold tracking-[0.2em] text-brand">{s.id}</span>
                <s.icon className="w-5 h-5" />
              </div>
              <h4 className="text-xl font-black tracking-tight">{s.title}</h4>
              <AnimatePresence>
                {activeId === s.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <p className="pt-4 text-white/70 text-sm font-medium">{s.desc}</p>
                    <img src={s.img} alt={s.title} className="mt-4 w-full h-48 object-cover rounded-xl opacity-90" />
                    <a href="#contact" className="inline-flex items-center gap-2 mt-4 text-brand text-sm font-bold uppercase tracking-widest">Learn More <ArrowUpRight className="w-3 h-3" /> </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>

        {/* Desktop Interactive Panel */}
        <div className="hidden lg:block relative h-[650px]">
          {/* Large image background */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={active.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 rounded-3xl overflow-hidden z-0"
            >
              <img src={active.img} alt={active.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/50 to-transparent"></div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation tabs */}
          <div className="absolute top-0 left-0 bottom-0 z-20 flex flex-col justify-center gap-2 w-[320px] p-8">
            {services.map(s => (
              <button 
                key={s.id}
                onClick={() => setActiveId(s.id)}
                className={clsx(
                  "group text-left p-4 rounded-xl border transition-all duration-300 backdrop-blur-md",
                  activeId === s.id 
                    ? "bg-white/10 border-white/30 text-white shadow-xl shadow-black/20" 
                    : "bg-transparent border-transparent text-white/50 hover:text-white hover:border-white/10 hover:bg-white/5"
                )}
              >
                <div className="flex items-center gap-4 mb-2">
                  <span className={clsx("text-xs font-extrabold tracking-widest", activeId === s.id ? "text-brand" : "text-white/30")}>{s.id}</span>
                  <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center transition-colors", activeId === s.id ? "bg-brand text-white" : "bg-white/10 text-white/50")}>
                    <s.icon className="w-4 h-4" />
                  </div>
                </div>
                <h4 className="text-xl font-black tracking-tight">{s.title}</h4>
              </button>
            ))}
          </div>

          {/* Active Content */}
          <div className="absolute bottom-10 right-10 z-20 max-w-md text-white">
            <AnimatePresence mode="wait">
              <motion.div 
                key={active.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <h4 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4 leading-none">{active.title}</h4>
                <p className="text-xl text-gray-300 font-medium mb-6 leading-relaxed">{active.desc}</p>
                <a href="#contact" className="inline-flex items-center gap-3 bg-brand text-white font-extrabold text-sm uppercase tracking-[0.15em] px-7 py-3 rounded-full hover:bg-white hover:text-[#0A0A0A] transition-colors shadow-xl shadow-brand/20">
                  Learn More <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
