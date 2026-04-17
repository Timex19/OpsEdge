import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { AnimatedGrid } from './AnimatedGrid';
function AnimatedMetric({
  end,
  suffix = '',
  prefix = '',
  decimals = 0





}: {end: number;suffix?: string;prefix?: string;decimals?: number;}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true
  });
  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    let animationFrame: number;
    const duration = 2000;
    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      if (progress < duration) {
        const nextCount = progress / duration * end;
        setCount(nextCount);
        animationFrame = requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };
    animationFrame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, isInView]);
  return (
    <span ref={ref}>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>);

}
export function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="py-28 bg-navy-900 relative overflow-hidden">
      
      <AnimatedGrid className="opacity-40" />
      <div className="noise-overlay" />

      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="max-w-2xl">
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              Proven <span className="text-gradient-blue">Results</span>
            </h2>
            <p className="text-slate-400 text-xl font-light">
              We don't just provide recommendations; we deliver measurable
              impact. See how we've transformed operations for our clients.
            </p>
          </motion.div>
          <motion.button
            initial={{
              opacity: 0,
              x: 20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="text-white flex items-center gap-2 hover:text-brand-cyan transition-colors font-medium whitespace-nowrap pb-2 border-b border-transparent hover:border-brand-cyan">
            
            View All Case Studies <ArrowUpRight className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="space-y-8">
          {/* Hero Case Study */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30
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
            className="animated-border-wrapper rounded-3xl group cursor-pointer">
            
            <div className="animated-border-content p-8 md:p-12 flex flex-col md:flex-row items-center gap-12 bg-navy-800/80 backdrop-blur-xl">
              <div className="w-full md:w-1/3 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10 pb-8 md:pb-0 md:pr-12">
                <span className="text-sm font-bold text-brand-cyan uppercase tracking-widest mb-4 block">
                  Global Manufacturer
                </span>
                <div className="text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-2">
                  <AnimatedMetric end={32} suffix="%" />
                </div>
                <span className="text-lg text-slate-400 font-medium">
                  Cost Reduction
                </span>
              </div>
              <div className="w-full md:w-2/3">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                  Restructuring a fragmented supplier network to eliminate
                  production delays.
                </h3>
                <p className="text-slate-400 text-lg font-light leading-relaxed mb-8">
                  By consolidating suppliers and implementing a dynamic routing
                  algorithm, we reduced freight costs significantly while
                  improving on-time delivery rates from 78% to 96%.
                </p>
                <div className="flex items-center text-brand-cyan font-medium gap-2 group-hover:gap-4 transition-all">
                  Read Full Case Study <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2-Column Case Studies */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{
                opacity: 0,
                y: 30
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.6,
                delay: 0.2
              }}
              className="glass-card rounded-3xl p-8 relative overflow-hidden group hover:bg-white/10 transition-colors border-white/10 cursor-pointer">
              
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-500" />
              <span className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-6 block">
                E-commerce Retailer
              </span>
              <div className="mb-8">
                <div className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">
                  <AnimatedMetric end={2.5} suffix="x" decimals={1} />
                </div>
                <span className="text-slate-400 font-medium">
                  Throughput Increase
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">
                Warehouse layout optimization and WMS upgrade.
              </h3>
              <div className="mt-8 flex items-center text-emerald-400 font-medium gap-2 group-hover:gap-4 transition-all">
                View Details <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                y: 30
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.6,
                delay: 0.4
              }}
              className="glass-card rounded-3xl p-8 relative overflow-hidden group hover:bg-white/10 transition-colors border-white/10 cursor-pointer">
              
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-500" />
              <span className="text-sm font-bold text-purple-400 uppercase tracking-widest mb-6 block">
                Healthcare Provider
              </span>
              <div className="mb-8">
                <div className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">
                  <AnimatedMetric end={99.9} suffix="%" decimals={1} />
                </div>
                <span className="text-slate-400 font-medium">
                  Inventory Accuracy
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">
                Implementing real-time visibility across 50+ facilities.
              </h3>
              <div className="mt-8 flex items-center text-purple-400 font-medium gap-2 group-hover:gap-4 transition-all">
                View Details <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>);

}