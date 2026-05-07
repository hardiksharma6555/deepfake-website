// Hero forensic visual — face SVG with heatmap, scan line, indicators, verdict card.
const { useEffect, useState, useRef, useMemo } = React;

function HeroVisual() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 80);
    return () => clearInterval(id);
  }, []);

  // Heatmap blobs — coordinates are within 0..1 viewBox
  const blobs = useMemo(() => ([
    { cx: 0.36, cy: 0.42, r: 0.07, c: '#FF6B6B', label: 'eyes' },
    { cx: 0.62, cy: 0.43, r: 0.075, c: '#FF6B6B' },
    { cx: 0.50, cy: 0.62, r: 0.06, c: '#FFB347' },
    { cx: 0.42, cy: 0.55, r: 0.045, c: '#FFD24A' },
    { cx: 0.58, cy: 0.55, r: 0.045, c: '#FFD24A' },
    { cx: 0.50, cy: 0.78, r: 0.055, c: '#7C5CFF' },
  ]), []);

  return (
    <div className="relative w-full aspect-[5/6] max-w-[560px] mx-auto select-none">
      {/* Outer frame card */}
      <div className="absolute inset-0 rounded-[28px] gborder bg-[#0B1024]/80 backdrop-blur-xl overflow-hidden">
        {/* Corner brackets */}
        <Bracket pos="tl" /><Bracket pos="tr" /><Bracket pos="bl" /><Bracket pos="br" />

        {/* Top status row */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#8A93AB] z-10">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3A4] pulse-dot inline-block"></span>
            <span>FRAME · 00:{String(Math.floor(tick/12) % 60).padStart(2,'0')}:{String(tick % 60).padStart(2,'0')}</span>
          </div>
          <div className="flex items-center gap-3">
            <span>ELA · ON</span>
            <span className="text-[#00D9FF]">SRM · ON</span>
            <span>FREQ · ON</span>
          </div>
        </div>

        {/* SVG visual */}
        <svg viewBox="0 0 100 120" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="bgGlow" cx="50%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#0E1430" />
              <stop offset="100%" stopColor="#070B1A" />
            </radialGradient>
            <linearGradient id="faceGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#1A2245" />
              <stop offset="100%" stopColor="#0C1124" />
            </linearGradient>
            <radialGradient id="cyanRing" cx="50%" cy="50%" r="50%">
              <stop offset="60%" stopColor="rgba(0,217,255,0)" />
              <stop offset="100%" stopColor="rgba(0,217,255,0.35)" />
            </radialGradient>
            {blobs.map((b, i) => (
              <radialGradient key={i} id={`heat${i}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={b.c} stopOpacity="0.95" />
                <stop offset="60%" stopColor={b.c} stopOpacity="0.25" />
                <stop offset="100%" stopColor={b.c} stopOpacity="0" />
              </radialGradient>
            ))}
            <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
              <path d="M4 0H0V4" fill="none" stroke="rgba(0,217,255,0.10)" strokeWidth="0.15" />
            </pattern>
            <clipPath id="faceClip">
              <ellipse cx="50" cy="58" rx="26" ry="34" />
            </clipPath>
          </defs>

          {/* Background */}
          <rect width="100" height="120" fill="url(#bgGlow)" />
          <rect width="100" height="120" fill="url(#grid)" />

          {/* Outer ring */}
          <circle cx="50" cy="58" r="40" fill="none" stroke="rgba(0,217,255,0.18)" strokeWidth="0.25" strokeDasharray="0.6 0.8" />
          <circle cx="50" cy="58" r="36" fill="url(#cyanRing)" opacity="0.7" />

          {/* Face silhouette */}
          <g clipPath="url(#faceClip)">
            <ellipse cx="50" cy="58" rx="26" ry="34" fill="url(#faceGrad)" />

            {/* Subtle face landmarks */}
            <g stroke="rgba(232,236,244,0.18)" strokeWidth="0.18" fill="none">
              {/* hairline */}
              <path d="M30 40 Q50 30 70 40" />
              {/* nose ridge */}
              <path d="M50 48 L50 64" />
              {/* jaw curves */}
              <path d="M32 64 Q50 92 68 64" />
              {/* cheek lines */}
              <path d="M36 60 Q42 66 44 70" />
              <path d="M64 60 Q58 66 56 70" />
            </g>

            {/* Eyes */}
            <g fill="rgba(232,236,244,0.85)">
              <ellipse cx="40" cy="52" rx="2.2" ry="1.1" />
              <ellipse cx="60" cy="52" rx="2.2" ry="1.1" />
              <circle cx="40" cy="52" r="0.6" fill="#00D9FF" />
              <circle cx="60" cy="52" r="0.6" fill="#00D9FF" />
            </g>
            {/* Mouth */}
            <path d="M44 75 Q50 78 56 75" stroke="rgba(232,236,244,0.55)" strokeWidth="0.4" fill="none" />

            {/* Wireframe mesh — animated subtle */}
            <g stroke="rgba(0,217,255,0.20)" strokeWidth="0.12" fill="none">
              {Array.from({length: 7}).map((_, i) => {
                const y = 38 + i * 6;
                const dy = Math.sin((tick + i*8) * 0.06) * 0.6;
                return <path key={i} d={`M24 ${y+dy} Q50 ${y - 2 + dy} 76 ${y+dy}`} />;
              })}
              {Array.from({length: 9}).map((_, i) => {
                const x = 26 + i * 6;
                return <path key={i} d={`M${x} 38 Q${x + (x<50 ? 2 : -2)} 60 ${x} 88`} />;
              })}
            </g>

            {/* Heatmap blobs */}
            <g style={{ mixBlendMode: 'screen' }}>
              {blobs.map((b, i) => {
                const breathe = 1 + Math.sin((tick + i*10) * 0.05) * 0.08;
                return (
                  <circle key={i} cx={b.cx*100} cy={b.cy*120} r={b.r*100*breathe} fill={`url(#heat${i})`} />
                );
              })}
            </g>

            {/* Scan line */}
            <rect x="22" y={(tick * 0.7) % 80 + 26} width="56" height="0.8" fill="rgba(0,217,255,0.55)" />
            <rect x="22" y={((tick * 0.7) % 80 + 26) - 6} width="56" height="6" fill="url(#scanFade)" />
            <linearGradient id="scanFade" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="rgba(0,217,255,0)" />
              <stop offset="100%" stopColor="rgba(0,217,255,0.18)" />
            </linearGradient>
          </g>

          {/* Face outline */}
          <ellipse cx="50" cy="58" rx="26" ry="34" fill="none" stroke="rgba(0,217,255,0.55)" strokeWidth="0.35" strokeDasharray="1.5 1.2" />

          {/* Landmark crosshairs around face */}
          {[
            [40,52],[60,52],[50,62],[44,72],[56,72],[36,40],[64,40],[36,80],[64,80]
          ].map(([x,y], i) => (
            <g key={i} stroke="rgba(0,217,255,0.7)" strokeWidth="0.18">
              <line x1={x-1.6} y1={y} x2={x-0.6} y2={y} />
              <line x1={x+0.6} y1={y} x2={x+1.6} y2={y} />
              <line x1={x} y1={y-1.6} x2={x} y2={y-0.6} />
              <line x1={x} y1={y+0.6} x2={x} y2={y+1.6} />
            </g>
          ))}

          {/* Indicator labels with leader lines */}
          <g fontFamily="JetBrains Mono, monospace" fontSize="1.5" fill="#8A93AB">
            <g>
              <line x1="62" y1="52" x2="84" y2="44" stroke="rgba(0,217,255,0.35)" strokeWidth="0.12" />
              <circle cx="84" cy="44" r="0.6" fill="#00D9FF" />
              <text x="86" y="44.4" fill="#E8ECF4">PUPIL Δ 2.1px</text>
              <text x="86" y="46.6" fill="#FF6B6B">↯ asymmetric reflection</text>
            </g>
            <g>
              <line x1="38" y1="52" x2="14" y2="44" stroke="rgba(0,217,255,0.35)" strokeWidth="0.12" />
              <circle cx="14" cy="44" r="0.6" fill="#00D9FF" />
              <text x="2" y="42.2" fill="#E8ECF4">FREQ-512</text>
              <text x="2" y="44.4" fill="#FFB347">jpeg ghost +18%</text>
            </g>
            <g>
              <line x1="50" y1="78" x2="20" y2="92" stroke="rgba(0,217,255,0.35)" strokeWidth="0.12" />
              <circle cx="20" cy="92" r="0.6" fill="#00D9FF" />
              <text x="2" y="95" fill="#E8ECF4">LIP-SYNC</text>
              <text x="2" y="97.2" fill="#FF6B6B">phoneme drift 84ms</text>
            </g>
            <g>
              <line x1="52" y1="40" x2="86" y2="22" stroke="rgba(0,217,255,0.35)" strokeWidth="0.12" />
              <circle cx="86" cy="22" r="0.6" fill="#00D9FF" />
              <text x="64" y="20" fill="#E8ECF4">SRM-NOISE</text>
              <text x="64" y="22.2" fill="#7C5CFF">GAN signature: STYLEGAN3</text>
            </g>
          </g>

          {/* Bottom waveform (audio modality hint) */}
          <g transform="translate(0,108)">
            {Array.from({length: 60}).map((_, i) => {
              const h = 1 + Math.abs(Math.sin((i + tick*0.3) * 0.4)) * 4 + (i%7===0 ? 2 : 0);
              return <rect key={i} x={6 + i*1.4} y={6 - h/2} width="0.7" height={h} fill={i % 5 === 0 ? '#00D9FF' : '#1F2742'} opacity={0.6 + (i%7===0 ? 0.4 : 0)} />;
            })}
          </g>
        </svg>

        {/* Bottom modality bar overlay */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB] z-10">
          <span>AUDIO · 24kHz</span>
          <span className="text-[#00D9FF]">5 detectors firing</span>
          <span>p50 · 142ms</span>
        </div>
      </div>

      {/* Floating verdict card */}
      <div className="absolute -right-4 sm:-right-8 top-[58%] w-[260px] sm:w-[280px] rounded-2xl gborder bg-[#11162B]/95 backdrop-blur-xl p-4 shadow-2xl shadow-black/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#FF6B6B]/15 flex items-center justify-center">
              <i data-lucide="shield-alert" className="w-4 h-4 text-[#FF6B6B]"></i>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A93AB]">Verdict · v2.1</div>
          </div>
          <div className="font-mono text-[10px] text-[#22D3A4] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3A4] pulse-dot inline-block"></span> LIVE
          </div>
        </div>
        <div className="mt-3 text-[#E8ECF4] text-lg font-semibold tracking-tight">AI-Generated</div>
        <div className="text-[#8A93AB] text-xs mt-0.5">StyleGAN3 family · post-process: H.264</div>
        <div className="mt-3 flex items-end gap-2">
          <div className="font-mono text-[28px] leading-none text-[#FF6B6B]">97.3<span className="text-base text-[#8A93AB]">%</span></div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-[#8A93AB] mb-1">confidence</div>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-[#1F2742] overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#FF6B6B] to-[#7C5CFF]" style={{ width: '97.3%' }}></div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1 font-mono text-[10px] text-[#8A93AB]">
          <div className="flex justify-between"><span>ELA</span><span className="text-[#FF6B6B]">+++</span></div>
          <div className="flex justify-between"><span>SRM</span><span className="text-[#FF6B6B]">+++</span></div>
          <div className="flex justify-between"><span>TEMP</span><span className="text-[#FFB347]">++</span></div>
          <div className="flex justify-between"><span>LIPSYNC</span><span className="text-[#FF6B6B]">+++</span></div>
        </div>
      </div>

      {/* Side metric chip */}
      <div className="absolute -left-3 sm:-left-6 top-[18%] hidden sm:block">
        <div className="rounded-xl gborder bg-[#11162B]/90 backdrop-blur-xl px-3 py-2">
          <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8A93AB]">Coverage</div>
          <div className="font-mono text-lg text-[#00D9FF] text-glow-cyan">5 / 5</div>
        </div>
      </div>
    </div>
  );
}

function Bracket({ pos }) {
  const map = {
    tl: 'top-3 left-3 border-l border-t',
    tr: 'top-3 right-3 border-r border-t',
    bl: 'bottom-3 left-3 border-l border-b',
    br: 'bottom-3 right-3 border-r border-b',
  };
  return <div className={`absolute ${map[pos]} w-4 h-4 border-[#00D9FF]/60 z-10`}></div>;
}

window.HeroVisual = HeroVisual;
