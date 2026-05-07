// Pricing page
const { useEffect: _prUseEffect, useState: _prUseState } = React;

function PricingNav() {
  const links = [
    { label: 'Home', href: 'index.html' },
    { label: 'Agent IKAI', href: 'agent-ikai.html' },
    { label: 'Pricing', href: 'pricing.html', current: true },
    { label: 'Docs', href: '#' },
  ];
  return (
    <header className="sticky top-0 z-50 bg-[#070B1A]/85 backdrop-blur-xl border-b border-[#1F2742]/80">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <window.Logo />
        <nav className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <a key={l.label} href={l.href} className={`text-sm transition ${l.current ? 'text-[#E8ECF4]' : 'text-[#8A93AB] hover:text-[#E8ECF4]'}`}>{l.label}</a>
          ))}
        </nav>
        <button className="px-4 py-2 rounded-lg bg-[#00D9FF] text-[#070B1A] text-sm font-semibold hover:bg-[#5fe7ff] transition glow-cyan">Book Demo</button>
      </div>
    </header>
  );
}

function PricingTiers() {
  const [annual, setAnnual] = _prUseState(true);
  const tiers = [
    {
      name: 'Starter', tag: 'For pilots & evaluation', price: annual ? 0 : 0, unit: 'Free',
      desc: 'Test the API on your traffic. No card, no commitment.',
      features: ['1,000 verdicts / month', 'Image + document modalities', 'Public cloud only', 'Community support', 'IKAI: read-only traces'],
      cta: 'Start free', accent: '#8A93AB', popular: false,
    },
    {
      name: 'Team', tag: 'For trust & safety teams', price: annual ? 1490 : 1790, unit: '/ month',
      desc: 'All modalities, all detectors, real volume.',
      features: ['100,000 verdicts / month', 'All four modalities + liveness', 'Agent IKAI · full preview', 'Priority support · 4h SLA', 'SOC 2 + GDPR DPA'],
      cta: 'Start 14-day trial', accent: '#00D9FF', popular: true,
    },
    {
      name: 'Enterprise', tag: 'For regulated environments', price: null, unit: 'Custom',
      desc: 'On-prem, airgapped, or VPC-native deployments.',
      features: ['Unlimited volume', 'Dedicated fingerprint shard', 'On-prem / airgap appliance', 'Named CSM + 1h SLA', 'Custom IKAI tools'],
      cta: 'Talk to sales', accent: '#7C5CFF', popular: false,
    },
  ];
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Pricing</div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.025em]" style={{textWrap:'balance'}}>Pay for verdicts. Not for seats.</h1>
        <p className="text-[#8A93AB] mt-5 text-base sm:text-lg">Volume-based, all-modality from day one. Same model in every tier.</p>
      </div>

      <div className="flex justify-center mb-10">
        <div className="inline-flex rounded-lg ring-1 ring-[#1F2742] bg-[#0C1124] p-1">
          <button onClick={() => setAnnual(true)} className={`px-4 py-1.5 rounded-md text-sm transition ${annual ? 'bg-[#11162B] text-[#E8ECF4]' : 'text-[#8A93AB]'}`}>Annual <span className="font-mono text-[10px] text-[#22D3A4] ml-1">−15%</span></button>
          <button onClick={() => setAnnual(false)} className={`px-4 py-1.5 rounded-md text-sm transition ${!annual ? 'bg-[#11162B] text-[#E8ECF4]' : 'text-[#8A93AB]'}`}>Monthly</button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {tiers.map((t, i) => (
          <div key={i} className={`relative rounded-2xl p-7 sm:p-8 ${t.popular ? 'gborder bg-[#11162B] glow-cyan' : 'gborder-soft bg-[#0C1124]'}`}>
            {t.popular && (
              <div className="absolute -top-3 left-7 px-2.5 py-1 rounded-md bg-[#00D9FF] text-[#070B1A] font-mono text-[10px] uppercase tracking-[0.18em]">Most popular</div>
            )}
            <div className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{color: t.accent}}>{t.name}</div>
            <div className="text-[#8A93AB] text-sm mt-1">{t.tag}</div>
            <div className="mt-6 flex items-baseline gap-2">
              {t.price === null ? (
                <div className="text-4xl font-bold text-[#E8ECF4]">Custom</div>
              ) : t.price === 0 ? (
                <div className="text-4xl font-bold text-[#E8ECF4]">Free</div>
              ) : (
                <>
                  <div className="text-4xl font-bold text-[#E8ECF4]">${t.price.toLocaleString()}</div>
                  <div className="text-sm text-[#8A93AB]">{t.unit}</div>
                </>
              )}
            </div>
            <p className="text-[#8A93AB] text-sm mt-3 leading-relaxed">{t.desc}</p>
            <button className={`mt-6 w-full px-4 py-2.5 rounded-lg text-sm font-semibold transition ${t.popular ? 'bg-[#00D9FF] text-[#070B1A] hover:bg-[#5fe7ff]' : 'ring-1 ring-[#1F2742] hover:ring-[#00D9FF]/60 text-[#E8ECF4]'}`}>{t.cta}</button>
            <div className="mt-7 pt-6 border-t border-[#1F2742] space-y-2.5">
              {t.features.map((f, j) => (
                <div key={j} className="flex items-start gap-2.5 text-sm text-[#E8ECF4]">
                  <i data-lucide="check" className="w-4 h-4 mt-0.5 shrink-0" style={{color: t.accent}}></i>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PricingFAQ() {
  const faqs = [
    { q: 'How is a verdict counted?', a: 'One file = one verdict, regardless of modality. A 30-min video with audio counts as one verdict.' },
    { q: 'Do you offer on-prem?', a: 'Yes. Enterprise tier ships as a 1U appliance or as a Docker bundle for your existing K8s cluster.' },
    { q: 'Can I test with my own samples?', a: 'Always. The Starter tier exists exactly for that. No card required, no email gating.' },
    { q: 'What about IKAI overhead?', a: 'Including IKAI is free on Team and Enterprise. Each agent run averages 1.4s and ~400 tokens of internal reasoning.' },
    { q: 'Data retention?', a: 'Default 30 days for case files; configurable to 0 for regulated tenants. Hashes-only mode available.' },
    { q: 'Is there a usage SLA?', a: 'Yes — 99.9% on Team, 99.99% on Enterprise. Status page is public.' },
  ];
  const [open, setOpen] = _prUseState(0);
  return (
    <section className="py-24 px-6 max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Questions</div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em]">Common ones, asked first.</h2>
      </div>
      <div className="space-y-2">
        {faqs.map((f, i) => (
          <div key={i} className="rounded-xl gborder-soft bg-[#0C1124]">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between p-5 text-left">
              <span className="text-[#E8ECF4] font-medium">{f.q}</span>
              <i data-lucide={open === i ? 'minus' : 'plus'} className="w-4 h-4 text-[#8A93AB]"></i>
            </button>
            {open === i && (
              <div className="px-5 pb-5 text-sm text-[#8A93AB] leading-relaxed">{f.a}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function PricingApp() {
  _prUseEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  _prUseEffect(() => {
    const id = setInterval(() => { if (window.lucide) window.lucide.createIcons(); }, 800);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="min-h-screen bg-[#070B1A] relative">
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, #070B1A 0%, #0A0E1F 50%, #070B1A 100%)' }}></div>
      <div className="absolute -top-40 left-1/3 w-[40rem] h-[40rem] rounded-full bg-[#00D9FF]/8 blur-3xl pointer-events-none"></div>
      <div className="relative">
        <PricingNav />
        <PricingTiers />
        <PricingFAQ />
        <window.Compliance />
        <window.FinalCTA />
        <window.Footer />
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<PricingApp />);
