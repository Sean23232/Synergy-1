import { Phone, MapPin } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="bg-[#F4F3F0] py-28 lg:py-36 relative overflow-hidden">
      {/* Large image background texture */}
      <img 
        src="/images/analytics-dashboard.jpg" 
        alt="" 
        className="absolute right-[-10%] top-[-10%] w-[600px] h-[600px] object-cover opacity-[0.05] pointer-events-none mix-blend-multiply rotate-12 z-0"
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-28">
          <div>
            <h2 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-[#0A0A0A] mb-8 leading-[0.85]">
              Let's<br/>
              <span className="font-editorial italic font-normal text-brand">Synergize.</span>
            </h2>
            <p className="text-xl md:text-2xl text-[#333] font-medium leading-relaxed mb-14 max-w-lg">
              Ready to transform your direct response marketing with data-driven strategy and premium execution?
            </p>

            <div className="space-y-10 mb-14">
              <a href="tel:8889026166" className="flex items-start gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-[#0A0A0A] text-white flex items-center justify-center shadow-xl shadow-black/10 group-hover:bg-brand transition-colors shrink-0">
                  <Phone className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#777] mb-1">Call Us</p>
                  <p className="text-3xl lg:text-4xl font-black text-[#0A0A0A] group-hover:text-brand transition-colors leading-none">888.902.6166</p>
                </div>
              </a>
              
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-[#0A0A0A] text-white flex items-center justify-center shadow-xl shadow-black/10 shrink-0">
                  <MapPin className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#777] mb-1">Visit Us</p>
                  <p className="text-xl lg:text-2xl font-extrabold text-[#0A0A0A] leading-snug">130 E Alton Ave.<br/>Santa Ana, CA 92707</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 lg:p-14 rounded-3xl border border-[#ddd9d0] shadow-xl shadow-black/[0.05] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            
            <h3 className="text-3xl font-black text-[#0A0A0A] mb-2 tracking-tight">Start Your Campaign</h3>
            <p className="text-[#777] font-medium mb-8">Fill out the form below and we'll respond within one business day.</p>
            
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fname" className="block text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#777] mb-2">First Name</label>
                  <input id="fname" type="text" className="w-full bg-[#F4F3F0] border-b-2 border-[#ddd9d0] py-3 text-[#0A0A0A] font-medium focus:border-brand focus:outline-none transition-colors" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="lname" className="block text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#777] mb-2">Last Name</label>
                  <input id="lname" type="text" className="w-full bg-[#F4F3F0] border-b-2 border-[#ddd9d0] py-3 text-[#0A0A0A] font-medium focus:border-brand focus:outline-none transition-colors" placeholder="Doe" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#777] mb-2">Email</label>
                  <input id="email" type="email" className="w-full bg-[#F4F3F0] border-b-2 border-[#ddd9d0] py-3 text-[#0A0A0A] font-medium focus:border-brand focus:outline-none transition-colors" placeholder="john@company.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#777] mb-2">Phone</label>
                  <input id="phone" type="tel" className="w-full bg-[#F4F3F0] border-b-2 border-[#ddd9d0] py-3 text-[#0A0A0A] font-medium focus:border-brand focus:outline-none transition-colors" placeholder="(555) 000-0000" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company" className="block text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#777] mb-2">Company</label>
                  <input id="company" type="text" className="w-full bg-[#F4F3F0] border-b-2 border-[#ddd9d0] py-3 text-[#0A0A0A] font-medium focus:border-brand focus:outline-none transition-colors" placeholder="Company Name" />
                </div>
                <div>
                  <label htmlFor="website" className="block text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#777] mb-2">Website</label>
                  <input id="website" type="url" className="w-full bg-[#F4F3F0] border-b-2 border-[#ddd9d0] py-3 text-[#0A0A0A] font-medium focus:border-brand focus:outline-none transition-colors" placeholder="www.example.com" />
                </div>
              </div>

              <div>
                <label htmlFor="msg" className="block text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#777] mb-2">What can we help you accomplish?</label>
                <textarea id="msg" rows={3} className="w-full bg-[#F4F3F0] border-b-2 border-[#ddd9d0] py-3 text-[#0A0A0A] font-medium focus:border-brand focus:outline-none transition-colors resize-none" placeholder="Tell us about your campaign goals..."></textarea>
              </div>

              <button type="submit" className="w-full bg-[#0A0A0A] text-white font-extrabold uppercase tracking-[0.15em] py-5 rounded-full hover:bg-brand transition-colors shadow-xl shadow-black/10">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
