import { motion } from 'framer-motion';
import jesseImg from '../assets/OpsEdge-CEO.png';

export function Founder() {
  return (
    <section id="founder" className="py-24 bg-white">
      <div className="container-custom grid md:grid-cols-2 gap-8 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Leadership</h2>

          <p className="text-slate-700 mb-6">OpsEdge creates sustainable advantage by improving how organizations operate—reducing costs, raising quality, and enhancing customer value. Backed by Fortune 500 experience and professional training, we deliver OpEx services focused on financial impact, operational sustainability, and strategic cultural transformation. See our Services page or schedule a conversation to discuss your opportunity.</p>

          <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-navy-900/5 rounded-lg">
              <div className="text-2xl font-bold text-brand-blue">20+</div>
              <div className="text-sm text-slate-600">Years Experience</div>
            </div>
            <div className="p-4 bg-navy-900/5 rounded-lg">
              <div className="text-2xl font-bold text-brand-blue">$2B+</div>
              <div className="text-sm text-slate-600">Value Delivered</div>
            </div>
            <div className="p-4 bg-navy-900/5 rounded-lg">
              <div className="text-2xl font-bold text-brand-blue">98%</div>
              <div className="text-sm text-slate-600">Client Retention</div>
            </div>
          </div>

          <div className="prose max-w-none text-slate-700">
            <p><strong>Short bio:</strong> Jesse Thalin is a seasoned Operations and Supply Chain leader with deep expertise in end-to-end supply chain optimization. Backed by formal education from the University of St. Thomas and Bethel University, along with Lean Six Sigma and Six Sigma Black Belt certifications, he brings a powerful blend of strategic insight and hands-on execution.</p>

            <p>Previously serving as Supply Chain Director at Breg, Jesse led high-impact initiatives including a 26% reduction in inventory and a 30% decrease in shrink, while overseeing operations across 3,500 locations and more than 250 field representatives. Known for driving real business outcomes, he is passionate about helping organizations achieve operational excellence through innovation, collaboration, and data-driven decision-making.</p>
          </div>

          <div className="mt-8">
            <a href="#services" className="inline-flex items-center gap-3 bg-brand-blue text-white px-5 py-3 rounded-full shadow-lg hover:shadow-brand-blue/40 transition">Book a Consultation</a>
          </div>
        </div>

        <motion.div whileHover={{ scale: 1.02 }} className="order-1 md:order-2 flex items-center justify-center">
          <div className="w-[320px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 p-1 relative bg-gradient-to-br from-brand-blue to-brand-cyan">
            {/* Gradient frame (brand blue → cyan) with inner dark card */}
            <div className="bg-navy-900 rounded-xl overflow-hidden">
              <div className="w-full h-72 overflow-hidden bg-navy-800">
                <img src={jesseImg} alt="Jesse Thalin - Founder & CEO" className="w-full h-full object-cover object-top portrait-glow" />
              </div>
              <div className="p-4 text-center">
                <div className="font-semibold text-white">Jesse Thalin - MBA, MBB, LSSBB</div>
                <div className="text-sm text-slate-400">Founder & CEO</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
