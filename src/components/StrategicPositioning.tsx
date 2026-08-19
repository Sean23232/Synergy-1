import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export const StrategicPositioning = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2, triggerOnce: true } as any);

  const words = ["CREATIVE", "DATA", "PRODUCTION", "ANALYTICS"];

  return (
    <section className="bg-[#F4F3F0] py-28 lg:py-40 px-5 sm:px-8 lg:px-16 relative overflow-hidden border-b border-[#ddd9d0]" ref={ref}>
      {/* Subtle image texture */}
      <img 
        src="/images/creative-strategy.jpg" 
        alt="" 
        className="absolute top-0 left-0 w-60 h-60 object-cover opacity-[0.05] pointer-events-none z-0 mix-blend-multiply rotate-[-8deg] -translate-x-12 -translate-y-12"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-7">
            <span className="text-xs font-extrabold uppercase tracking-[0.35em] text-brand mb-6 block">Strategic Positioning</span>
            <h2 className="text-6xl md:text-8xl lg:text-[7rem] font-black tracking-tighter text-[#0A0A0A] mb-8 leading-[0.85]">
              Your Goals.<br/>
              <span className="font-editorial italic font-normal text-[#777] text-5xl md:text-7xl lg:text-8xl leading-[1.1]">Our Expertise.</span>
            </h2>
            <p className="text-lg md:text-xl text-[#444] font-medium leading-relaxed max-w-2xl mb-8">
              We preserve the essence of direct response while elevating its presentation. Strategy-first thinking combined with modern technology, premium creative execution, and transparent performance analytics.
            </p>
            <a href="#contact" className="inline-flex items-center gap-3 text-[#0A0A0A] font-extrabold text-sm uppercase tracking-[0.2em] group hover:text-brand transition-colors underline underline-offset-8 decoration-2 decoration-brand/30 hover:decoration-brand">
              Start a Conversation <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
          
          <div className="lg:col-span-5 flex flex-col gap-3 lg:pt-16">
            {words.map((word, i) => (
              <motion.div
                key={word}
                initial={{ opacity: 0, x: 30, scale: 0.98 }}
                animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group flex items-center gap-5 py-3 border-b border-[#ddd9d0] hover:border-brand/50 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-brand/30 group-hover:bg-brand transition-colors flex-shrink-0"></div>
                <span className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-widest text-[#0A0A0A]/90 group-hover:text-brand transition-colors whitespace-nowrap leading-none">
                  {word}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
