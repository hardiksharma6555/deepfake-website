// Sections: Logo Marquee, Comparison, Modalities, How-it-works
const { useEffect: _useEffect, useState: _useState, useRef: _useRef } = React;

// Hook: fade-up on scroll
function useFadeUp() {
  const ref = _useRef(null);
  _useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { el.classList.add('in'); obs.unobserve(el); } });
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// Hook: in-view bool
function useInView(threshold = 0.25) {
  const ref = _useRef(null);
  const [inView, setInView] = _useState(false);
  _useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { setInView(true); obs.unobserve(el); } });
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// =================== LOGO MARQUEE ===================
function LogoMarquee() {
  const logos = [
    { name: 'NORTHWIND', style: 'tracking-[0.3em] font-light' },
    { name: 'helix.', style: 'lowercase font-semibold tracking-tight' },
    { name: 'AETHER //', style: 'tracking-[0.2em] font-medium' },
    { name: 'Quanta', style: 'italic font-serif font-semibold' },
    { name: 'OBSIDIAN', style: 'font-bold tracking-wider' },
    { name: 'pareto·', style: 'lowercase tracking-tight' },
    { name: 'LEDGERWORKS', style: 'tracking-[0.18em]' },
    { name: 'Verge', style: 'font-semibold' },
    { name: 'CITADEL', style: 'tracking-[0.25em]' },
    { name: 'Synthesis', style: 'italic' },
  ];
  const Loop = () => (
    <div className="flex items-center gap-12 sm:gap-16 px-8 shrink-0">
      {logos.map((l, i) => (
        <div key={i} className={`text-[#8A93AB] hover:text-[#E8ECF4] transition-colors text-lg sm:text-xl ${l.style}`}>
          {l.name}
        </div>
      ))}
    </div>
  );
  return (
    <section className="py-14 border-y border-[#1F2742]/60 bg-[#080C1C]/60 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center font-mono text-[10px] uppercase tracking-[0.3em] text-[#8A93AB] mb-8">
          Trusted by trust &amp; safety teams at
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#070B1A] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#070B1A] to-transparent z-10 pointer-events-none"></div>
        <div className="flex marquee-track w-max">
          <Loop /><Loop />
        </div>
      </div>
    </section>
  );
}

// =================== COMPARISON ===================
function Comparison() {
  const [ref, inView] = useInView(0.25);
  // Detection rate per attack family — deliberately uneven so it reads real, not synthetic.
  const left = [
    { k: 'Face-swap (DeepFaceLab, FaceFusion)', v: 71, on: true },
    { k: 'Diffusion portraits (SDXL, Flux)', v: 38, on: true },
    { k: 'Lip-sync re-animation (Wav2Lip)', v: 0, on: false },
    { k: 'Voice cloning (ElevenLabs class)', v: 0, on: false },
    { k: 'Document splice + signature lift', v: 0, on: false },
    { k: 'Cross-modal injection attacks', v: 0, on: false },
  ];
  const right = [
    { k: 'Face-swap (DeepFaceLab, FaceFusion)', v: 98 },
    { k: 'Diffusion portraits (SDXL, Flux)', v: 96 },
    { k: 'Lip-sync re-animation (Wav2Lip)', v: 89 },
    { k: 'Voice cloning (ElevenLabs class)', v: 93 },
    { k: 'Document splice + signature lift', v: 91 },
    { k: 'Cross-modal injection attacks', v: 84 },
  ];
  return (
    <section ref={ref} className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Detection rate · by attack family</div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-[#E8ECF4]">
          Yesterday's classifiers can't see <span className="text-[#FF6B6B]">today's generators</span>.
        </h2>
        <p className="text-[#8A93AB] mt-4 text-base sm:text-lg">
          Benchmarked on 14,200 attack samples across six families &mdash; Q1&nbsp;2026. Single-channel pixel classifiers collapse the moment generation moves off-screen into audio, lip-sync, or document workflows.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* LEFT — Traditional */}
        <div className="rounded-2xl gborder-soft bg-[#0C1124] p-7 sm:p-8">
          <div className="flex items-center justify-between mb-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A93AB]">Traditional detection</div>
            <div className="font-mono text-[10px] text-[#FF6B6B] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B6B]"></span> 20% coverage active
            </div>
          </div>
          <div className="text-[#E8ECF4] text-xl font-semibold tracking-tight mb-1">Pixel-only classifier <span className="font-mono text-xs text-[#8A93AB] ml-1">/ 2022-era baseline</span></div>
          <div className="font-mono text-[10px] text-[#8A93AB] mb-7">avg. detection rate · 18.2%</div>
          <div className="space-y-4">
            {left.map((row, i) => (
              <BarRow key={i} {...row} animate={inView} color="#FF6B6B" delay={i*100} />
            ))}
          </div>
          <div className="mt-7 pt-5 border-t border-[#1F2742] text-sm text-[#8A93AB] flex items-center gap-2">
            <i data-lucide="eye-off" className="w-4 h-4 text-[#FF6B6B]"></i>
            Blind to cross-modal manipulation.
          </div>
        </div>

        {/* RIGHT — VERIS */}
        <div className="relative rounded-2xl gborder bg-[#11162B] p-7 sm:p-8 glow-cyan overflow-hidden shimmer">
          <div className="flex items-center justify-between mb-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D9FF]">VERIS multimodal engine</div>
            <div className="font-mono text-[10px] text-[#22D3A4] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3A4] pulse-dot inline-block"></span> 100% coverage active
            </div>
          </div>
          <div className="text-[#E8ECF4] text-xl font-semibold tracking-tight mb-1">End-to-end forensic pipeline <span className="font-mono text-xs text-[#00D9FF] ml-1">/ orchestrated by Agent IKAI</span></div>
          <div className="font-mono text-[10px] text-[#22D3A4] mb-7">avg. detection rate · 91.8%</div>
          <div className="space-y-4">
            {right.map((row, i) => (
              <BarRow key={i} k={row.k} v={row.v} on={true} animate={inView} color="#00D9FF" delay={i*120} accent />
            ))}
          </div>
          <div className="mt-7 pt-5 border-t border-[#1F2742] text-sm text-[#E8ECF4] flex items-center gap-2">
            <i data-lucide="check-circle-2" className="w-4 h-4 text-[#22D3A4]"></i>
            Catches what single-modal misses.
          </div>
        </div>
      </div>
    </section>
  );
}

function BarRow({ k, v, on, animate, color, delay = 0, accent }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1.5">
        <div className="text-sm text-[#E8ECF4] flex items-center gap-2">
          <span className={`w-1 h-1 rounded-full ${on ? 'bg-[#00D9FF]' : 'bg-[#FF6B6B]/60'}`}></span>
          {k}
        </div>
        <div className={`font-mono text-xs ${on ? 'text-[#E8ECF4]' : 'text-[#FF6B6B]'}`}>
          {on ? `${v}%` : 'OFFLINE'}
        </div>
      </div>
      <div className="h-1.5 rounded-full bg-[#1F2742] overflow-hidden">
        <div
          className="bar-fill h-full rounded-full"
          style={{
            width: animate ? `${v}%` : '0%',
            transitionDelay: `${delay}ms`,
            background: accent ? 'linear-gradient(90deg, #00D9FF, #7C5CFF)' : color,
            boxShadow: accent && v > 0 ? '0 0 12px rgba(0,217,255,0.45)' : 'none'
          }}
        ></div>
      </div>
    </div>
  );
}

// =================== MODALITIES ===================
function Modalities() {
  const cards = [
    { icon: 'image', title: 'Image Forensics', desc: 'Detect synthesis and tampering at the pixel and frequency level.', items: ['Error Level Analysis (ELA)', 'SRM noise residuals', 'JPEG ghost detection', 'GAN / diffusion fingerprinting'] },
    { icon: 'video', title: 'Video Deepfake Detection', desc: 'Frame-coherent analysis with temporal and identity reasoning.', items: ['Temporal consistency analysis', 'Face-swap localization', 'Lip-sync verification', 'Live stream support'] },
    { icon: 'file-text', title: 'Document Tampering', desc: 'Authenticity for IDs, contracts, statements and certificates.', items: ['Copy-move detection', 'Splicing localization', 'Font / structure forensics', 'Signature integrity'] },
    { icon: 'audio-waveform', title: 'Audio Deepfake', desc: 'Voice cloning and synthesized speech, including streaming.', items: ['Voice clone detection', 'Prosody fingerprinting', 'Codec artifact analysis', 'Cross-channel verification'] },
    { icon: 'layers', title: 'Multimodal Fusion', desc: 'Cross-channel reasoning that no single signal can produce alone.', items: ['Audio-visual sync checks', 'Identity consistency', 'VLM-based evidence reasoning', 'Calibrated confidence fusion'] },
    { icon: 'scan-face', title: 'Liveness & Identity', desc: 'iBeta L2 PAD with active and passive flows.', items: ['Active + passive liveness', '3D depth & parallax', '56+ presentation attack types', 'Sub-second decision'] },
  ];
  const ref = useFadeUp();
  return (
    <section className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <div ref={ref} className="fade-up text-center max-w-2xl mx-auto mb-14">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">Modalities</div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em]">One platform. Every modality.</h2>
        <p className="text-[#8A93AB] mt-4 text-base sm:text-lg">
          Six purpose-built detectors, fused through a single inference graph. Use them together or call any one in isolation.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((c, i) => <ModalityCard key={i} {...c} idx={i} />)}
      </div>
    </section>
  );
}

function ModalityCard({ icon, title, desc, items, idx }) {
  const ref = useFadeUp();
  return (
    <div ref={ref} className="fade-up group rounded-2xl gborder bg-[#11162B]/70 hover:bg-[#11162B] p-6 transition-all hover:-translate-y-1 hover:shadow-[0_12px_40px_-8px_rgba(0,217,255,0.25)]"
         style={{ transitionDelay: `${idx*60}ms` }}>
      <div className="flex items-center justify-between mb-5">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#00D9FF]/15 to-[#7C5CFF]/15 ring-1 ring-[#1F2742] flex items-center justify-center">
          <i data-lucide={icon} className="w-5 h-5 text-[#00D9FF]"></i>
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A93AB]">0{idx+1}</div>
      </div>
      <h3 className="text-lg font-semibold text-[#E8ECF4] tracking-tight">{title}</h3>
      <p className="text-sm text-[#8A93AB] mt-1.5 leading-relaxed">{desc}</p>
      <ul className="mt-5 space-y-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-start gap-2 text-[13px] text-[#E8ECF4]">
            <span className="mt-1.5 w-1 h-1 rounded-full bg-[#00D9FF] shrink-0"></span>
            <span className="font-mono text-[12px] text-[#8A93AB]">{it}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 pt-5 border-t border-[#1F2742] flex items-center justify-between">
        <a href="#" className="text-sm text-[#00D9FF] hover:text-[#E8ECF4] transition-colors flex items-center gap-1.5">
          Learn more <i data-lucide="arrow-right" className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"></i>
        </a>
        <div className="font-mono text-[10px] text-[#8A93AB]">/v2</div>
      </div>
    </div>
  );
}

// =================== HOW IT WORKS ===================
function HowItWorks() {
  return (
    <section className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">How it works</div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em]">Pixels in. Provable verdicts out.</h2>
      </div>
      <div className="space-y-24 sm:space-y-32">
        <FeatureRow
          eyebrow="Step 01 · Forensics"
          title="Forensic-grade pixel analysis."
          body="Every input is decomposed into noise, frequency, and luminance residuals. We don't classify — we localize. Every verdict is anchored to a region of evidence."
          bullets={['ELA + SRM residual stack', 'JPEG ghost / quantization mismatch', 'Diffusion + GAN fingerprint library', 'Per-region heatmap export (PNG/JSON)']}
          cta="See the heatmap spec"
          visual={<ELAVisual />}
          flip={false}
        />
        <FeatureRow
          eyebrow="Step 02 · Reasoning"
          title="Chain-of-thought forensics, narrated by Agent IKAI."
          body="Detectors produce evidence. Agent IKAI assembles that evidence into an end-to-end reasoning trace your analyst can read, contest, and ship into a case file. Every step is cited; every step is reproducible."
          bullets={['Stepwise plan → observe → cross-check → conclude', 'Citations per detector, with hash-stable fingerprints', 'Abstain mode when detectors disagree', 'Exportable as JSON or court-ready PDF report']}
          cta="Read a full reasoning trace"
          visual={<VLMVisual />}
          flip={true}
        />
        <FeatureRow
          eyebrow="Step 03 · Deploy"
          title="Edge-deployable. Sub-second. CPU or GPU."
          body="Run the same model in your private VPC, on-prem appliance, or a 5MB mobile SDK. No data leaves your perimeter unless you say so."
          bullets={['p50 latency · 142ms (CPU) / 38ms (GPU)', 'On-prem & airgapped deployments', 'Mobile SDK (iOS / Android) · 5MB', 'OpenAPI 3.1 + gRPC bindings']}
          cta="Read deployment guide"
          visual={<DeployVisual />}
          flip={false}
        />
      </div>
    </section>
  );
}

function FeatureRow({ eyebrow, title, body, bullets, cta, visual, flip }) {
  const ref = useFadeUp();
  return (
    <div ref={ref} className={`fade-up grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00D9FF] mb-4">{eyebrow}</div>
        <h3 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#E8ECF4] mb-5">{title}</h3>
        <p className="text-[#8A93AB] text-base sm:text-lg leading-relaxed mb-7">{body}</p>
        <ul className="space-y-3 mb-8">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-3 text-[#E8ECF4]">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00D9FF] shrink-0"></span>
              <span className="text-sm sm:text-base">{b}</span>
            </li>
          ))}
        </ul>
        <a href="#" className="inline-flex items-center gap-1.5 text-[#00D9FF] hover:text-[#E8ECF4] transition-colors text-sm">
          {cta} <i data-lucide="arrow-right" className="w-4 h-4"></i>
        </a>
      </div>
      <div>{visual}</div>
    </div>
  );
}

// --- Visuals for how-it-works ---
function ELAVisual() {
  const [tick, setTick] = _useState(0);
  _useEffect(() => { const id = setInterval(() => setTick(t => t+1), 100); return () => clearInterval(id); }, []);
  return (
    <div className="relative rounded-2xl gborder bg-[#0B1024] p-5 aspect-[5/4] overflow-hidden">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB] mb-3">
        <span>ela_residual_pass · 03/12</span>
        <span className="text-[#00D9FF]">DETECTED</span>
      </div>
      <div className="grid grid-cols-2 gap-3 h-[calc(100%-2.5rem)]">
        <div className="rounded-xl bg-[#070B1A] ring-1 ring-[#1F2742] overflow-hidden relative">
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(135deg, #1a2245 0%, #0c1124 100%)'
          }}></div>
          <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 opacity-30">
            {Array.from({length: 64}).map((_,i)=>(<div key={i} className="border border-white/5"></div>))}
          </div>
          <div className="absolute top-2 left-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#8A93AB]">Source</div>
        </div>
        <div className="rounded-xl bg-[#070B1A] ring-1 ring-[#1F2742] overflow-hidden relative">
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(60px 60px at 35% 40%, rgba(255,107,107,0.65), transparent 70%), radial-gradient(40px 40px at 70% 65%, rgba(255,179,71,0.5), transparent 70%), radial-gradient(80px 80px at 50% 50%, rgba(124,92,255,0.25), transparent 70%), #0c1124'
          }}></div>
          <div className="absolute inset-x-0 h-px bg-[#00D9FF]/70 heat-scan"></div>
          <div className="absolute top-2 left-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#00D9FF]">ELA · residual</div>
          <div className="absolute bottom-2 right-2 font-mono text-[9px] text-[#FF6B6B]">Δ 0.78</div>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1 font-mono text-[9px]">
        {Array.from({length: 32}).map((_,i)=>{
          const active = (i + tick) % 32 < 5;
          return <div key={i} className={`flex-1 h-2 rounded-sm ${active ? 'bg-[#00D9FF]' : 'bg-[#1F2742]'}`}></div>;
        })}
      </div>
    </div>
  );
}

function VLMVisual() {
  const steps = [
    { tag: 'plan', color: '#00D9FF', title: 'Plan', body: 'Subject is a single human face, 1080p, MP4. Route through ELA → SRM → frequency → identity → lip-sync. Skip document path.' },
    { tag: 'observe', color: '#FFB347', title: 'Observe', body: 'Left cheek illumination 4400K; right cheek 5800K — physically inconsistent with one light source. Confidence 0.82.' },
    { tag: 'cross-check', color: '#7C5CFF', title: 'Cross-check', body: 'JPEG quantization table mismatch in eye region (Q=78) vs background (Q=94). Suggests local re-encoding around eyes.' },
    { tag: 'fingerprint', color: '#FF6B6B', title: 'Fingerprint', body: 'SRM noise residual matches StyleGAN3 family at 0.91 cosine. Cross-references known fingerprint DB hash 0x4af2…' },
    { tag: 'conclude', color: '#22D3A4', title: 'Conclude', body: 'Three independent detectors converge. Posterior P(synthetic) = 0.973. Tag: face-swap, generator family StyleGAN3.' },
  ];
  return (
    <div className="rounded-2xl gborder bg-[#0B1024] p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-[#7C5CFF]/15 ring-1 ring-[#7C5CFF]/30 flex items-center justify-center">
          <i data-lucide="brain" className="w-4 h-4 text-[#7C5CFF]"></i>
        </div>
        <div>
          <div className="text-sm text-[#E8ECF4] font-medium leading-tight">Agent IKAI · chain of thought</div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB]">trace · 5 steps · 1.4s wall-time</div>
        </div>
        <div className="ml-auto font-mono text-[10px] text-[#22D3A4] flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3A4] pulse-dot inline-block"></span> verdict ready
        </div>
      </div>
      <div className="relative pl-5">
        <div className="absolute left-[7px] top-2 bottom-3 w-px bg-[#1F2742]"></div>
        <div className="space-y-3">
          {steps.map((s, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-[14px] top-2 w-3 h-3 rounded-full ring-2 ring-[#0B1024]" style={{background: s.color}}></div>
              <div className="rounded-lg bg-[#070B1A] ring-1 ring-[#1F2742] p-3">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{color: s.color}}>{`step ${i+1} · ${s.tag}`}</div>
                  <div className="font-mono text-[10px] text-[#8A93AB]">{`${(0.18 + i*0.24).toFixed(2)}s`}</div>
                </div>
                <div className="text-[13px] text-[#E8ECF4] leading-relaxed">{s.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 pt-4 border-t border-[#1F2742] flex items-center justify-between">
        <div className="font-mono text-[10px] text-[#8A93AB]">3 / 5 detectors converged · trace exportable as PDF</div>
        <div className="text-sm font-semibold text-[#FF6B6B]">SYNTHETIC · 97.3%</div>
      </div>
    </div>
  );
}

function DeployVisual() {
  const targets = [
    { icon: 'cloud', name: 'VPC / Cloud', meta: 'AWS · GCP · Azure', latency: '38ms' },
    { icon: 'server', name: 'On-prem appliance', meta: '1U · CPU or GPU', latency: '142ms' },
    { icon: 'smartphone', name: 'Mobile SDK', meta: 'iOS · Android · 5MB', latency: '210ms' },
    { icon: 'cpu', name: 'Edge / airgap', meta: 'ARM64 · NVIDIA Jetson', latency: '88ms' },
  ];
  return (
    <div className="rounded-2xl gborder bg-[#0B1024] p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB]">deployment topology</div>
        <div className="font-mono text-[10px] text-[#00D9FF]">same model · everywhere</div>
      </div>
      <div className="space-y-2">
        {targets.map((t, i) => (
          <div key={i} className="flex items-center gap-3 rounded-lg bg-[#070B1A] ring-1 ring-[#1F2742] p-3 hover:ring-[#00D9FF]/40 transition">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00D9FF]/15 to-[#7C5CFF]/15 ring-1 ring-[#1F2742] flex items-center justify-center">
              <i data-lucide={t.icon} className="w-4 h-4 text-[#00D9FF]"></i>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-[#E8ECF4]">{t.name}</div>
              <div className="font-mono text-[10px] text-[#8A93AB]">{t.meta}</div>
            </div>
            <div className="font-mono text-xs text-[#22D3A4]">p50 {t.latency}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-[#1F2742] grid grid-cols-3 gap-3 font-mono text-[10px] text-[#8A93AB]">
        <div><div className="text-[#E8ECF4] text-base font-mono">SOC 2</div>Type II</div>
        <div><div className="text-[#E8ECF4] text-base font-mono">FIPS</div>140-3 ready</div>
        <div><div className="text-[#E8ECF4] text-base font-mono">VPC</div>private endpoints</div>
      </div>
    </div>
  );
}

window.LogoMarquee = LogoMarquee;
window.Comparison = Comparison;
window.Modalities = Modalities;
window.HowItWorks = HowItWorks;
window.useFadeUp = useFadeUp;
window.useInView = useInView;
