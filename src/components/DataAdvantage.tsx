import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

export const DataAdvantage = () => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true } as any);

  // Generate decorative circles behind stats
  const circles = Array.from({ length: 6 }, (_, i) => (
    <div 
      key={i} 
      className="absolute rounded-full border border-[#ccc8bf] bg-[#F4F3F0]" 
      style={{
        width: `${60 + i * 60}px`,
        height: `${60 + i * 60}px`,
        top: `${20 + i * 15}%`,
        left: `${10 + i * 14}%`,
        opacity: 0.4 - i * 0.05,
      }}
    />
  ));

  return (
    <section className="bg-[#F4F3F0] py-28 lg:py-36 relative overflow-hidden border-t border-b border-[#ddd9d0]" ref={ref}>
      {/* Subtle decorative circles */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-60">
        {circles}
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center">
        <h2 className="text-xs font-extrabold uppercase tracking-[0.35em] text-brand mb-4">Data Intelligence</h2>
        <h3 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#0A0A0A] mb-16 leading-[0.9]">
          THE RIGHT MESSAGE.<br />
          <span className="font-editorial italic font-normal text-[#888]">TO THE RIGHT AUDIENCE.</span>
        </h3>

        <div className="flex flex-col items-center gap-12">
          <div className="relative inline-block">
            {/* Large decorative image behind number */}
            <img 
              src="/images/target-data.jpg" 
              alt="Data Analytics" 
              className="absolute -top-32 -left-48 w-80 h-80 object-cover rounded-full opacity-[0.15] mix-blend-multiply blur-sm pointer-events-none"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="relative z-10"
            >
              <div className="text-8xl md:text-[10rem] font-black tracking-tighter text-[#0A0A0A] leading-none mb-2">
                {inView ? <CountUp end={60} duration={2.5} /> : "0"}M<span className="text-brand">+</span>
              </div>
              <div className="w-24 h-[2px] bg-brand mx-auto mb-2"></div>
              <p className="text-xl md:text-2xl font-extrabold uppercase tracking-[0.2em] text-[#555]">Homes & Businesses</p>
              <p className="text-base text-[#777] font-medium">in our database</p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12 max-w-4xl w-full mt-12">
            {[
              { value: 60, label: 'Million Homes', sub: 'Household-level targeting' },
              { value: 60, label: 'Million Businesses', sub: 'B2B and enterprise reach' },
              { value: 100, label: '% Verified', sub: 'Real-time data validation' },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-[#ddd9d0] shadow-sm shadow-black/[0.03]"
              >
                <div className="text-5xl md:text-6xl font-black text-[#0A0A0A] mb-2 tracking-tighter leading-none">
                  {inView ? <CountUp end={item.value} duration={2} suffix={item.value === 100 ? '%' : 'M'} /> : "0"}
                </div>
                <p className="text-sm font-extrabold uppercase tracking-[0.15em] text-[#0A0A0A] mb-1">{item.label}</p>
                <p className="text-sm text-[#777] font-medium">{item.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
