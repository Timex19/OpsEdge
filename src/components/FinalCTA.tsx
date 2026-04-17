import { motion } from 'framer-motion';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { AnimatedGrid } from './AnimatedGrid';
export function FinalCTA() {
  return (
    <section className="py-32 relative overflow-hidden bg-navy-900">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <AnimatedGrid className="opacity-60" />
        <div className="noise-overlay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full max-h-[600px] rounded-full bg-brand-blue/20 blur-[150px]" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="animated-border-wrapper rounded-[2.5rem] max-w-5xl mx-auto shadow-2xl shadow-brand-blue/20">
          
          <div className="animated-border-content p-12 md:p-20 text-center relative overflow-hidden bg-navy-900/90 backdrop-blur-2xl">
            {/* Decorative corner gradients */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-brand-cyan/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-brand-blue/30 rounded-full blur-3xl" />

            {/* Floating Pills */}
            <motion.div
              animate={{
                y: [-10, 10, -10]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="absolute top-12 left-12 hidden md:flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-xs font-semibold text-brand-cyan uppercase tracking-wider">
              
              AI-Powered
            </motion.div>
            <motion.div
              animate={{
                y: [10, -10, 10]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1
              }}
              className="absolute bottom-16 right-12 hidden md:flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-xs font-semibold text-brand-light uppercase tracking-wider">
              
              Global Scale
            </motion.div>
            <motion.div
              animate={{
                y: [-5, 5, -5]
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5
              }}
              className="absolute top-20 right-20 hidden lg:flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              
              Real-Time Analytics
            </motion.div>

            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8 tracking-tighter relative z-10 leading-[1.1]">
              Ready to Transform Your <br className="hidden md:block" />
              <span className="text-gradient-blue">Supply Chain?</span>
            </h2>

            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto relative z-10 font-light leading-relaxed">
              Stop letting inefficiencies drain your margins. Partner with
              OpsEdge to build a resilient, scalable, and high-performing
              operational network.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
              <button className="w-full sm:w-auto bg-brand-blue hover:bg-brand-light text-white px-10 py-5 rounded-full font-semibold transition-all shadow-lg shadow-brand-blue/25 hover:shadow-brand-blue/40 flex items-center justify-center gap-3 group text-lg">
                Schedule a Call
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto glass hover:bg-white/10 text-white px-10 py-5 rounded-full font-semibold transition-all flex items-center justify-center gap-3 text-lg border-white/20">
                <PhoneCall className="w-6 h-6" />
                Contact OpsEdge
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}