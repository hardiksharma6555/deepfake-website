// Sections 2: Use Cases, Live Demo, Stats, Testimonials, Integration, Compliance, Resources, Final CTA, Footer
const { useEffect: __useEffect, useState: __useState, useRef: __useRef } = React;

// =================== USE CASES ===================
function UseCases() {
  const cases = [
    { icon: 'user-check', title: 'KYC & Onboarding', desc: 'Spot synthetic identities and injection attacks before they enroll.' },
    { icon: 'newspaper', title: 'Newsroom Verification', desc: 'Authenticate user-submitted footage in minutes, not hours.' },
    { icon: 'file-search', title: 'Insurance Claim Validation', desc: 'Flag manipulated damage photos and synthetic medical scans.' },
    { icon: 'gavel', title: 'Legal Evidence Authentication', desc: 'Court-ready chain-of-evidence reports with cryptographic signing.' },
    { icon: 'shield', title: 'Content Moderation at Scale', desc: 'Triage CSAM, NCII and AI-generated abuse with calibrated confidence.' },
    { icon: 'fingerprint', title: 'Synthetic Identity Fraud', desc: 'Detect cloned voices and faces across the customer lifecycle.' },
  ];
  return (
    <section className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <div className="mb-14 max-w-2xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Use cases</div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em]">Wherever trust is the product.</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cases.map((c, i) => {
          const ref = window.useFadeUp();
          return (
            <div key={i} ref={ref} className="fade-up rounded-xl gborder-soft bg-[#0C1124] hover:bg-[#11162B] p-6 transition-all hover:-translate-y-0.5"
                 style={{ transitionDelay: `${i*40}ms` }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#070B1A] ring-1 ring-[#1F2742] flex items-center justify-center">
                  <i data-lucide={c.icon} className="w-4 h-4 text-[#00D9FF]"></i>
                </div>
                <h3 className="text-base font-semibold text-[#E8ECF4]">{c.title}</h3>
              </div>
              <p className="text-sm text-[#8A93AB] leading-relaxed">{c.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// =================== LIVE DEMO WIDGET ===================
function LiveDemo() {
  const samples = [
    {
      label: 'ceo_address_44s.mp4', kind: 'video',
      img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=480&h=360&fit=crop&q=80',
      verdict: 'Synthetic', conf: 96.4, model: 'Lip-sync swap · Wav2Lip-HQ',
      tags: ['lipsync', 'identity', 'audio'], time: '1.42s'
    },
    {
      label: 'press_portrait.jpg', kind: 'image',
      img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=480&h=360&fit=crop&q=80',
      verdict: 'Synthetic', conf: 91.7, model: 'Diffusion · SDXL family',
      tags: ['ela', 'srm', 'fingerprint'], time: '0.31s'
    },
    {
      label: 'passport_DEU_8472.png', kind: 'doc',
      img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=480&h=360&fit=crop&q=80',
      verdict: 'Tampered', conf: 88.9, model: 'Copy-move + font splice',
      tags: ['copy-move', 'font', 'mrz'], time: '0.42s'
    },
    {
      label: 'voicemail_clip.wav', kind: 'audio',
      img: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=480&h=360&fit=crop&q=80',
      verdict: 'Synthetic', conf: 93.1, model: 'TTS clone · ElevenLabs class',
      tags: ['prosody', 'codec', 'spectrum'], time: '0.58s'
    },
    {
      label: 'family_photo.jpg', kind: 'image',
      img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=480&h=360&fit=crop&q=80',
      verdict: 'Authentic', conf: 99.2, model: 'No tampering detected',
      tags: ['ela', 'metadata', 'srm'], time: '0.22s'
    },
    {
      label: 'town_hall_clip.mp4', kind: 'video',
      img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=480&h=360&fit=crop&q=80',
      verdict: 'Authentic', conf: 97.8, model: 'Camera C2PA verified',
      tags: ['c2pa', 'temporal', 'audio'], time: '0.91s'
    },
  ];
  const [active, setActive] = __useState(0);
  const [running, setRunning] = __useState(false);
  const [progress, setProgress] = __useState(0);
  const [done, setDone] = __useState(true);
  const sample = samples[active];

  __useEffect(() => {
    if (!running) return;
    setDone(false); setProgress(0);
    const id = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(id); setRunning(false); setDone(true); return 100; }
        return p + 4;
      });
    }, 30);
    return () => clearInterval(id);
  }, [running, active]);

  const run = (i) => { setActive(i); setRunning(true); };

  const isSynth = sample.verdict === 'Synthetic' || sample.verdict === 'Tampered';

  return (
    <section className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Try it now</div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em]">Run a real verdict in your browser.</h2>
        <p className="text-[#8A93AB] mt-4">Drop a file, or pick a sample. No login, no upload — inference runs on a sandboxed shard.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        {/* Drop zone + samples */}
        <div className="lg:col-span-3 rounded-2xl gborder bg-[#0B1024] p-5 sm:p-6">
          <div className="rounded-xl border-2 border-dashed border-[#00D9FF]/40 bg-[#070B1A] p-8 text-center hover:border-[#00D9FF]/80 transition-colors">
            <div className="w-12 h-12 mx-auto rounded-xl bg-[#00D9FF]/10 ring-1 ring-[#00D9FF]/30 flex items-center justify-center mb-4">
              <i data-lucide="upload-cloud" className="w-5 h-5 text-[#00D9FF]"></i>
            </div>
            <div className="text-[#E8ECF4] font-medium">Drop image, video, audio or PDF</div>
            <div className="text-[#8A93AB] text-sm mt-1">PNG, JPG, MP4, WAV, PDF · max 50MB · client-side</div>
            <button className="mt-5 px-4 py-2 rounded-lg bg-[#00D9FF] text-[#070B1A] text-sm font-semibold hover:bg-[#5fe7ff] transition">Choose file</button>
          </div>
          <div className="mt-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A93AB]">Or try a labeled sample</div>
              <div className="font-mono text-[10px] text-[#8A93AB]">{samples.length} examples · mixed</div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {samples.map((s, i) => (
                <button key={i} onClick={() => run(i)} className={`group text-left rounded-xl ring-1 ${active===i ? 'ring-[#00D9FF]' : 'ring-[#1F2742]'} bg-[#070B1A] hover:ring-[#00D9FF]/60 transition overflow-hidden`}>
                  <SampleThumb sample={s} active={active===i} />
                  <div className="p-2.5">
                    <div className="font-mono text-[10px] text-[#E8ECF4] truncate">{s.label}</div>
                    <div className="flex items-center justify-between mt-0.5">
                      <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8A93AB]">{s.kind}</div>
                      <div className={`font-mono text-[9px] uppercase tracking-[0.18em] ${s.verdict === 'Authentic' ? 'text-[#22D3A4]' : 'text-[#FF6B6B]'}`}>{s.verdict[0]}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result panel */}
        <div className="lg:col-span-2 rounded-2xl gborder bg-[#11162B] p-5 sm:p-6 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A93AB]">Verdict</div>
            <div className="font-mono text-[10px] text-[#22D3A4] flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${done ? 'bg-[#22D3A4] pulse-dot' : 'bg-[#FFB347]'} inline-block`}></span>
              {done ? 'READY' : 'INFERRING'}
            </div>
          </div>

          {!done && (
            <div className="font-mono text-xs text-[#8A93AB] mb-3">
              <div className="flex justify-between mb-1.5"><span>Multimodal pass…</span><span>{progress}%</span></div>
              <div className="h-1 rounded-full bg-[#1F2742] overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#00D9FF] to-[#7C5CFF]" style={{ width: `${progress}%`, transition: 'width .1s linear' }}></div>
              </div>
            </div>
          )}

          {done && (
            <>
              <div className={`text-2xl font-bold tracking-tight ${isSynth ? 'text-[#FF6B6B]' : 'text-[#22D3A4]'}`}>
                {sample.verdict}
              </div>
              <div className="text-xs text-[#8A93AB] mt-1">{sample.model}</div>

              <div className="mt-4 flex items-end gap-2">
                <div className={`font-mono text-[34px] leading-none ${isSynth ? 'text-[#FF6B6B]' : 'text-[#22D3A4]'}`}>
                  {sample.conf}<span className="text-base text-[#8A93AB]">%</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB] mb-1">confidence</div>
              </div>

              <div className="mt-4 h-1.5 rounded-full bg-[#1F2742] overflow-hidden">
                <div className="h-full" style={{ width: `${sample.conf}%`, background: isSynth ? 'linear-gradient(90deg, #FF6B6B, #7C5CFF)' : 'linear-gradient(90deg, #22D3A4, #00D9FF)' }}></div>
              </div>

              <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A93AB] mb-2">Agent IKAI · reasoning trace</div>
              <ol className="space-y-1.5 mb-4">
                {[
                  { t: 'Plan', d: `Route through ${sample.tags.join(' → ')}.`, c: '#00D9FF' },
                  { t: 'Observe', d: isSynth ? 'Inconsistencies detected in primary channels.' : 'No inconsistencies above 0.20 threshold.', c: '#FFB347' },
                  { t: 'Conclude', d: `${sample.model}.`, c: isSynth ? '#FF6B6B' : '#22D3A4' },
                ].map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono text-[10px] mt-0.5" style={{color: s.c}}>{`0${i+1}`}</span>
                    <span className="font-mono text-[11px] text-[#8A93AB]"><span style={{color: s.c}}>{s.t}.</span> {s.d}</span>
                  </li>
                ))}
              </ol>

              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A93AB] mb-2">Detectors triggered</div>
              <div className="space-y-1.5">
                {[
                  ['ELA · residual', isSynth ? 0.91 : 0.04, isSynth && sample.kind !== 'audio'],
                  ['SRM · noise', isSynth ? 0.87 : 0.02, isSynth && sample.kind !== 'audio'],
                  ['FREQ · 512', isSynth ? 0.66 : 0.08, sample.kind !== 'audio'],
                  ['TEMP · cohesion', isSynth ? 0.72 : 0.01, sample.kind === 'video'],
                  ['LIPSYNC · phoneme', sample.kind==='video' && isSynth ? 0.78 : 0.05, sample.kind==='video'],
                  ['PROSODY · f0', sample.kind==='audio' && isSynth ? 0.84 : 0.06, sample.kind==='audio'],
                  ['MRZ · splice', sample.kind==='doc' && isSynth ? 0.79 : 0.04, sample.kind==='doc'],
                ].filter(([,,on])=>on).map(([k, v, on], i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-28 font-mono text-[11px] text-[#8A93AB]">{k}</div>
                    <div className="flex-1 h-1 rounded-full bg-[#1F2742] overflow-hidden">
                      <div className="h-full" style={{ width: `${(v*100).toFixed(0)}%`, background: v > 0.5 ? '#FF6B6B' : '#22D3A4' }}></div>
                    </div>
                    <div className="w-10 font-mono text-[10px] text-right text-[#E8ECF4]">{(v*100).toFixed(0)}%</div>
                  </div>
                ))}
              </div>
            </>
          )}

          <button onClick={() => run(active)} className="mt-6 w-full px-4 py-2.5 rounded-lg ring-1 ring-[#1F2742] hover:ring-[#00D9FF]/60 hover:bg-[#0B1024] text-[#E8ECF4] text-sm font-medium transition flex items-center justify-center gap-2">
            <i data-lucide="rotate-cw" className="w-3.5 h-3.5"></i> Re-run inference
          </button>
        </div>
      </div>
    </section>
  );
}

function SampleThumb({ sample, active }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#0c1124]">
      <img src={sample.img} alt="" className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition" loading="lazy" />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, rgba(7,11,26,0) 30%, rgba(7,11,26,0.85) 100%)'
      }}></div>
      {/* Scan overlay for synthetic */}
      {sample.verdict !== 'Authentic' && (
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(60% 60% at 50% 45%, rgba(255,107,107,0.30), transparent 70%)',
          mixBlendMode: 'screen'
        }}></div>
      )}
      <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded font-mono text-[9px] uppercase tracking-[0.18em] bg-[#070B1A]/80 backdrop-blur-sm text-[#E8ECF4]">
        {sample.kind}
      </div>
      {sample.kind === 'video' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-8 h-8 rounded-full bg-[#070B1A]/70 backdrop-blur-sm flex items-center justify-center">
            <i data-lucide="play" className="w-3 h-3 text-[#E8ECF4]"></i>
          </div>
        </div>
      )}
      {active && <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#00D9FF] pulse-dot"></div>}
    </div>
  );
}

// =================== STATS ===================
function Stats() {
  const items = [
    { v: 99.7, suffix: '%', label: 'Accuracy', sub: 'AUROC · multimodal benchmark', decimals: 1 },
    { v: 200, prefix: '<', suffix: 'ms', label: 'Median latency', sub: 'p50 · CPU inference', decimals: 0 },
    { v: 56, suffix: '+', label: 'Attack types', sub: 'iBeta L2 · OWASP-DF', decimals: 0 },
    { v: 12, suffix: 'B+', label: 'Files analyzed', sub: 'rolling · last 12 months', decimals: 0 },
  ];
  return (
    <section className="py-24 sm:py-28 px-6 max-w-7xl mx-auto">
      <div className="rounded-3xl gborder bg-gradient-to-br from-[#0C1124] to-[#0A0E1F] p-8 sm:p-12 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-[#00D9FF]/10 blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-[#7C5CFF]/10 blur-3xl"></div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 relative">
          {items.map((s, i) => <Stat key={i} {...s} />)}
        </div>
      </div>
    </section>
  );
}

function Stat({ v, suffix='', prefix='', label, sub, decimals=0 }) {
  const [ref, inView] = window.useInView(0.4);
  const [n, setN] = __useState(0);
  __useEffect(() => {
    if (!inView) return;
    let raf, start;
    const dur = 1400;
    const step = (ts) => {
      if (!start) start = ts;
      const t = Math.min(1, (ts - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(eased * v);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, v]);
  return (
    <div ref={ref}>
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00D9FF] mb-2">{label}</div>
      <div className="font-bold tracking-[-0.03em] text-[#E8ECF4] text-5xl sm:text-6xl">
        {prefix}{n.toFixed(decimals)}<span className="text-[#7C5CFF]">{suffix}</span>
      </div>
      <div className="font-mono text-[11px] text-[#8A93AB] mt-2">{sub}</div>
    </div>
  );
}

// =================== TESTIMONIALS ===================
function Testimonials() {
  const quotes = [
    { q: 'We replaced a stack of three single-modal vendors with VERIS in one quarter. Our cross-channel fraud catch rate went up 41% in the first 30 days.', a: 'CISO · Tier-1 European Bank', i: 'building-2' },
    { q: 'The explainable verdicts are the unlock. Our analysts trust the output because they can read the evidence chain — not just a confidence score.', a: 'Head of Trust & Safety · Global Media Co.', i: 'newspaper' },
    { q: 'Sub-200ms on commodity CPUs is what made the on-prem story credible for our regulator. We deployed in three weeks.', a: 'VP of Risk · National Insurer', i: 'shield' },
    { q: 'The lip-sync detector caught a cloned-CEO video that bypassed our audio-only filter. That single catch paid for the contract.', a: 'Director of InfoSec · Public SaaS', i: 'mic' },
    { q: 'We integrated the mobile SDK into our KYC flow without changing the UX. Onboarding completion ticked up 2 points.', a: 'Product Lead · Fintech Unicorn', i: 'smartphone' },
  ];
  const [i, setI] = __useState(0);
  __useEffect(() => {
    const id = setInterval(() => setI(x => (x+1) % quotes.length), 6000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="py-24 sm:py-32 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Field reports</div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em]">From the people who deploy us.</h2>
      </div>
      <div className="relative rounded-2xl gborder bg-[#0B1024] p-8 sm:p-12 min-h-[260px]">
        <i data-lucide="quote" className="w-8 h-8 text-[#00D9FF]/40 mb-4"></i>
        <blockquote className="text-xl sm:text-2xl text-[#E8ECF4] leading-relaxed tracking-tight font-medium" style={{textWrap:'pretty'}}>
          {quotes[i].q}
        </blockquote>
        <div className="mt-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00D9FF]/20 to-[#7C5CFF]/20 ring-1 ring-[#1F2742] flex items-center justify-center">
            <i data-lucide={quotes[i].i} className="w-4 h-4 text-[#00D9FF]"></i>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8A93AB]">Anonymous</div>
            <div className="text-sm text-[#E8ECF4]">{quotes[i].a}</div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => setI((i-1+quotes.length) % quotes.length)} className="w-9 h-9 rounded-lg ring-1 ring-[#1F2742] hover:ring-[#00D9FF]/60 transition flex items-center justify-center">
              <i data-lucide="arrow-left" className="w-4 h-4 text-[#8A93AB]"></i>
            </button>
            <button onClick={() => setI((i+1) % quotes.length)} className="w-9 h-9 rounded-lg ring-1 ring-[#1F2742] hover:ring-[#00D9FF]/60 transition flex items-center justify-center">
              <i data-lucide="arrow-right" className="w-4 h-4 text-[#8A93AB]"></i>
            </button>
          </div>
        </div>
        <div className="mt-6 flex gap-1.5">
          {quotes.map((_, idx) => (
            <button key={idx} onClick={() => setI(idx)} className={`h-1 rounded-full transition-all ${idx===i ? 'w-8 bg-[#00D9FF]' : 'w-3 bg-[#1F2742]'}`}></button>
          ))}
        </div>
      </div>
    </section>
  );
}

// =================== INTEGRATION ===================
function Integration() {
  const [tab, setTab] = __useState('python');
  const snippets = {
    python: [
      ['from', 'veris', 'import', 'Client'],
      [],
      ['client = Client(api_key=', '"sk_live_…"', ')'],
      [],
      ['verdict = client.', 'analyze', '(', '"./input.mp4"', ')'],
      ['print(verdict.label, verdict.confidence)'],
      [],
      ['# {"label": "synthetic", "confidence": 0.973,'],
      ['#  "evidence": [{"detector": "lipsync", …}]}'],
    ],
    rest: [
      ['curl', '-X POST https://api.veris.ai/v2/analyze \\'],
      [' ', '-H "Authorization: Bearer sk_live_…" \\'],
      [' ', '-H "Content-Type: multipart/form-data" \\'],
      [' ', '-F "file=@./input.mp4" \\'],
      [' ', '-F "modalities=image,video,audio"'],
      [],
      ['# 200 OK · 142ms'],
      ['# {"label":"synthetic","confidence":0.973}'],
    ],
    swift: [
      ['import', ' VERIS'],
      [],
      ['let client = ', 'Client', '(', 'apiKey: "sk_live_…"', ')'],
      [],
      ['let verdict = ', 'try await ', 'client.analyze(url)'],
      ['print(verdict.label, verdict.confidence)'],
      [],
      ['// .synthetic, 0.973'],
    ],
  };
  return (
    <section className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Integrate</div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em] mb-5">SDKs &amp; APIs for every stack.</h2>
          <p className="text-[#8A93AB] text-base sm:text-lg leading-relaxed mb-8">
            One verdict object, four modalities, every runtime. Swap your existing detection vendor in a week, not a quarter.
          </p>
          <div className="grid sm:grid-cols-3 gap-3 mb-8">
            <IntCard icon="terminal" name="REST API" meta="OpenAPI 3.1 · gRPC" active={tab==='rest'} onClick={()=>setTab('rest')} />
            <IntCard icon="braces" name="Python SDK" meta="3.9+ · async-native" active={tab==='python'} onClick={()=>setTab('python')} />
            <IntCard icon="smartphone" name="Mobile SDK" meta="iOS · Android" active={tab==='swift'} onClick={()=>setTab('swift')} />
          </div>
          <ul className="space-y-2.5">
            {[
              '<100ms p50 inference (GPU)',
              'On-prem & airgapped deployment',
              '5MB mobile SDK · iOS 14+ / Android 8+',
              'GPU/CPU flexible · ARM64 supported',
              'OpenAPI 3.1 spec + Postman collection',
            ].map((b, i) => (
              <li key={i} className="flex items-center gap-2.5 text-sm text-[#E8ECF4]">
                <i data-lucide="check" className="w-4 h-4 text-[#22D3A4]"></i>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl gborder bg-[#070B1A] overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1F2742] bg-[#0B1024]">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#1F2742]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#1F2742]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#1F2742]"></div>
            </div>
            <div className="ml-3 font-mono text-[11px] text-[#8A93AB]">veris · {tab === 'rest' ? 'analyze.sh' : tab === 'python' ? 'analyze.py' : 'Analyze.swift'}</div>
            <div className="ml-auto font-mono text-[10px] text-[#22D3A4] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3A4] pulse-dot inline-block"></span> 200 · 142ms
            </div>
          </div>
          <pre className="font-mono text-[12.5px] leading-[1.7] p-5 overflow-x-auto">
            {snippets[tab].map((line, i) => (
              <div key={i} className="flex">
                <span className="text-[#1F2742] w-7 select-none text-right pr-3">{i+1}</span>
                <code>
                  {Array.isArray(line) ? line.map((tok, j) => {
                    const colorMap = {
                      'from': '#7C5CFF', 'import': '#7C5CFF', 'try await ': '#7C5CFF',
                      'Client': '#00D9FF', 'analyze': '#00D9FF',
                    };
                    const isString = /^["'].*["']$/.test(tok);
                    const isComment = tok.trim().startsWith('#') || tok.trim().startsWith('//');
                    const c = isComment ? '#8A93AB' : isString ? '#22D3A4' : (colorMap[tok] || '#E8ECF4');
                    return <span key={j} style={{ color: c }}>{tok} </span>;
                  }) : <span>&nbsp;</span>}
                </code>
              </div>
            ))}
          </pre>
        </div>
      </div>
    </section>
  );
}

function IntCard({ icon, name, meta, active, onClick }) {
  return (
    <button onClick={onClick} className={`text-left rounded-xl p-4 ring-1 transition ${active ? 'ring-[#00D9FF] bg-[#0B1024]' : 'ring-[#1F2742] bg-[#0C1124]/60 hover:ring-[#00D9FF]/40'}`}>
      <i data-lucide={icon} className={`w-4 h-4 mb-2 ${active ? 'text-[#00D9FF]' : 'text-[#8A93AB]'}`}></i>
      <div className="text-sm text-[#E8ECF4] font-medium">{name}</div>
      <div className="font-mono text-[10px] text-[#8A93AB] mt-0.5">{meta}</div>
    </button>
  );
}

// =================== COMPLIANCE STRIP ===================
function Compliance() {
  const badges = [
    { name: 'ISO 27001', tip: 'Information security management · audited annually' },
    { name: 'SOC 2 · Type II', tip: 'Trust services criteria · 12-month observation' },
    { name: 'GDPR', tip: 'EU data processing addendum + SCCs' },
    { name: 'CCPA', tip: 'California consumer privacy compliant' },
    { name: 'NIST FRVT', tip: 'Face Recognition Vendor Test · 1:1 verification' },
    { name: 'iBeta L2', tip: 'Presentation Attack Detection · Level 2 certified' },
  ];
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="text-center font-mono text-[10px] uppercase tracking-[0.3em] text-[#8A93AB] mb-8">
        Audited &amp; certified
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {badges.map((b, i) => (
          <div key={i} className="tip relative">
            <div className="px-4 py-3 rounded-lg ring-1 ring-[#1F2742] bg-[#0C1124] text-[#8A93AB] hover:text-[#E8ECF4] hover:ring-[#00D9FF]/40 font-mono text-xs uppercase tracking-[0.18em] transition">
              {b.name}
            </div>
            <div className="tip-body absolute left-1/2 bottom-full -translate-x-1/2 mb-2 w-56 px-3 py-2 rounded-lg bg-[#070B1A] ring-1 ring-[#1F2742] text-xs text-[#E8ECF4] z-20 shadow-xl">
              {b.tip}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =================== RESOURCES ===================
function Resources() {
  const items = [
    {
      tag: 'Whitepaper',
      title: 'Multimodal fusion vs. single-channel detection: a 14k-sample benchmark.',
      meta: '32 pages · Q1 2026', accent: '#00D9FF',
      img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=720&h=420&fit=crop&q=80'
    },
    {
      tag: 'Blog',
      title: 'Why diffusion fingerprints survive social-media re-encoding.',
      meta: '8 min read · Eng team', accent: '#7C5CFF',
      img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=720&h=420&fit=crop&q=80'
    },
    {
      tag: 'Case study',
      title: 'How a Tier-1 bank cut synthetic identity fraud by 41%.',
      meta: 'Financial services · 6 min', accent: '#22D3A4',
      img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=720&h=420&fit=crop&q=80'
    },
  ];
  return (
    <section className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Resources</div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em]">Read the work behind the verdicts.</h2>
        </div>
        <a href="#" className="text-sm text-[#00D9FF] hover:text-[#E8ECF4] transition flex items-center gap-1.5">
          Browse all <i data-lucide="arrow-right" className="w-4 h-4"></i>
        </a>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {items.map((r, i) => (
          <a key={i} href="#" className="group rounded-2xl gborder-soft bg-[#0C1124] hover:bg-[#11162B] hover:-translate-y-0.5 transition-all p-0 overflow-hidden">
            <div className="aspect-[16/9] relative overflow-hidden">
              <img src={r.img} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" loading="lazy" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(11,16,36,0.4) 0%, rgba(11,16,36,0.92) 100%)` }}></div>
              <div className="absolute inset-0 grid-bg opacity-30"></div>
              <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-[#070B1A]/85 backdrop-blur ring-1 ring-[#1F2742] font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: r.accent }}>
                {r.tag}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold text-[#E8ECF4] tracking-tight leading-snug">{r.title}</h3>
              <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#8A93AB]">
                <span>{r.meta}</span>
                <span className="text-[#00D9FF] flex items-center gap-1 group-hover:gap-1.5 transition-all">Read <i data-lucide="arrow-right" className="w-3 h-3"></i></span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

// =================== FINAL CTA ===================
function FinalCTA() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="relative rounded-3xl overflow-hidden gborder bg-[#0B1024] p-10 sm:p-16 text-center">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(60% 80% at 30% 20%, rgba(0,217,255,0.18), transparent 60%), radial-gradient(50% 70% at 80% 80%, rgba(124,92,255,0.18), transparent 60%)'
        }}></div>
        <div className="absolute inset-0 grid-bg opacity-60"></div>
        <div className="relative">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-5">Get started</div>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] max-w-3xl mx-auto">
            Ready to verify what's real?
          </h2>
          <p className="text-[#8A93AB] mt-5 max-w-xl mx-auto">
            30-minute demo with our forensics team. Bring your toughest sample.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button className="px-6 py-3 rounded-lg bg-[#00D9FF] text-[#070B1A] font-semibold hover:bg-[#5fe7ff] transition glow-cyan">Book a demo</button>
            <button className="px-6 py-3 rounded-lg ring-1 ring-[#1F2742] hover:ring-[#00D9FF]/60 hover:bg-[#11162B] text-[#E8ECF4] font-medium transition">Read the docs</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// =================== FOOTER ===================
function Footer() {
  const cols = [
    { title: 'Modalities', links: ['Image', 'Video', 'Document', 'Audio', 'Liveness', 'Multimodal Fusion'] },
    { title: 'Solutions', links: ['KYC & Onboarding', 'Newsroom', 'Insurance', 'Legal & Forensics', 'Moderation'] },
    { title: 'Resources', links: ['Documentation', 'Whitepapers', 'Blog', 'Changelog', 'Status'] },
    { title: 'Company', links: ['About', 'Customers', 'Security', 'Careers', 'Contact'] },
  ];
  return (
    <footer className="border-t border-[#1F2742] bg-[#080C1C] mt-12">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2">
            <Logo />
            <p className="text-sm text-[#8A93AB] mt-4 max-w-xs leading-relaxed">
              Forensic intelligence for the synthetic media era.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {['linkedin', 'github', 'twitter'].map(s => (
                <a key={s} href="#" className="w-9 h-9 rounded-lg ring-1 ring-[#1F2742] hover:ring-[#00D9FF]/60 hover:bg-[#11162B] transition flex items-center justify-center">
                  <i data-lucide={s} className="w-4 h-4 text-[#8A93AB]"></i>
                </a>
              ))}
            </div>
          </div>
          {cols.map((col, i) => (
            <div key={i}>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A93AB] mb-4">{col.title}</div>
              <ul className="space-y-2.5">
                {col.links.map((l, j) => (
                  <li key={j}><a href="#" className="text-sm text-[#E8ECF4] hover:text-[#00D9FF] transition">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 pt-8 border-t border-[#1F2742] flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#8A93AB]">
          <div>© 2026 VERIS Forensics, Inc. · All rights reserved.</div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-[#E8ECF4] transition">Privacy</a>
            <a href="#" className="hover:text-[#E8ECF4] transition">Terms</a>
            <a href="#" className="hover:text-[#E8ECF4] transition">DPA</a>
            <a href="#" className="hover:text-[#E8ECF4] transition">Security</a>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#22D3A4] pulse-dot inline-block"></span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Logo({ size = 'md' }) {
  const big = size === 'lg';
  return (
    <a href="#" className="flex items-center gap-2.5">
      <div className={`relative ${big ? 'w-9 h-9' : 'w-8 h-8'}`}>
        <div className="absolute inset-0 rounded-md bg-gradient-to-br from-[#00D9FF] to-[#7C5CFF]"></div>
        <div className="absolute inset-[2px] rounded-[5px] bg-[#070B1A] flex items-center justify-center">
          <svg viewBox="0 0 16 16" className="w-4 h-4">
            <path d="M2 4 L8 13 L14 4" fill="none" stroke="#00D9FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="8" cy="7" r="1.2" fill="#00D9FF" />
          </svg>
        </div>
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className={`font-bold tracking-[0.12em] text-[#E8ECF4] ${big ? 'text-xl' : 'text-base'}`}>VERIS</span>
        <span className="font-mono text-[9px] text-[#00D9FF] uppercase tracking-[0.2em]">v2</span>
      </div>
    </a>
  );
}

window.UseCases = UseCases;
window.LiveDemo = LiveDemo;
window.Stats = Stats;
window.Testimonials = Testimonials;
window.Integration = Integration;
window.Compliance = Compliance;
window.Resources = Resources;
window.FinalCTA = FinalCTA;
window.Footer = Footer;
window.Logo = Logo;
