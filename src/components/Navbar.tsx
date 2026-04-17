import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'Services',
    href: '#services'
  },
  {
    name: 'Case Studies',
    href: '#case-studies'
  },
  {
    name: 'Insights',
    href: '#insights'
  },
  {
    name: 'FAQ',
    href: '#faq'
  }];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
      
      {/* Subtle gradient line when scrolled */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent transition-opacity duration-300 ${isScrolled ? 'opacity-100' : 'opacity-0'}`} />
      

      <div className="container-custom flex items-center justify-between relative z-10">
        <a href="#" className="flex items-center gap-3 group">
          {/* logo image - replace src with actual provided PNG when available */}
          <img src="/src/assets/Logo.webp" alt="OpsEdge logo" className="w-20 h-auto block" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
          <a
            key={link.name}
            href={link.href}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group py-2">
            
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-cyan transition-all duration-300 group-hover:w-full rounded-full" />
            </a>
          )}
          <button className="relative overflow-hidden bg-brand-blue hover:bg-brand-light text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/40 flex items-center gap-1 group">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-cyan/0 via-white/20 to-brand-cyan/0 -translate-x-full group-hover:animate-[marquee_1.5s_ease-in-out_infinite]" />
            <span className="relative z-10 flex items-center gap-1">
              Book a Consultation
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          
          {mobileMenuOpen ?
          <X className="w-6 h-6" /> :

          <Menu className="w-6 h-6" />
          }
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen &&
      <motion.div
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="absolute top-full left-0 right-0 bg-navy-900 border-b border-white/10 p-6 md:hidden flex flex-col gap-4 shadow-2xl">
        
          {navLinks.map((link) =>
        <a
          key={link.name}
          href={link.href}
          className="text-base font-medium text-slate-300 hover:text-white py-2 border-b border-white/5"
          onClick={() => setMobileMenuOpen(false)}>
          
              {link.name}
            </a>
        )}
          <button className="bg-brand-blue text-white px-5 py-3 rounded-lg text-sm font-medium mt-4 w-full">
            Contact Us
          </button>
        </motion.div>
      }
    </header>);

}