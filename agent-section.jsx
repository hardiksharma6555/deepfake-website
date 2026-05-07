// Agent IKAI — autonomous forensic agent section
const { useEffect: ____useEffect, useState: ____useState, useRef: ____useRef } = React;

function AgentSection() {
  const trace = [
    { tag: 'INTAKE', tone: '#00D9FF', t: '+0.00s', title: 'Case opened',
      body: 'Inbound: 1080p MP4, 44s, single-speaker. Source: KYC video selfie. Tagging modalities.', icon: 'inbox' },
    { tag: 'PLAN', tone: '#00D9FF', t: '+0.04s', title: 'Plan generated',
      body: 'Dispatch image + temporal + audio + lip-sync detectors. Skip document path. Budget: 1.6s.', icon: 'list-checks' },
    { tag: 'OBSERVE', tone: '#FFB347', t: '+0.31s', title: 'Anomaly · lighting',
      body: 'Asymmetric cheek illumination — 4400K vs 5800K. Inconsistent with claimed single-source environment.', icon: 'eye' },
    { tag: 'TOOL', tone: '#7C5CFF', t: '+0.62s', title: 'Tool · srm-fingerprint',
      body: 'Cosine match 0.91 against StyleGAN3-T fingerprint hash 0x4af2. Hit confirmed in two shards.', icon: 'wrench' },
    { tag: 'CROSS-CHECK', tone: '#7C5CFF', t: '+0.94s', title: 'Lip-sync drift detected',
      body: 'Phoneme-to-viseme drift averages 84ms across 3 utterances. Above 35ms threshold.', icon: 'shuffle' },
    { tag: 'CONCLUDE', tone: '#FF6B6B', t: '+1.42s', title: 'Verdict · synthetic',
      body: 'Three independent detectors converge. Posterior P(synthetic) = 0.973. Generator family: StyleGAN3 + Wav2Lip overlay.', icon: 'gavel' },
  ];
  const [step, setStep] = ____useState(trace.length); // start fully revealed
  const [running, setRunning] = ____useState(false);

  ____useEffect(() => {
    if (!running) return;
    setStep(0);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= trace.length) { clearInterval(id); setRunning(false); }
    }, 600);
    return () => clearInterval(id);
  }, [running]);

  return (
    <section className="relative py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1F2742] to-transparent"></div>

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* LEFT — pitch */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full ring-1 ring-[#7C5CFF]/40 bg-[#7C5CFF]/5 mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7C5CFF] pulse-dot"></span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7C5CFF]">Agent · IKAI</span>
            <span className="font-mono text-[10px] text-[#8A93AB]">v0.4 · public preview</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#E8ECF4]" style={{textWrap:'balance'}}>
            An <span className="bg-gradient-to-r from-[#00D9FF] to-[#7C5CFF] bg-clip-text text-transparent">autonomous forensic analyst</span> that explains itself.
          </h2>
          <p className="mt-5 text-[#8A93AB] text-base sm:text-lg leading-relaxed" style={{textWrap:'pretty'}}>
            IKAI plans, runs detectors, calls external tools, and returns a chain-of-thought report you can defend in front of a regulator. Every step cited. Every step replayable.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <Capability icon="route" title="Adaptive routing" body="Picks detectors per modality." />
            <Capability icon="git-branch" title="Tool use" body="Calls fingerprint DB, C2PA, OSINT." />
            <Capability icon="scroll-text" title="Cited rationale" body="Every claim links to evidence." />
            <Capability icon="circle-pause" title="Abstain mode" body="Says 'I don't know' on ties." />
          </div>

          <div className="mt-8 flex items-center gap-3">
            <button onClick={() => setRunning(true)} disabled={running} className="px-4 py-2.5 rounded-lg bg-[#00D9FF] text-[#070B1A] text-sm font-semibold hover:bg-[#5fe7ff] transition flex items-center gap-2 disabled:opacity-60">
              <i data-lucide="play" className="w-3.5 h-3.5"></i>
              {running ? 'Running trace…' : 'Replay reasoning trace'}
            </button>
            <a href="agent-ikai.html" className="px-4 py-2.5 rounded-lg ring-1 ring-[#1F2742] hover:ring-[#00D9FF]/60 hover:bg-[#11162B] text-[#E8ECF4] text-sm font-medium transition flex items-center gap-2">
              Inside the agent <i data-lucide="arrow-right" className="w-3.5 h-3.5"></i>
            </a>
          </div>
        </div>

        {/* RIGHT — trace */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl gborder bg-[#0B1024] overflow-hidden">
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#1F2742] flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF6B6B]/40"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFB347]/40"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#22D3A4]/40"></div>
              </div>
              <div className="font-mono text-[11px] text-[#8A93AB]">case-2026-04-18-7c2 · ikai trace</div>
              <div className="ml-auto flex items-center gap-3 font-mono text-[10px] text-[#8A93AB]">
                <span className="hidden sm:inline">tokens · 412</span>
                <span className="hidden sm:inline">tools · 4</span>
                <span className="text-[#22D3A4] flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#22D3A4] pulse-dot inline-block"></span>{step >= trace.length ? 'done' : 'thinking'}</span>
              </div>
            </div>

            {/* Subject card */}
            <div className="p-5 border-b border-[#1F2742] bg-[#0A0E1F]/60 flex items-center gap-4">
              <div className="w-20 h-20 rounded-lg overflow-hidden ring-1 ring-[#1F2742] relative shrink-0">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=240&h=240&fit=crop&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0" style={{background: 'radial-gradient(60% 60% at 50% 45%, rgba(255,107,107,0.45), transparent 70%)', mixBlendMode: 'screen'}}></div>
                <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded font-mono text-[8px] uppercase tracking-[0.18em] bg-[#070B1A]/80 text-[#FF6B6B]">subject</div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A93AB]">Subject of investigation</div>
                <div className="text-[#E8ECF4] text-base font-medium mt-0.5 truncate">kyc_selfie_video_44s.mp4</div>
                <div className="font-mono text-[11px] text-[#8A93AB] mt-1">1080p · h.264 · 1.7MB · sha-256 0x4af2…71c</div>
              </div>
              <div className="hidden sm:block text-right">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A93AB]">Posterior</div>
                <div className="font-mono text-2xl text-[#FF6B6B]">{step >= trace.length ? '0.973' : '—'}</div>
              </div>
            </div>

            {/* Trace */}
            <div className="p-5 sm:p-6">
              <div className="relative pl-7">
                <div className="absolute left-[10px] top-1.5 bottom-1.5 w-px bg-[#1F2742]"></div>
                <div className="space-y-3">
                  {trace.map((s, i) => {
                    const visible = i < step;
                    const active = i === step - 1;
                    return (
                      <div key={i} className={`relative transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                        <div className="absolute -left-[22px] top-2.5 w-[10px] h-[10px] rounded-full ring-2 ring-[#0B1024]" style={{background: s.tone}}></div>
                        {active && <div className="absolute -left-[26px] top-1.5 w-[18px] h-[18px] rounded-full" style={{background: s.tone, opacity: 0.25, animation: 'pulseDot 1.6s ease-in-out infinite'}}></div>}
                        <div className={`rounded-lg ring-1 p-3.5 transition-colors ${active ? 'bg-[#11162B] ring-[#1F2742]' : 'bg-[#070B1A] ring-[#1F2742]'}`}>
                          <div className="flex items-center justify-between mb-1.5">
                            <div className="flex items-center gap-2">
                              <i data-lucide={s.icon} className="w-3.5 h-3.5" style={{color: s.tone}}></i>
                              <div className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{color: s.tone}}>{s.tag}</div>
                              <div className="text-sm text-[#E8ECF4] font-medium">{s.title}</div>
                            </div>
                            <div className="font-mono text-[10px] text-[#8A93AB]">{s.t}</div>
                          </div>
                          <div className="text-[13px] text-[#8A93AB] leading-relaxed pl-[22px]">{s.body}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Final verdict bar */}
              <div className={`mt-5 pt-5 border-t border-[#1F2742] flex items-center justify-between transition-opacity ${step >= trace.length ? 'opacity-100' : 'opacity-30'}`}>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FF6B6B]/15 ring-1 ring-[#FF6B6B]/30 flex items-center justify-center">
                    <i data-lucide="shield-alert" className="w-4 h-4 text-[#FF6B6B]"></i>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A93AB]">Final verdict</div>
                    <div className="text-[#E8ECF4] font-semibold">SYNTHETIC · StyleGAN3 + Wav2Lip</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 rounded-md ring-1 ring-[#1F2742] hover:ring-[#00D9FF]/60 text-xs text-[#E8ECF4] transition flex items-center gap-1.5">
                    <i data-lucide="download" className="w-3 h-3"></i> Export PDF
                  </button>
                  <button className="px-3 py-1.5 rounded-md bg-[#00D9FF] text-[#070B1A] text-xs font-semibold transition flex items-center gap-1.5">
                    <i data-lucide="git-pull-request" className="w-3 h-3"></i> Send to case
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Tool callouts under trace */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { n: 'srm-fingerprint', m: '0.91 cosine', c: '#FF6B6B' },
              { n: 'c2pa-verify', m: 'no manifest', c: '#FFB347' },
              { n: 'osint-reverse', m: '0 hits', c: '#8A93AB' },
              { n: 'lipsync-drift', m: '84ms avg', c: '#FF6B6B' },
            ].map((t, i) => (
              <div key={i} className="rounded-lg ring-1 ring-[#1F2742] bg-[#0C1124] p-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB] truncate">{t.n}</div>
                <div className="font-mono text-sm mt-1" style={{color: t.c}}>{t.m}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Capability({ icon, title, body }) {
  return (
    <div className="rounded-xl gborder-soft bg-[#0C1124] p-3.5">
      <i data-lucide={icon} className="w-4 h-4 text-[#00D9FF] mb-2"></i>
      <div className="text-sm text-[#E8ECF4] font-medium">{title}</div>
      <div className="text-xs text-[#8A93AB] mt-0.5 leading-snug">{body}</div>
    </div>
  );
}

window.AgentSection = AgentSection;
