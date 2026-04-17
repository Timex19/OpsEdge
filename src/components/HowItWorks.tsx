// React import removed (automatic JSX runtime) — Children wasn't used
import { motion } from 'framer-motion';
import { MessageSquare, Target, TrendingUp, ChevronRight } from 'lucide-react';
import { AnimatedGrid } from './AnimatedGrid';
export function HowItWorks() {
  const steps = [
  {
    num: '01',
    icon: <MessageSquare className="w-8 h-8 text-brand-cyan" />,
    title: 'Share Your Needs',
    description:
    'We start with a deep dive into your current operations, identifying bottlenecks and areas for immediate improvement.'
  },
  {
    num: '02',
    icon: <Target className="w-8 h-8 text-brand-blue" />,
    title: 'Get a Tailored Strategy',
    description:
    'Our experts design a custom roadmap leveraging industry best practices and modern technological solutions.'
  },
  {
    num: '03',
    icon: <TrendingUp className="w-8 h-8 text-emerald-400" />,
    title: 'Optimize & Scale',
    description:
    'We help implement the strategy, ensuring smooth transitions and measurable performance gains across your network.'
  }];

  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut'
      }
    }
  };
  return (
    <section className="py-28 bg-navy-900 relative overflow-hidden">
      <AnimatedGrid className="opacity-50" />
      <div className="noise-overlay" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}
          className="text-center max-w-3xl mx-auto mb-20">
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            3 Steps to <br className="md:hidden" />
            <span className="text-gradient-blue">Operational Excellence</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl font-light">
            Our proven methodology ensures a seamless transition from assessment
            to execution, delivering rapid ROI.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-100px'
          }}
          className="grid md:grid-cols-3 gap-8 relative">
          
          {/* Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-[4.5rem] left-[15%] right-[15%] h-[2px] z-0 overflow-hidden">
            <div className="w-full h-full bg-slate-800" />
            <motion.div
              initial={{
                x: '-100%'
              }}
              whileInView={{
                x: '100%'
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 2,
                ease: 'easeInOut',
                delay: 0.5
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-cyan to-transparent w-1/2" />
            
          </div>

          {steps.map((step, index) =>
          <motion.div
            key={index}
            variants={itemVariants}
            className="relative z-10 flex flex-col items-center text-center group">
            
              {/* Large Background Number */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-8xl md:text-9xl font-black text-white opacity-[0.03] select-none pointer-events-none transition-opacity duration-500 group-hover:opacity-[0.08]">
                {step.num}
              </div>

              <div className="w-32 h-32 rounded-full glass-card flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-2xl shadow-black/40 relative bg-navy-800/50 border-white/10">
                <div className="absolute inset-0 rounded-full bg-brand-blue/0 group-hover:bg-brand-blue/10 transition-colors duration-500" />
                {step.icon}
              </div>

              <div className="glass-card p-8 rounded-2xl w-full bg-navy-800/30 border-white/5 hover:bg-navy-800/50 transition-colors duration-300">
                <h3 className="text-2xl font-bold text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-slate-400 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>

              {/* Chevron indicator for mobile */}
              {index < steps.length - 1 &&
            <div className="md:hidden mt-8 text-slate-600">
                  <ChevronRight className="w-8 h-8 rotate-90" />
                </div>
            }
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}