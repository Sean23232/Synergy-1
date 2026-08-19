export const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          <div>
            <img 
              src="https://synergydr.com/wp-content/uploads/2015/11/SynergyLogo-10.svg" 
              alt="Synergy" 
              className="h-10 mb-6 opacity-90"
            />
            <p className="text-[#999] text-sm font-medium leading-relaxed max-w-xs">
              Direct response marketing built around creativity, data, production, and measurable results.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.3em] text-brand mb-6">Navigation</h4>
            <ul className="space-y-3 text-sm text-[#aaa] font-medium">
              <li><a href="#services" className="hover:text-white hover:underline underline-offset-4 decoration-brand transition-colors">Services</a></li>
              <li><a href="#case-studies" className="hover:text-white hover:underline underline-offset-4 decoration-brand transition-colors">Case Studies</a></li>
              <li><a href="#contact" className="hover:text-white hover:underline underline-offset-4 decoration-brand transition-colors">About & Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.3em] text-brand mb-6">Capabilities</h4>
            <ul className="space-y-3 text-sm text-[#aaa] font-medium">
              <li><a href="#services" className="hover:text-white hover:underline underline-offset-4 decoration-brand transition-colors">Creative Strategy</a></li>
              <li><a href="#contact" className="hover:text-white hover:underline underline-offset-4 decoration-brand transition-colors">Targeted Data</a></li>
              <li><a href="#contact" className="hover:text-white hover:underline underline-offset-4 decoration-brand transition-colors">Print Production</a></li>
              <li><a href="#contact" className="hover:text-white hover:underline underline-offset-4 decoration-brand transition-colors">Campaign Analytics</a></li>
              <li><a href="#contact" className="hover:text-white hover:underline underline-offset-4 decoration-brand transition-colors">Consumer Connect</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.3em] text-brand mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-[#aaa] font-medium">
              <li><a href="tel:8889026166" className="text-white font-extrabold hover:text-brand transition-colors">888.902.6166</a></li>
              <li>130 E Alton Ave.<br/>Santa Ana, CA 92707</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#666] font-medium">
            &copy; {new Date().getFullYear()} Synergy Direct Response. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-[#666] font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
