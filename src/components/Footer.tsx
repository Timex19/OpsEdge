import { Linkedin, Twitter, Mail, MapPin, Phone, ArrowUp } from "lucide-react";
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <footer className="bg-navy-900 pt-20 pb-10 relative">
      {/* Gradient Top Border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-blue to-transparent opacity-50" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div>
            <a href="#" className="flex items-center gap-3 group">
              {/* logo image - replace src with actual provided PNG when available */}
              <img
                src="/src/assets/Logo.webp"
                alt="OpsEdge logo"
                className="w-20 h-auto block"
              />
            </a>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Independent supply chain consulting firm dedicated to maximizing
              operational performance and driving sustainable growth.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-300 hover:text-white hover:bg-brand-blue hover:border-brand-cyan hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] hover:-translate-y-1 transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-300 hover:text-white hover:bg-brand-blue hover:border-brand-cyan hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] hover:-translate-y-1 transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-300 hover:text-white hover:bg-brand-blue hover:border-brand-cyan hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] hover:-translate-y-1 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {[
                "Supply Chain Strategy",
                "Inventory Optimization",
                "Procurement & Sourcing",
                "Logistics & Distribution",
                "Digital Transformation",
                "Workflow Automation",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-brand-cyan transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {[
                "About Us",
                "Careers",
                "Case Studies",
                "Insights & Blog",
                "Press & Media",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-brand-cyan transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 text-sm group">
                <MapPin className="w-5 h-5 text-brand-blue flex-shrink-0 group-hover:text-brand-cyan transition-colors" />
                <span>
                  100 Innovation Drive
                  <br />
                  Suite 400
                  <br />
                  Chicago, IL 60601
                </span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm group">
                <Phone className="w-5 h-5 text-brand-blue flex-shrink-0 group-hover:text-brand-cyan transition-colors" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm group">
                <Mail className="w-5 h-5 text-brand-blue flex-shrink-0 group-hover:text-brand-cyan transition-colors" />
                <span>hello@opsedge.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} OpsEdge Consulting LLC. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <button
              onClick={scrollToTop}
              className="ml-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
