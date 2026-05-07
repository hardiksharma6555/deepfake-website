// Agent IKAI deep-dive page
const { useEffect: _agUseEffect, useState: _agUseState, useRef: _agUseRef } = React;

// Compact nav (shared shape with main page)
function AgentNav() {
  const links = [
    { label: 'Home', href: 'index.html' },
    { label: 'Agent IKAI', href: 'agent-ikai.html', current: true },
    { label: 'Pricing', href: 'pricing.html' },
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
        <div className="flex items-center gap-3">
          <a href="index.html" className="hidden sm:block text-sm text-[#8A93AB] hover:text-[#E8ECF4] transition">Sign in</a>
          <button className="px-4 py-2 rounded-lg bg-[#00D9FF] text-[#070B1A] text-sm font-semibold hover:bg-[#5fe7ff] transition glow-cyan">Book Demo</button>
        </div>
      </div>
    </header>
  );
}

function AgentHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none"></div>
      <div className="absolute -top-40 left-1/3 w-[40rem] h-[40rem] rounded-full bg-[#7C5CFF]/12 blur-3xl pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[28rem] h-[28rem] rounded-full bg-[#00D9FF]/10 blur-3xl pointer-events-none"></div>

      <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-14 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full ring-1 ring-[#7C5CFF]/40 bg-[#7C5CFF]/5 mb-7">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7C5CFF] pulse-dot"></span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7C5CFF]">Agent · IKAI</span>
          <span className="font-mono text-[10px] text-[#8A93AB]">v0.4 · public preview</span>
        </div>
        <h1 className="text-[44px] sm:text-6xl lg:text-[72px] leading-[1.04] font-bold tracking-[-0.03em] text-[#E8ECF4]" style={{textWrap:'balance'}}>
          A forensic analyst that
          <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-[#00D9FF] to-[#7C5CFF] bg-clip-text text-transparent">thinks before it answers.</span>
        </h1>
        <p className="mt-7 text-lg text-[#8A93AB] max-w-2xl mx-auto leading-relaxed" style={{textWrap:'pretty'}}>
          IKAI is a chain-of-thought agent that owns the full investigation: it plans, dispatches detectors, calls external tools, and returns a cited rationale. End-to-end, sub-two-second, replayable.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button className="px-5 py-3 rounded-lg bg-[#00D9FF] text-[#070B1A] font-semibold hover:bg-[#5fe7ff] transition flex items-center gap-2 glow-cyan">
            Request access <i data-lucide="arrow-right" className="w-4 h-4"></i>
          </button>
          <a href="#trace" className="px-5 py-3 rounded-lg ring-1 ring-[#1F2742] hover:ring-[#00D9FF]/60 hover:bg-[#11162B] text-[#E8ECF4] font-medium transition flex items-center gap-2">
            Watch a live trace <i data-lucide="play" className="w-3.5 h-3.5 text-[#00D9FF]"></i>
          </a>
        </div>

        {/* Stat strip */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[
            { v: '1.4s', l: 'avg. decision time' },
            { v: '14', l: 'tools available' },
            { v: '0.973', l: 'posterior calibration' },
            { v: '100%', l: 'replayable traces' },
          ].map((s, i) => (
            <div key={i} className="rounded-xl gborder-soft bg-[#0C1124] p-4 text-left">
              <div className="font-mono text-2xl text-[#E8ECF4]">{s.v}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB] mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Toolbelt — what the agent can call
function Toolbelt() {
  const tools = [
    { n: 'srm-fingerprint', d: 'Match against 240k known generator fingerprints.', i: 'fingerprint', c: '#00D9FF' },
    { n: 'ela-residual', d: 'Local re-encoding & quantization mismatch maps.', i: 'image', c: '#00D9FF' },
    { n: 'lipsync-drift', d: 'Phoneme→viseme alignment, frame-precise.', i: 'mic', c: '#7C5CFF' },
    { n: 'prosody-f0', d: 'Pitch-contour modeling & cloned-voice scoring.', i: 'audio-waveform', c: '#7C5CFF' },
    { n: 'c2pa-verify', d: 'Validate Content Credentials manifest chain.', i: 'badge-check', c: '#22D3A4' },
    { n: 'osint-reverse', d: 'Reverse-image / reverse-clip across the open web.', i: 'globe', c: '#22D3A4' },
    { n: 'mrz-parse', d: 'ICAO MRZ parsing + check-digit verification.', i: 'file-text', c: '#FFB347' },
    { n: 'metadata-audit', d: 'EXIF / XMP / probe trail consistency.', i: 'tags', c: '#FFB347' },
    { n: 'temporal-cohesion', d: 'Frame-coherent identity & geometry across video.', i: 'video', c: '#FF6B6B' },
    { n: 'voiceprint-match', d: 'Speaker embedding similarity vs. enrolled voice.', i: 'user-check', c: '#FF6B6B' },
    { n: 'vlm-rationale', d: 'Compose evidence into human-readable narrative.', i: 'brain', c: '#7C5CFF' },
    { n: 'case-write', d: 'Persist findings + signed PDF to your case system.', i: 'pen-line', c: '#00D9FF' },
  ];
  return (
    <section className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <div className="max-w-2xl mb-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Toolbelt</div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em]">12 first-class tools. One reasoning loop.</h2>
        <p className="text-[#8A93AB] mt-4 text-base sm:text-lg">
          IKAI selects, sequences, and combines tools per case. Each call is logged and citable in the final report.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {tools.map((t, i) => (
          <div key={i} className="rounded-xl gborder-soft bg-[#0C1124] hover:bg-[#11162B] p-4 transition flex items-start gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-[#070B1A] ring-1 ring-[#1F2742] flex items-center justify-center shrink-0">
              <i data-lucide={t.i} className="w-4 h-4" style={{color: t.c}}></i>
            </div>
            <div className="min-w-0">
              <div className="font-mono text-sm text-[#E8ECF4] tracking-tight">{t.n}</div>
              <div className="text-xs text-[#8A93AB] mt-1 leading-relaxed">{t.d}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Case files — real images, three investigations
function CaseFiles() {
  const cases = [
    {
      id: 'CASE-2026-04-18-7C2',
      img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=720&h=480&fit=crop&q=80',
      tag: 'KYC video selfie',
      title: 'Cloned-CEO video bypassed bank IVR.',
      verdict: 'SYNTHETIC', conf: 97.3, color: '#FF6B6B',
      tools: ['srm-fingerprint', 'lipsync-drift', 'voiceprint-match'],
      time: '1.42s', industry: 'Financial services',
      summary: 'IKAI identified StyleGAN3 face replacement layered with Wav2Lip animation. Lip-sync drift averaged 84ms.'
    },
    {
      id: 'CASE-2026-03-29-A11',
      img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=720&h=480&fit=crop&q=80',
      tag: 'ID document',
      title: 'Forged passport with copy-moved MRZ.',
      verdict: 'TAMPERED', conf: 89.4, color: '#FF6B6B',
      tools: ['mrz-parse', 'ela-residual', 'metadata-audit'],
      time: '0.42s', industry: 'Border control',
      summary: 'Check-digit 9 invalid; MRZ font hinting differs from print. Local re-encoding around date of birth.'
    },
    {
      id: 'CASE-2026-04-02-D44',
      img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=720&h=480&fit=crop&q=80',
      tag: 'Press footage',
      title: 'C2PA-signed clip cleared in 0.9s.',
      verdict: 'AUTHENTIC', conf: 99.1, color: '#22D3A4',
      tools: ['c2pa-verify', 'osint-reverse', 'temporal-cohesion'],
      time: '0.91s', industry: 'Newsroom',
      summary: 'Valid Content Credentials chain back to source camera. No re-encoding markers; identity coherent.'
    },
  ];
  return (
    <section id="trace" className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <div className="max-w-2xl mb-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Case files</div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em]">Three real investigations.</h2>
        <p className="text-[#8A93AB] mt-4 text-base sm:text-lg">
          Anonymized samples from production traffic. Every claim links to a tool call you can replay in the console.
        </p>
      </div>
      <div className="grid lg:grid-cols-3 gap-5">
        {cases.map((c, i) => (
          <article key={i} className="rounded-2xl gborder bg-[#0B1024] overflow-hidden flex flex-col group hover:-translate-y-0.5 transition-transform">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={c.img} alt="" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition" loading="lazy" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(7,11,26,0.2) 30%, rgba(7,11,26,0.95) 100%)' }}></div>
              {c.verdict !== 'AUTHENTIC' && (
                <div className="absolute inset-0" style={{ background: 'radial-gradient(50% 50% at 50% 45%, rgba(255,107,107,0.25), transparent 70%)', mixBlendMode: 'screen' }}></div>
              )}
              <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-[#070B1A]/85 backdrop-blur ring-1 ring-[#1F2742] font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB]">
                {c.tag}
              </div>
              <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-[#070B1A]/85 backdrop-blur ring-1 ring-[#1F2742] font-mono text-[10px] uppercase tracking-[0.18em]" style={{color: c.color}}>
                {c.verdict}
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB]">posterior</div>
                  <div className="font-mono text-3xl" style={{color: c.color}}>{c.conf}<span className="text-base text-[#8A93AB]">%</span></div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB]">decided</div>
                  <div className="font-mono text-sm text-[#E8ECF4]">{c.time}</div>
                </div>
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A93AB]">{c.id} · {c.industry}</div>
              <h3 className="text-base font-semibold text-[#E8ECF4] mt-2 leading-snug">{c.title}</h3>
              <p className="text-sm text-[#8A93AB] mt-2 leading-relaxed flex-1">{c.summary}</p>
              <div className="mt-4 pt-4 border-t border-[#1F2742]">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB] mb-2">Tools called</div>
                <div className="flex flex-wrap gap-1.5">
                  {c.tools.map((t, j) => (
                    <span key={j} className="font-mono text-[10px] px-2 py-1 rounded-md bg-[#070B1A] ring-1 ring-[#1F2742] text-[#E8ECF4]">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// Architecture diagram
function Architecture() {
  return (
    <section className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <div className="max-w-2xl mb-14">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Architecture</div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em]">The reasoning loop, end to end.</h2>
      </div>

      <div className="rounded-2xl gborder bg-[#0B1024] p-6 sm:p-10">
        <div className="grid lg:grid-cols-5 gap-3 items-stretch">
          {[
            { t: 'INTAKE', d: 'Modality routing, hashing, virus scan.', c: '#00D9FF', i: 'inbox' },
            { t: 'PLAN', d: 'Budget-aware tool selection.', c: '#00D9FF', i: 'list-checks' },
            { t: 'EXECUTE', d: 'Parallel detector + tool calls.', c: '#7C5CFF', i: 'cpu' },
            { t: 'REASON', d: 'Cited chain-of-thought synthesis.', c: '#7C5CFF', i: 'brain' },
            { t: 'EMIT', d: 'Signed PDF + JSON to case system.', c: '#22D3A4', i: 'file-output' },
          ].map((s, i, arr) => (
            <div key={i} className="relative flex">
              <div className="rounded-xl ring-1 ring-[#1F2742] bg-[#0C1124] p-5 flex-1">
                <i data-lucide={s.i} className="w-5 h-5 mb-3" style={{color: s.c}}></i>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{color: s.c}}>{`0${i+1} · ${s.t}`}</div>
                <div className="text-sm text-[#E8ECF4] mt-1.5 leading-snug">{s.d}</div>
              </div>
              {i < arr.length - 1 && (
                <div className="hidden lg:flex absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 items-center justify-center z-10">
                  <i data-lucide="chevron-right" className="w-4 h-4 text-[#8A93AB]"></i>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Loop arrow + memory */}
        <div className="mt-6 grid sm:grid-cols-3 gap-3">
          <div className="rounded-xl ring-1 ring-dashed ring-[#1F2742] bg-[#070B1A] p-4 flex items-center gap-3">
            <i data-lucide="rotate-cw" className="w-4 h-4 text-[#7C5CFF]"></i>
            <div>
              <div className="text-sm text-[#E8ECF4]">Reflect &amp; replan</div>
              <div className="text-xs text-[#8A93AB]">Loop until budget exhausted or threshold met.</div>
            </div>
          </div>
          <div className="rounded-xl ring-1 ring-dashed ring-[#1F2742] bg-[#070B1A] p-4 flex items-center gap-3">
            <i data-lucide="database" className="w-4 h-4 text-[#22D3A4]"></i>
            <div>
              <div className="text-sm text-[#E8ECF4]">Persistent memory</div>
              <div className="text-xs text-[#8A93AB]">Per-tenant fingerprint cache &amp; case history.</div>
            </div>
          </div>
          <div className="rounded-xl ring-1 ring-dashed ring-[#1F2742] bg-[#070B1A] p-4 flex items-center gap-3">
            <i data-lucide="circle-pause" className="w-4 h-4 text-[#FFB347]"></i>
            <div>
              <div className="text-sm text-[#E8ECF4]">Abstain gate</div>
              <div className="text-xs text-[#8A93AB]">If detectors disagree, IKAI escalates to human.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AgentApp() {
  _agUseEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  _agUseEffect(() => {
    const id = setInterval(() => { if (window.lucide) window.lucide.createIcons(); }, 800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-[#070B1A] relative">
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, #070B1A 0%, #0A0E1F 50%, #070B1A 100%)' }}></div>
      <div className="relative">
        <AgentNav />
        <AgentHero />
        <window.AgentSection />
        <Toolbelt />
        <CaseFiles />
        <Architecture />
        <window.Compliance />
        <window.FinalCTA />
        <window.Footer />
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AgentApp />);
