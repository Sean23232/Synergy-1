import { useState } from 'react';
import { Target, Zap, Database, LayoutDashboard, Briefcase, Users, ArrowUpRight } from 'lucide-react';

const features = [
  { title: 'Strategy-First Thinking', desc: 'Every campaign starts with a clear objective and robust execution plan.', icon: Target },
  { title: '60M+ Audience Database', desc: 'Access to one of the most comprehensive consumer and business data platforms.', icon: Database },
  { title: 'All Under One Roof', desc: 'Creative, data, production, and analytics seamlessly integrated.', icon: Zap },
  { title: 'Direct-Response Experts', desc: 'Decades of specialized experience in driving immediate action.', icon: Briefcase },
  { title: 'Measurable Analytics', desc: 'Transparent reporting tying spend directly to campaign results.', icon: LayoutDashboard },
  { title: 'Experienced Professionals', desc: 'A dedicated team focused on continuous optimization.', icon: Users },
];

export const WhySynergy = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#F4F3F0] py-28 lg:py-36 relative overflow-hidden border-t border-b border-[#ddd9d0]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center max-w-4xl mx-auto mb-20 lg:mb-24">
          <span className="text-xs font-extrabold uppercase tracking-[0.35em] text-brand mb-4 block">The Synergy Difference</span>
          <h3 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#0A0A0A] leading-[0.9]">Why Partner<br/> <span className="font-editorial italic font-normal text-[#777]">With Us.</span></h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            const isHovered = hoveredIndex === i;
            return (
              <div 
                key={i}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={clsx(
                  "group p-8 lg:p-10 rounded-3xl bg-white border transition-all duration-300 relative overflow-hidden shadow-sm shadow-black/[0.03] hover:shadow-xl hover:shadow-black/[0.08]",
                  isHovered ? "border-brand/30 -translate-y-2" : "border-[#ddd9d0]"
                )}
              >
                <div className={clsx("w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300", isHovered ? "bg-brand text-white shadow-lg shadow-brand/30" : "bg-[#F4F3F0] text-[#777]")}>
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-black text-[#0A0A0A] mb-3 tracking-tight">{f.title}</h4>
                <p className="text-[#555] font-medium leading-relaxed">{f.desc}</p>
                <div className={clsx("mt-6 pt-6 border-t transition-colors duration-300 flex items-center gap-2 text-sm font-extrabold uppercase tracking-widest", isHovered ? "border-brand/20 text-brand" : "border-[#ddd9d0] text-[#999]")}>
                  Learn More <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

function clsx(...args: any[]) {
  return args.filter(Boolean).join(' ');
}
