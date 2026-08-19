import { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const caseStudies = [
  {
    client: 'Fired Pie',
    objective: 'Increase Local Sales & Traffic',
    strategy: 'Consumer Connect EDDM',
    result: '30% Sales Increase',
    metric: '30%',
    image: '/images/client-firedpie.jpg',
    desc: 'A targeted saturation direct response campaign delivered measurable growth for a local premium pie brand.',
  },
  {
    client: 'Hearing Planet',
    objective: 'High-Value Lead Generation',
    strategy: 'Targeted Direct Response',
    result: '37% Conversion Rate',
    metric: '37%',
    image: '/images/client-hearing.jpg',
    desc: 'Targeted audience modeling and premium creative execution generated exceptional conversion results.',
  },
];

export const CaseStudies = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section id="case-studies" className="bg-[#F4F3F0] py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.35em] text-brand mb-3">Featured Work</h2>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter text-[#0A0A0A] leading-[0.9]">Case Studies</h3>
          </div>
          <div className="flex gap-3">
            <button onClick={scrollPrev} aria-label="Previous" className="p-4 border-2 border-[#0A0A0A]/10 rounded-full hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-all text-[#0A0A0A]">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button onClick={scrollNext} aria-label="Next" className="p-4 border-2 border-[#0A0A0A]/10 rounded-full hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-all text-[#0A0A0A]">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-5">
            {caseStudies.map((study, index) => (
              <div key={index} className="flex-[0_0_100%] md:flex-[0_0_75%] lg:flex-[0_0_60%] pl-5">
                <a href="#contact" className="group block relative bg-white rounded-3xl overflow-hidden shadow-lg shadow-black/[0.05] border border-[#ddd9d0] hover:shadow-2xl hover:shadow-black/[0.1] transition-all duration-300 hover:-translate-y-2">
                  <div className="grid md:grid-cols-2 h-[500px] md:h-[450px]">
                    <div className="relative overflow-hidden h-64 md:h-full">
                      <img src={study.image} alt={study.client} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0A0A0A]/20 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#F4F3F0]"></div>
                    </div>
                    
                    <div className="p-8 lg:p-10 flex flex-col justify-between bg-[#F4F3F0]/50">
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-xs font-extrabold tracking-[0.2em] text-brand uppercase">{study.strategy}</span>
                          <span className="w-1 h-1 rounded-full bg-[#ccc8bf]"></span>
                          <span className="text-xs font-bold text-[#777] uppercase tracking-wider">{study.objective}</span>
                        </div>
                        <h4 className="text-5xl lg:text-7xl font-black tracking-tighter text-[#0A0A0A] mb-3 leading-none">{study.client}</h4>
                        <p className="text-[#555] font-medium leading-relaxed">{study.desc}</p>
                      </div>
                      <div className="mt-8 pt-6 border-t-2 border-[#ddd9d0] flex items-end justify-between gap-4">
                        <div>
                          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#777] mb-1">Result</p>
                          <p className="text-3xl lg:text-4xl font-black text-brand leading-none">{study.metric}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center group-hover:bg-brand transition-colors">
                          <ArrowUpRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
