import { useState } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

export const ProofResults = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  const stats = [
    { value: '30%', label: 'Sales increase for Fired Pie', desc: 'A targeted Consumer Connect EDDM campaign delivered measurable growth.', metricId: 0 },
    { value: '37%', label: 'Conversion rate for Hearing Planet', desc: 'Highly targeted direct response with premium creative execution.', metricId: 1 },
    { value: '60%', label: 'Targeted with 54K prospects', desc: 'Precision audience modeling reached over 54,000 qualified prospects.', metricId: 2 },
  ];

  return (
    <section className="bg-[#FFFBF5] py-24 lg:py-36 relative overflow-hidden border-t border-b border-[#ddd9d0]">
      {/* Subtle decorative arrows */}
      <div className="absolute top-8 right-8 opacity-[0.06] pointer-events-none select-none">
        <ArrowDown className="w-64 h-64 text-[#0A0A0A] rotate-[-25deg]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center max-w-4xl mx-auto mb-20 lg:mb-28">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.35em] text-brand mb-4">Results That Speak</h2>
          <h3 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-[#0A0A0A] leading-[0.85] mb-6">THE PROOF IS<br/><span className="font-editorial italic font-normal text-[#aaa]">IN THE PUDDING.</span></h3>
          <p className="text-xl lg:text-2xl text-[#333] font-medium leading-relaxed">Measured outcomes. Real campaigns. Hard numbers that matter.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <div 
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`group bg-white p-10 lg:p-14 rounded-3xl border shadow-sm shadow-black/[0.03] transition-all duration-300 hover:shadow-2xl hover:shadow-black/[0.08] hover:-translate-y-2 ${hovered === i ? 'border-brand/20' : 'border-[#ddd9d0]'}`}
            >
              <div className="flex items-start justify-between mb-8">
                <div className="text-7xl lg:text-9xl font-black text-[#0A0A0A] leading-none tracking-tighter transition-colors duration-300 group-hover:text-brand">{stat.value}</div>
                <ArrowUpRight className="w-8 h-8 text-[#ccc8bf] group-hover:text-brand transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <h4 className="text-2xl lg:text-3xl font-black text-[#0A0A0A] tracking-tight mb-4 leading-tight">{stat.label}</h4>
              <p className="text-[#555] font-medium leading-relaxed text-lg">{stat.desc}</p>
              <div className={`mt-8 h-[3px] w-16 rounded-full transition-colors duration-300 ${hovered === i ? 'bg-brand' : 'bg-[#ddd9d0]'}`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
