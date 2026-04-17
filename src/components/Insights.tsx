import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
export function Insights() {
  const articles = [
  {
    category: 'Strategy',
    date: 'Oct 12, 2023',
    title:
    'Navigating Supply Chain Disruptions in 2024: A Comprehensive Guide',
    excerpt:
    'Key strategies for building resilience against geopolitical shifts, natural disasters, and economic volatility in global networks.',
    // image sourced from Unsplash (query-based) - suitable: warehouses / supply chain
    imageUrl: 'https://plus.unsplash.com/premium_photo-1661963318752-c7e105de9362?q=80&w=1199&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Ds',
    isFeatured: true
  },
  {
    category: 'Technology',
    date: 'Sep 28, 2023',
    title: 'The ROI of AI in Demand Forecasting',
    excerpt:
    'How machine learning models are outperforming traditional statistical methods.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1744625362322-d8073e0d7271?q=80&w=1243&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    isFeatured: false
  },
  {
    category: 'Sustainability',
    date: 'Sep 15, 2023',
    title: 'Reducing Scope 3 Emissions',
    excerpt:
    'Practical steps to measure and reduce carbon footprint across logistics.',
    imageUrl: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    isFeatured: false
  }];

  return (
    <section id="insights" className="py-28 bg-white">
      <div className="container-custom">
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
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 mb-6 tracking-tight">
              Latest <span className="text-brand-blue">Insights</span>
            </h2>
            <p className="text-slate-600 text-xl font-light">
              Expert perspectives on supply chain trends, technology, and
              operational excellence.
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
            className="text-brand-blue flex items-center gap-2 hover:text-navy-900 transition-colors font-medium whitespace-nowrap pb-2 border-b border-transparent hover:border-navy-900">
            
            View All Articles <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Article */}
          <motion.article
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
            className="lg:col-span-2 group cursor-pointer rounded-3xl border border-slate-200 overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col relative">
            
            {/* Hover Gradient Border Effect */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
              style={{
                padding: '2px'
              }}>
              
              <div className="w-full h-full bg-white rounded-[calc(1.5rem-2px)]" />
            </div>

            <div className="relative aspect-[2/1] overflow-hidden m-2 rounded-2xl">
              <img src={articles[0].imageUrl} alt={articles[0].title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              {/* subtle overlay for legibility */}
              <div className="absolute inset-0 bg-navy-900/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>

            <div className="p-8 flex flex-col flex-grow relative z-10 bg-white m-2 mt-0 rounded-b-2xl">
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                <span className="font-bold text-brand-blue uppercase tracking-wider">
                  {articles[0].category}
                </span>
                <span>•</span>
                <span>{articles[0].date}</span>
              </div>
              <h3 className="text-3xl font-bold text-navy-900 mb-4 group-hover:text-brand-blue transition-colors leading-tight">
                {articles[0].title}
              </h3>
              <p className="text-slate-600 text-lg font-light mb-6">
                {articles[0].excerpt}
              </p>
              <span className="mt-auto text-brand-blue font-semibold flex items-center gap-2 group-hover:gap-4 transition-all w-max">
                Read Article <ArrowRight className="w-5 h-5" />
              </span>
            </div>
          </motion.article>

          {/* Smaller Articles */}
          <div className="flex flex-col gap-8">
            {articles.slice(1).map((article, index) =>
            <motion.article
              key={index}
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
                delay: 0.2 + index * 0.2
              }}
              className="group cursor-pointer rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-500 flex flex-col relative h-full">
              
                <div
                className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                style={{
                  padding: '2px'
                }}>
                
                  <div className="w-full h-full bg-white rounded-[calc(1.5rem-2px)]" />
                </div>

                <div className="relative aspect-[16/9] overflow-hidden m-2 rounded-2xl">
                  <img src={article.imageUrl} alt={article.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[marquee_2s_ease-in-out_infinite]" />
                </div>

                <div className="p-6 flex flex-col flex-grow relative z-10 bg-white m-2 mt-0 rounded-b-2xl">
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                    <span className="font-bold text-brand-blue uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-brand-blue transition-colors leading-tight">
                    {article.title}
                  </h3>
                  <p className="text-slate-600 font-light mb-4 line-clamp-2 text-sm">
                    {article.excerpt}
                  </p>
                  <span className="mt-auto text-brand-blue font-semibold flex items-center gap-1 group-hover:gap-2 transition-all text-sm w-max">
                    Read <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.article>
            )}
          </div>
        </div>
      </div>
    </section>);

}