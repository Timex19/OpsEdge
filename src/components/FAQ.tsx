import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
export function FAQ() {
  const faqs = [
  {
    question: 'What industries do you specialize in?',
    answer:
    'We have deep expertise across manufacturing, retail, e-commerce, healthcare, and consumer goods. Our methodologies are adaptable to complex supply chains in various sectors.'
  },
  {
    question: 'How long does a typical consulting engagement last?',
    answer:
    'Engagements vary based on scope. A rapid assessment might take 3-4 weeks, while a full network optimization or digital transformation project can span 3-6 months.'
  },
  {
    question: 'Do you help with implementation, or just strategy?',
    answer:
    'We provide end-to-end support. We believe a strategy is only as good as its execution, so we actively partner with your team during the implementation phase to ensure success.'
  },
  {
    question: 'How do you measure the ROI of your services?',
    answer:
    'We establish clear KPIs at the start of every project—such as cost reduction, inventory turnover, or order fulfillment rates—and track these metrics rigorously throughout our engagement.'
  },
  {
    question: 'Are you affiliated with specific software vendors?',
    answer:
    'No. As an independent consultancy, we provide unbiased recommendations for technology solutions that best fit your specific operational needs and budget.'
  }];

  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="py-28 bg-slate-50 border-t border-slate-200">
      <div className="container-custom max-w-4xl">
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
          className="text-center mb-16">
          
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6 tracking-tight">
            Frequently Asked <span className="text-brand-blue">Questions</span>
          </h2>
          <p className="text-slate-600 text-xl font-light">
            Everything you need to know about working with OpsEdge.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const num = (index + 1).toString().padStart(2, '0');
            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 10
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  delay: index * 0.1
                }}
                className={`rounded-2xl border overflow-hidden transition-all duration-300 relative ${isOpen ? 'bg-blue-50/50 border-brand-blue/30 shadow-md' : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300'}`}>
                
                {/* Active Gradient Border Left */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-blue to-brand-cyan transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} />
                

                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between focus:outline-none">
                  
                  <div className="flex items-center gap-6">
                    <span
                      className={`text-sm font-bold font-mono transition-colors duration-300 ${isOpen ? 'text-brand-blue' : 'text-slate-300'}`}>
                      
                      {num}
                    </span>
                    <span
                      className={`text-lg font-semibold transition-colors duration-300 ${isOpen ? 'text-navy-900' : 'text-slate-700'}`}>
                      
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 flex-shrink-0 ml-4 ${isOpen ? 'bg-brand-blue/10' : 'bg-slate-100'}`}>
                    
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-blue' : 'text-slate-400'}`} />
                    
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen &&
                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0
                    }}
                    animate={{
                      height: 'auto',
                      opacity: 1
                    }}
                    exit={{
                      height: 0,
                      opacity: 0
                    }}
                    transition={{
                      duration: 0.3,
                      ease: 'easeInOut'
                    }}>
                    
                      <div className="px-8 pb-6 pl-[4.5rem] text-slate-600 font-light leading-relaxed text-lg">
                        {faq.answer}
                      </div>
                    </motion.div>
                  }
                </AnimatePresence>
              </motion.div>);

          })}
        </div>
      </div>
    </section>);

}