import { useState, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    quote: "Synergy didn't just give us a campaign; they gave us a scalable, repeatable growth engine that transformed our business model.",
    name: "Michael Chen",
    company: "Director of Marketing, Growth Dynamics",
    context: "Direct Mail Campaign",
  },
  {
    quote: "The level of targeting they achieved with our direct mail was unprecedented. We saw measurable ROI within the first 30 days of launch.",
    name: "Sarah Jenkins",
    company: "VP Sales, Hearth & Home Retail",
    context: "Audience Targeting",
  },
  {
    quote: "Creative that actually converts. They understand the delicate balance between premium design and hard-hitting direct response.",
    name: "David Ross",
    company: "CEO, Financial Partners Inc.",
    context: "Creative Strategy",
  },
];

export const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [currentIndex, setCurrentIndex] = useState(0);

  if (emblaApi) {
    emblaApi.on('select', () => setCurrentIndex(emblaApi.selectedScrollSnap()));
  }

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="bg-[#0A0A0A] text-white py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }}></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <span className="text-xs font-extrabold uppercase tracking-[0.35em] text-brand mb-4 block">Client Feedback</span>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">What They<br/>Say.</h3>
            <p className="text-[#aaa] font-medium text-lg leading-relaxed mb-8">Testimonials from businesses that have transformed their direct response marketing with Synergy.</p>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-2xl font-black text-white tracking-tighter leading-none">0{currentIndex + 1} <span className="text-brand">/</span> 0{testimonials.length}</span>
            </div>
            
            <div className="flex gap-3">
              <button onClick={scrollPrev} aria-label="Previous" className="p-4 border-2 border-white/10 rounded-full hover:border-brand hover:text-brand hover:bg-brand/10 transition-all text-white">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button onClick={scrollNext} aria-label="Next" className="p-4 border-2 border-white/10 rounded-full hover:border-brand hover:text-brand hover:bg-brand/10 transition-all text-white">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="lg:col-span-8 overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((t, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 pl-4">
                  <div className="pl-8 lg:pl-16 border-l-2 border-brand/40">
                    <blockquote className="text-2xl md:text-4xl lg:text-[2.5rem] font-editorial italic font-normal leading-[1.15] text-white mb-10 tracking-tight text-balance">
                      "{t.quote}"
                    </blockquote>
                    <div 
                      className="flex items-center gap-4 bg-white/[0.05] border border-white/10 rounded-2xl p-5 backdrop-blur-sm"
                    >
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand to-[#ff8f96] flex items-center justify-center text-white font-black text-xl shrink-0 shadow-lg shadow-brand/20">
                        {t.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-black text-white tracking-tight text-lg leading-none">{t.name}</p>
                        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand mb-1">{t.company}</p>
                        <p className="text-xs text-[#999] font-medium">{t.context}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
