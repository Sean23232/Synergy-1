import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, Target, Activity, Map } from 'lucide-react';
import clsx from 'clsx';

const targets = [
  { id: 'zip', label: 'ZIP CODE', desc: 'Hyper-local neighborhood targeting at the postal code level.', icon: MapPin },
  { id: 'radius', label: 'RADIUS', desc: 'Geographic proximity targeting around stores, events, or milestones.', icon: Target },
  { id: 'household', label: 'HOUSEHOLD', desc: 'Family size, home ownership, and life-stage segmentation.', icon: Users },
  { id: 'income', label: 'INCOME', desc: 'Precise household income and spending capacity targeting.', icon: Activity },
];

export const ConsumerConnect = () => {
  const [active, setActive] = useState('zip');

  return (
    <section className="bg-[#F4F3F0] py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <img 
              src="/images/consumer-connect-map.jpg" 
              alt="Data Intelligence" 
              className="w-full h-64 lg:h-80 object-cover rounded-3xl shadow-xl shadow-black/[0.08] mb-10 lg:hidden"
            />

            <span className="text-xs font-extrabold uppercase tracking-[0.35em] text-brand mb-4 block">Consumer Connect</span>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter text-[#0A0A0A] mb-8 leading-[0.9]">REACH YOUR<br/><span className="font-editorial italic font-normal text-[#777]">LOCAL CUSTOMERS.</span></h3>
            
            <p className="text-lg md:text-xl text-[#333] font-medium mb-10 leading-relaxed max-w-lg">
              Our EDDM and saturation-mail solution targets your ideal audience down to the carrier route level — by ZIP, radius, household size, income, age, and more.
            </p>

            <div className="flex flex-col gap-3">
              {targets.map(t => {
                const Icon = t.icon;
                const isActive = active === t.id;
                return (
                  <button 
                    key={t.id}
                    onMouseEnter={() => setActive(t.id)}
                    onClick={() => setActive(t.id)}
                    className={clsx(
                      "flex items-center gap-5 p-5 rounded-2xl text-left transition-all duration-300 border",
                      isActive 
                        ? "bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-xl shadow-black/10" 
                        : "bg-white text-[#0A0A0A] border-[#ddd9d0] hover:border-[#0A0A0A]/30 hover:shadow-md"
                    )}
                  >
                    <div className={clsx("w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors", isActive ? "bg-brand text-white" : "bg-[#F4F3F0] text-[#777]")}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className={clsx("font-extrabold text-lg tracking-tight block", isActive ? "text-white" : "text-[#0A0A0A]")}>{t.label}</span>
                      <span className={clsx("text-sm font-medium leading-snug block", isActive ? "text-white/70" : "text-[#777]")}>{t.desc}</span>
                    </div>
                  </button>
                )
              })}
            </div>

            <a href="#contact" className="inline-block mt-10 bg-brand text-white px-10 py-4 font-extrabold uppercase tracking-[0.15em] text-sm hover:bg-[#0A0A0A] transition-colors shadow-xl shadow-brand/20 rounded-full">
              Discover Consumer Connect
            </a>
          </div>

          <div className="hidden lg:block relative h-[600px] rounded-3xl overflow-hidden bg-[#0A0A0A] border-2 border-[#ddd9d0] shadow-2xl shadow-black/20">
            <img src="/images/consumer-connect-map.jpg" alt="Targeting" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/60"></div>

            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={active}
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.05, y: -10 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center px-10"
                >
                  <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-brand/20 backdrop-blur-md border border-brand/30 flex items-center justify-center shadow-[0_0_60px_rgba(230,57,70,0.3)]">
                    <Map className="w-14 h-14 text-white" />
                  </div>
                  <h4 className="text-5xl font-black tracking-tighter text-white mb-2">{targets.find(t => t.id === active)?.label}</h4>
                  <p className="text-xl text-white/70 font-medium">{targets.find(t => t.id === active)?.desc}</p>
                  <div className="w-16 h-[2px] bg-brand mx-auto mt-6"></div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Animated grid points */}
            <div className="absolute inset-4 grid grid-cols-6 grid-rows-6 gap-2 pointer-events-none">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="rounded-full bg-brand/30 hover:bg-brand/80 transition-colors duration-300" style={{ opacity: 0.1 + Math.random() * 0.9 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
