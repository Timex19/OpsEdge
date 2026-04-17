import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, BarChart3, Globe, Network } from 'lucide-react';
import { AnimatedGrid } from './AnimatedGrid';
function AnimatedCounter({
  end,
  suffix = '',
  duration = 2000




}: {end: number;suffix?: string;duration?: number;}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true
  });
  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    let animationFrame: number;
    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      if (progress < duration) {
        const nextCount = Math.min(end, Math.floor(progress / duration * end));
        setCount(nextCount);
        animationFrame = requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };
    animationFrame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>);

}
export function Hero() {
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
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
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-navy-900">
      {/* Background Gradients & Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <AnimatedGrid />
        <div className="noise-overlay" />

        {/* Ambient Spotlight */}
        <motion.div
          animate={{
            x: ['-20%', '20%', '-20%'],
            y: ['-20%', '20%', '-20%']
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute top-1/4 left-1/4 w-[800px] h-[800px] rounded-full bg-brand-blue/10 blur-[150px]" />
        
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-brand-cyan/10 blur-[120px]" />
      </div>

      <div className="container-custom relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 pt-12 lg:pt-0">
          
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border-brand-cyan/30">
            
            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
            <span className="text-xs font-semibold text-brand-cyan uppercase tracking-widest">
              Independent Supply Chain Consulting
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold text-white leading-[1.05] mb-8 tracking-tighter">
            
            Optimize Your <br />
            <span className="text-gradient-blue">Supply Chain.</span>
            <br />
            Maximize <span className="font-light italic">Performance.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-slate-400 mb-10 leading-relaxed max-w-2xl font-light">
            
            OpsEdge is your trusted partner for operational excellence. We
            deliver tailored strategies to reduce costs, mitigate risks, and
            scale your global operations.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-5 mb-16">
            
            <button className="bg-brand-blue hover:bg-brand-light text-white px-8 py-4 rounded-full font-medium transition-all shadow-lg shadow-brand-blue/25 hover:shadow-brand-blue/40 flex items-center justify-center gap-2 group text-lg">
              Book a Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="glass hover:bg-white/10 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center justify-center text-lg">
              View Services
            </button>
          </motion.div>

          {/* Animated Stats Row */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
            
            <div>
              <div className="text-3xl font-bold text-white mb-1">
                <AnimatedCounter end={150} suffix="+" />
              </div>
              <div className="text-sm text-slate-400">Global Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">
                $<AnimatedCounter end={2} suffix=".4B" />
              </div>
              <div className="text-sm text-slate-400">Value Optimized</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">
                <AnimatedCounter end={98} suffix="%" />
              </div>
              <div className="text-sm text-slate-400">Client Retention</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Content - Floating Cards + CEO portrait */}
        <div className="lg:col-span-5 relative h-[640px] hidden lg:block">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 1.2,
              delay: 0.5,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="absolute inset-0">
            
            {/* Center Main Card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 animated-border-wrapper rounded-2xl z-20 animate-float shadow-2xl shadow-brand-blue/20">
              <div className="animated-border-content p-8">
                <div className="w-14 h-14 rounded-xl bg-brand-blue/20 flex items-center justify-center mb-6">
                  <BarChart3 className="w-7 h-7 text-brand-light" />
                </div>
                <h3 className="text-white font-semibold mb-2 text-lg">
                  Efficiency Gain
                </h3>
                <div className="flex items-end gap-2">
                  <span className="text-5xl font-bold text-brand-cyan">
                    +32%
                  </span>
                  <span className="text-sm text-slate-400 mb-2">avg. ROI</span>
                </div>
              </div>
            </div>

            {/* CEO portrait moved to the Founder section; removed here to declutter the hero */}

            {/* Top Right Card */}
            <div className="absolute top-[10%] right-[5%] w-56 glass-card rounded-xl p-5 z-10 animate-float-delayed backdrop-blur-2xl bg-white/5 border-white/20">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-emerald-400" />
                </div>
                <span className="text-sm font-medium text-white">
                  Global Reach
                </span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <motion.div
                  initial={{
                    width: 0
                  }}
                  animate={{
                    width: '85%'
                  }}
                  transition={{
                    duration: 1.5,
                    delay: 1
                  }}
                  className="h-full bg-emerald-400 rounded-full" />
                
              </div>
            </div>

            {/* Bottom Left Card */}
            <div className="absolute bottom-[15%] left-[0%] w-60 glass-card rounded-xl p-5 z-30 animate-float-fast backdrop-blur-2xl bg-white/5 border-white/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <Network className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">
                    Network Opt.
                  </h4>
                  <p className="text-xs text-brand-cyan mt-1">
                    Active Analysis...
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Connection Lines */}
            <svg
              className="absolute inset-0 w-full h-full z-0"
              style={{
                pointerEvents: 'none'
              }}>
              
              <motion.path
                initial={{
                  pathLength: 0,
                  opacity: 0
                }}
                animate={{
                  pathLength: 1,
                  opacity: 0.3
                }}
                transition={{
                  duration: 2,
                  delay: 1
                }}
                d="M 150 300 Q 250 150 400 300 T 550 200"
                fill="none"
                stroke="#06B6D4"
                strokeWidth="1.5"
                strokeDasharray="6 6" />
              
              <circle
                cx="150"
                cy="300"
                r="4"
                fill="#06B6D4"
                className="animate-pulse" />
              
              <circle
                cx="400"
                cy="300"
                r="4"
                fill="#3B82F6"
                className="animate-pulse" />
              
            </svg>
          </motion.div>
        </div>
      </div>
    </section>);

}