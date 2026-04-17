export function TrustBar() {
  const companies = [
  'Acme Corp',
  'GlobalTech',
  'Nexus Industries',
  'Vertex Logistics',
  'Quantum Supply',
  'AeroDynamics',
  'Stark Industries',
  'Wayne Enterprises'];

  // Duplicate for seamless marquee
  const marqueeItems = [...companies, ...companies];
  return (
    <section className="py-16 bg-white border-b border-slate-200 overflow-hidden">
      <div className="container-custom mb-10">
        <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">
          Trusted by Industry Leaders Worldwide
        </p>
      </div>

      {/* Marquee Container with Fade Masks */}
      <div
        className="relative w-full max-w-7xl mx-auto"
        style={{
          maskImage:
          'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
        }}>
        
        <div className="flex w-[200%] animate-marquee hover:[animation-play-state:paused]">
          {marqueeItems.map((company, index) =>
          <div
            key={index}
            className="flex-1 flex justify-center items-center px-8">
            
              <div className="px-6 py-3 rounded-full border border-slate-100 bg-slate-50/50 text-xl md:text-2xl font-bold text-slate-400 whitespace-nowrap hover:text-brand-blue hover:border-brand-blue/20 hover:bg-brand-blue/5 transition-all duration-300 cursor-default">
                {company}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}