// React import removed (automatic JSX runtime) — Children wasn't used
import { motion } from 'framer-motion';
import {
  Network,
  PackageSearch,
  ShoppingCart,
  Truck,
  Cpu,
  Workflow,
  ArrowRight } from
'lucide-react';
export function Services() {
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };
  return (
    <section id="services" className="py-28 bg-slate-50 relative">
      <div className="container-custom">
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
          className="max-w-3xl mb-16">
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 mb-6 tracking-tight">
            Comprehensive <br />
            <span className="text-brand-blue">Consulting Services</span>
          </h2>
          <p className="text-slate-600 text-xl font-light">
            End-to-end solutions designed to build resilient, agile, and
            cost-effective supply chains.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-50px'
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Row 1: Large + Small */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 bg-navy-900 rounded-3xl p-10 relative overflow-hidden group"
            whileHover={{ translateY: -6 }}>
            
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:bg-brand-blue/30 transition-colors duration-500" />
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 border border-white/10">
                <Network className="w-8 h-8 text-brand-cyan" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">
                Supply Chain Strategy
              </h3>
              <div className="text-sm text-brand-cyan mb-4">Align network design to business outcomes — reduce cost and improve service.</div>
              <p className="text-slate-300 text-lg font-light max-w-md mb-8">
                Align your supply chain with business goals through
                comprehensive network design, strategic planning, and risk
                mitigation frameworks.
              </p>
              <div className="mt-auto flex items-center text-brand-cyan font-medium gap-2 group-hover:gap-4 transition-all cursor-pointer w-max">
                Explore Strategy <ArrowRight className="w-5 h-5" />
              </div>
            </div>
            {/* Decorative pattern */}
            <svg
              className="absolute bottom-0 right-0 w-1/2 h-1/2 opacity-10 pointer-events-none"
              viewBox="0 0 100 100">
              
              <pattern
                id="dots"
                x="0"
                y="0"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse">
                
                <circle
                  cx="2"
                  cy="2"
                  r="1.5"
                  fill="currentColor"
                  className="text-white" />
                
              </pattern>
              <rect x="0" y="0" width="100%" height="100%" fill="url(#dots)" />
            </svg>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
            whileHover={{ translateY: -6 }}>
            
            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue to-brand-cyan opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-brand-blue/10 transition-colors">
              <PackageSearch className="w-7 h-7 text-brand-blue" />
            </div>
            <h3 className="text-2xl font-bold text-navy-900 mb-2">
              Inventory Optimization
            </h3>
            <div className="text-sm text-brand-blue mb-3">Reduce working capital while improving availability.</div>
            <p className="text-slate-600 font-light leading-relaxed">
              Balance service levels and working capital with advanced
              forecasting and inventory positioning.
            </p>
          </motion.div>

          {/* Row 2: Small + Large */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
            whileHover={{ translateY: -6 }}>
            
            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue to-brand-cyan opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-brand-blue/10 transition-colors">
              <ShoppingCart className="w-7 h-7 text-brand-blue" />
            </div>
            <h3 className="text-2xl font-bold text-navy-900 mb-2">
              Procurement & Sourcing
            </h3>
            <div className="text-sm text-brand-blue mb-3">Drive sustainable cost reduction through supplier strategy and negotiation.</div>
            <p className="text-slate-600 font-light leading-relaxed">
              Reduce spend and mitigate supplier risk with strategic sourcing
              and category management.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="md:col-span-2 bg-navy-900 rounded-3xl p-10 relative overflow-hidden group"
            whileHover={{ translateY: -6 }}>
            
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-cyan/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 group-hover:bg-brand-cyan/30 transition-colors duration-500" />
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 border border-white/10">
                <Truck className="w-8 h-8 text-brand-cyan" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">
                Logistics & Distribution
              </h3>
              <div className="text-sm text-brand-cyan mb-4">Lower freight and handling costs while improving throughput and service.</div>
              <p className="text-slate-300 text-lg font-light max-w-md mb-8">
                Optimize freight spend, warehouse operations, and final-mile
                delivery networks for maximum efficiency and customer
                satisfaction.
              </p>
              <div className="mt-auto flex items-center text-brand-cyan font-medium gap-2 group-hover:gap-4 transition-all cursor-pointer w-max">
                Explore Logistics <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </motion.div>

          {/* Row 3: Small + Small (centered or spanning to fit grid) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-1 bg-white rounded-3xl p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
            whileHover={{ translateY: -6 }}>
            
            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue to-brand-cyan opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-brand-blue/10 transition-colors">
              <Cpu className="w-7 h-7 text-brand-blue" />
            </div>
            <h3 className="text-2xl font-bold text-navy-900 mb-2">
              Digital Transformation
            </h3>
            <div className="text-sm text-brand-blue mb-3">Turn data into decisions — practical analytics and system enablement.</div>
            <p className="text-slate-600 font-light leading-relaxed">
              Evaluate and implement modern supply chain technologies, from ERPs
              to advanced analytics.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-1 bg-white rounded-3xl p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
            whileHover={{ translateY: -6 }}>
            
            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue to-brand-cyan opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-brand-blue/10 transition-colors">
              <Workflow className="w-7 h-7 text-brand-blue" />
            </div>
            <h3 className="text-2xl font-bold text-navy-900 mb-2">
              Workflow Automation
            </h3>
            <div className="text-sm text-brand-blue mb-3">Reduce cycle times and human error through targeted automation.</div>
            <p className="text-slate-600 font-light leading-relaxed">
              Streamline manual processes and increase visibility with robotic
              process automation and integrations.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>);

}