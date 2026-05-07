// Main app: Navbar, Hero, composition. Mounts the page and re-runs lucide on every render.
const { useEffect: ___useEffect, useState: ___useState, useRef: ___useRef } = React;

function Navbar() {
  const [open, setOpen] = ___useState(false);
  const [scrolled, setScrolled] = ___useState(false);
  ___useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    { label: 'Modalities', href: '#' },
    { label: 'Agent IKAI', href: 'agent-ikai.html' },
    { label: 'Solutions', href: '#' },
    { label: 'Industries', href: '#' },
    { label: 'Resources', href: '#' },
    { label: 'Pricing', href: 'pricing.html' },
  ];
  return (
    <header className={`sticky top-0 z-50 transition-colors ${scrolled ? 'bg-[#070B1A]/85 backdrop-blur-xl border-b border-[#1F2742]/80' : 'bg-transparent border-b border-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <window.Logo />
        <nav className="hidden lg:flex items-center gap-7">
          {links.map(l => (
            <a key={l.label} href={l.href} className="text-sm text-[#8A93AB] hover:text-[#E8ECF4] transition relative group flex items-center gap-1">
              {l.label}
              {(l.label === 'Modalities' || l.label === 'Solutions' || l.label === 'Resources') && (
                <i data-lucide="chevron-down" className="w-3 h-3 opacity-60"></i>
              )}
              {l.label === 'Agent IKAI' && (
                <span className="ml-1 px-1.5 py-0.5 rounded font-mono text-[9px] uppercase tracking-[0.15em] bg-[#7C5CFF]/15 text-[#7C5CFF] ring-1 ring-[#7C5CFF]/30">new</span>
              )}
            </a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <a href="#" className="text-sm text-[#8A93AB] hover:text-[#E8ECF4] transition">Sign in</a>
          <button className="px-4 py-2 rounded-lg bg-[#00D9FF] text-[#070B1A] text-sm font-semibold hover:bg-[#5fe7ff] transition flex items-center gap-1.5 glow-cyan">
            Book Demo <i data-lucide="arrow-right" className="w-3.5 h-3.5"></i>
          </button>
        </div>
        <button onClick={() => setOpen(o => !o)} className="lg:hidden w-9 h-9 rounded-lg ring-1 ring-[#1F2742] flex items-center justify-center">
          <i data-lucide={open ? 'x' : 'menu'} className="w-4 h-4 text-[#E8ECF4]"></i>
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-[#1F2742] bg-[#070B1A]">
          <div className="px-6 py-4 space-y-3">
            {links.map(l => (
              <a key={l.label} href={l.href} className="block text-[#E8ECF4] text-sm py-1.5">{l.label}</a>
            ))}
            <div className="pt-3 border-t border-[#1F2742] flex gap-2">
              <a href="#" className="flex-1 text-center px-4 py-2 rounded-lg ring-1 ring-[#1F2742] text-sm">Sign in</a>
              <button className="flex-1 px-4 py-2 rounded-lg bg-[#00D9FF] text-[#070B1A] text-sm font-semibold">Book Demo</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background grid + glows */}
      <div className="absolute inset-0 grid-bg pointer-events-none"></div>
      <div className="absolute -top-40 -left-32 w-[40rem] h-[40rem] rounded-full bg-[#00D9FF]/10 blur-3xl pointer-events-none"></div>
      <div className="absolute -top-32 right-0 w-[34rem] h-[34rem] rounded-full bg-[#7C5CFF]/12 blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 pt-12 sm:pt-16 lg:pt-20 pb-24 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT */}
          <div className="lg:col-span-7">
            <a href="#" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full ring-1 ring-[#00D9FF]/40 bg-[#00D9FF]/5 hover:bg-[#00D9FF]/10 transition mb-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D9FF]">NEW</span>
              <span className="w-1 h-1 rounded-full bg-[#00D9FF]/60"></span>
              <span className="text-xs text-[#E8ECF4]">v2 release · multimodal fusion engine</span>
              <i data-lucide="arrow-right" className="w-3 h-3 text-[#00D9FF]"></i>
            </a>

            <h1 className="text-[40px] leading-[1.05] sm:text-5xl lg:text-[64px] lg:leading-[1.04] font-bold tracking-[-0.025em] text-[#E8ECF4]" style={{textWrap:'balance'}}>
              Synthetic media is everywhere.
              <br className="hidden sm:block" />
              <span className="text-[#8A93AB]">Your defenses shouldn't be </span>
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#00D9FF] to-[#7C5CFF] bg-clip-text text-transparent">single-modal</span>
                <span className="absolute left-0 right-0 -bottom-1 h-px bg-gradient-to-r from-[#00D9FF]/60 to-[#7C5CFF]/60"></span>
              </span>
              <span className="text-[#8A93AB]">.</span>
            </h1>

            <p className="mt-7 text-lg text-[#8A93AB] max-w-xl leading-relaxed" style={{textWrap:'pretty'}}>
              Forensic-grade verification across image, video, document and audio — fused in a single API. <span className="text-[#E8ECF4]">0.06% FAR</span>, <span className="text-[#E8ECF4]">&lt;200ms p50</span>, deployable to your VPC.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button className="px-5 py-3 rounded-lg bg-[#00D9FF] text-[#070B1A] font-semibold hover:bg-[#5fe7ff] transition flex items-center gap-2 glow-cyan">
                Request a demo <i data-lucide="arrow-right" className="w-4 h-4"></i>
              </button>
              <button className="px-5 py-3 rounded-lg ring-1 ring-[#1F2742] hover:ring-[#00D9FF]/60 hover:bg-[#11162B] text-[#E8ECF4] font-medium transition flex items-center gap-2">
                Try live demo <i data-lucide="play" className="w-3.5 h-3.5 text-[#00D9FF]"></i>
              </button>
            </div>

            {/* Trust strip */}
            <div className="mt-12">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#8A93AB] mb-4">Audited &amp; certified</div>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                {['iBeta L2', 'NIST FRVT', 'ISO 27001', 'SOC 2 · II', 'GDPR'].map((b, i) => (
                  <div key={i} className="flex items-center gap-2 text-[#8A93AB] hover:text-[#E8ECF4] transition">
                    <i data-lucide="badge-check" className="w-3.5 h-3.5"></i>
                    <span className="font-mono text-xs uppercase tracking-[0.18em]">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — visual */}
          <div className="lg:col-span-5 mt-4 lg:mt-0">
            <window.HeroVisual />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-b from-transparent to-[#070B1A] pointer-events-none"></div>
    </section>
  );
}

function App() {
  // Re-create lucide icons after every render
  ___useEffect(() => {
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons();
    }
  });

  // Periodic icon refresh for content that mounts after IO triggers
  ___useEffect(() => {
    const id = setInterval(() => {
      if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
    }, 800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-[#070B1A] relative">
      {/* Page-level gradient backdrop */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'linear-gradient(180deg, #070B1A 0%, #0A0E1F 50%, #070B1A 100%)'
      }}></div>

      <div className="relative">
        <Navbar />
        <Hero />
        <window.LogoMarquee />
        <window.Comparison />
        <window.Modalities />
        <window.AgentSection />
        <window.HowItWorks />
        <window.UseCases />
        <window.LiveDemo />
        <window.Stats />
        <window.Testimonials />
        <window.Integration />
        <window.Compliance />
        <window.Resources />
        <window.FinalCTA />
        <window.Footer />
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
