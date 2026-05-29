import { useMemo } from 'react'
import { motion } from 'framer-motion'

/* ═══════════════════════════════════════════════════════════
   FILTER DEFS
   ═══════════════════════════════════════════════════════════ */
function FilterDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        {/* Heavy warp — applied ONLY to the golden centre */}
        <filter id="warp-centre" x="-60%" y="-60%" width="220%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022 0.016" numOctaves="5" seed="9" result="noise">
            <animate attributeName="baseFrequency" values="0.022 0.016;0.05 0.032;0.012 0.045;0.038 0.022;0.022 0.016" dur="9s" repeatCount="indefinite" />
            <animate attributeName="seed" values="9;33;61;14;77;9" dur="6s" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G">
            <animate attributeName="scale" values="0;240;70;280;30;190;0" dur="9s" repeatCount="indefinite" />
          </feDisplacementMap>
        </filter>

        {/* Mild grid warp — barely perceptible when calm, violent at peaks */}
        <filter id="warp-grid" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="turbulence" baseFrequency="0.007" numOctaves="3" seed="4" result="gnoise">
            <animate attributeName="baseFrequency" values="0.007;0.025;0.004;0.020;0.007" dur="18s" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="gnoise" scale="0" xChannelSelector="R" yChannelSelector="G">
            <animate attributeName="scale" values="0;55;8;70;0" dur="15s" repeatCount="indefinite" />
          </feDisplacementMap>
        </filter>

        {/* Cylindrical gradient for VERTICAL bars */}
        <linearGradient id="grad-v-bar" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#111318" />
          <stop offset="12%"  stopColor="#3a3d4a" />
          <stop offset="30%"  stopColor="#8a8fa0" />
          <stop offset="45%"  stopColor="#d4d8e8" />
          <stop offset="50%"  stopColor="#f0f3ff" />
          <stop offset="55%"  stopColor="#d4d8e8" />
          <stop offset="70%"  stopColor="#8a8fa0" />
          <stop offset="88%"  stopColor="#3a3d4a" />
          <stop offset="100%" stopColor="#111318" />
        </linearGradient>

        {/* Cylindrical gradient for HORIZONTAL bars */}
        <linearGradient id="grad-h-bar" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#111318" />
          <stop offset="12%"  stopColor="#3a3d4a" />
          <stop offset="30%"  stopColor="#7a7e8e" />
          <stop offset="45%"  stopColor="#c8ccdc" />
          <stop offset="50%"  stopColor="#eaeeff" />
          <stop offset="55%"  stopColor="#c8ccdc" />
          <stop offset="70%"  stopColor="#7a7e8e" />
          <stop offset="88%"  stopColor="#3a3d4a" />
          <stop offset="100%" stopColor="#111318" />
        </linearGradient>

        {/* Bolt (intersection knot) radial gradient */}
        <radialGradient id="grad-bolt" cx="38%" cy="32%" r="55%">
          <stop offset="0%"   stopColor="#f0f3ff" />
          <stop offset="25%"  stopColor="#c0c4d8" />
          <stop offset="60%"  stopColor="#606478" />
          <stop offset="100%" stopColor="#1a1c28" />
        </radialGradient>

        {/* Ambient occlusion shadow under bars */}
        <filter id="bar-shadow" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.7" />
        </filter>
      </defs>
    </svg>
  )
}

/* ═══════════════════════════════════════════════════════════
   LAYER 1 — RENAISSANCE: metallic steel grid
   Main bars = thick SVG rects with cylindrical gradient
   Sub-grid  = thin hairlines
   ═══════════════════════════════════════════════════════════ */
function RenaissanceGrid() {
  const W = 1920
  const H = 1080
  const BAR_W = 7       // width of main structural bars
  const BOLT_R = 6      // radius of intersection bolts

  // Structural grid: 8 cols × 5 rows  (9 × 6 lines)
  const COLS = 8
  const ROWS = 5
  const xs = Array.from({ length: COLS + 1 }, (_, i) => Math.round((i / COLS) * W))
  const ys = Array.from({ length: ROWS + 1 }, (_, i) => Math.round((i / ROWS) * H))

  // Sub-grid: 4 subdivisions per cell
  const SUB = 4
  const subXs = Array.from({ length: COLS * SUB + 1 }, (_, i) => (i / (COLS * SUB)) * W)
  const subYs = Array.from({ length: ROWS * SUB + 1 }, (_, i) => (i / (ROWS * SUB)) * H)

  return (
    <svg
      id="renaissance-layer"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ filter: 'url(#warp-grid)' }}
      aria-label="Renaissance metallic grid — mathematical perfection"
    >
      {/* ── Sub-grid hairlines ─────────────────────────────── */}
      <g opacity="0.18" stroke="#8892aa" strokeWidth="0.6">
        {subXs.map((x, i) => <line key={`sx${i}`} x1={x} y1={0} x2={x} y2={H} />)}
        {subYs.map((y, i) => <line key={`sy${i}`} x1={0} y1={y} x2={W} y2={y} />)}
      </g>

      {/* ── Ambient shadow under main bars ─────────────────── */}
      <g filter="url(#bar-shadow)" opacity="0.9">
        {xs.map((x, i) => (
          <rect key={`vs${i}`} x={x - BAR_W / 2 + 2} y={0} width={BAR_W} height={H} fill="#000" opacity="0.5" />
        ))}
        {ys.map((y, i) => (
          <rect key={`hs${i}`} x={0} y={y - BAR_W / 2 + 2} width={W} height={BAR_W} fill="#000" opacity="0.5" />
        ))}
      </g>

      {/* ── Vertical metallic bars ─────────────────────────── */}
      {xs.map((x, i) => (
        <rect
          key={`vb${i}`}
          x={x - BAR_W / 2}
          y={0}
          width={BAR_W}
          height={H}
          fill="url(#grad-v-bar)"
        />
      ))}

      {/* ── Horizontal metallic bars ───────────────────────── */}
      {ys.map((y, i) => (
        <rect
          key={`hb${i}`}
          x={0}
          y={y - BAR_W / 2}
          width={W}
          height={BAR_W}
          fill="url(#grad-h-bar)"
        />
      ))}

      {/* ── Intersection bolts ─────────────────────────────── */}
      {xs.map((x) =>
        ys.map((y) => (
          <circle
            key={`bolt-${x}-${y}`}
            cx={x}
            cy={y}
            r={BOLT_R}
            fill="url(#grad-bolt)"
          />
        ))
      )}

      {/* ── Specular highlight (thin bright line along top of h-bars) */}
      {ys.map((y, i) => (
        <line
          key={`spec${i}`}
          x1={0}
          y1={y - BAR_W / 2 + 0.8}
          x2={W}
          y2={y - BAR_W / 2 + 0.8}
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="0.8"
        />
      ))}
      {xs.map((x, i) => (
        <line
          key={`vspec${i}`}
          x1={x - BAR_W / 2 + 0.8}
          y1={0}
          x2={x - BAR_W / 2 + 0.8}
          y2={H}
          stroke="rgba(255,255,255,0.20)"
          strokeWidth="0.6"
        />
      ))}

      {/* ── Golden-ratio guides (faint dashed overlay) ─────── */}
      {(() => {
        const phi = 1.6180339887
        return (
          <g stroke="rgba(210,160,60,0.22)" strokeWidth="0.8" strokeDasharray="12 8" fill="none">
            <line x1={W / phi} y1={0} x2={W / phi} y2={H} />
            <line x1={W - W / phi} y1={0} x2={W - W / phi} y2={H} />
            <line x1={0} y1={H / phi} x2={W} y2={H / phi} />
            <line x1={0} y1={H - H / phi} x2={W} y2={H - H / phi} />
          </g>
        )
      })()}

      {/* ── Cross-hairs at dead centre ──────────────────────── */}
      <g stroke="rgba(210,160,60,0.30)" strokeWidth="0.7">
        <line x1={W / 2} y1={0} x2={W / 2} y2={H} />
        <line x1={0} y1={H / 2} x2={W} y2={H / 2} />
      </g>

    </svg>
  )
}

/* ═══════════════════════════════════════════════════════════
   LAYER 2 — BAROQUE: autumn leaves
   Warm, earthy autumn palette — orange, crimson, ochre, russet
   Movement = tumbling leaf fall (spin + drift)
   ═══════════════════════════════════════════════════════════ */
const LEAVES = [
  // Giant drifting canopies
  {
    id: 'canopy-1',
    gradient: 'radial-gradient(ellipse at 38% 42%, #385d43 0%, #1f3624 50%, #0d1a10 80%, transparent 100%)',
    w: 780, h: 520, dur: 16, rx: 0.32, ry: 0.26, phase: 0, morphDur: 8, spin: 12,
  },
  {
    id: 'canopy-2',
    gradient: 'radial-gradient(ellipse at 58% 35%, #4c8a5c 0%, #2e5c3b 45%, #14331e 78%, transparent 100%)',
    w: 700, h: 460, dur: 20, rx: 0.28, ry: 0.34, phase: Math.PI * 0.8, morphDur: 10, spin: -9,
  },
  // Mid-size swirling leaves
  {
    id: 'leaf-1',
    gradient: 'radial-gradient(ellipse at 45% 50%, #8c9d64 0%, #586638 52%, transparent 100%)',
    w: 440, h: 300, dur: 8, rx: 0.40, ry: 0.38, phase: Math.PI * 0.4, morphDur: 4.5, spin: 25,
  },
  {
    id: 'leaf-2',
    gradient: 'radial-gradient(ellipse at 52% 44%, #d3c457 0%, #998c32 50%, transparent 100%)',
    w: 400, h: 260, dur: 10, rx: 0.36, ry: 0.40, phase: Math.PI * 1.5, morphDur: 5, spin: -18,
  },
  {
    id: 'leaf-3',
    gradient: 'radial-gradient(ellipse at 40% 55%, #9cb396 0%, #687e63 50%, transparent 100%)',
    w: 360, h: 240, dur: 7, rx: 0.44, ry: 0.35, phase: Math.PI * 1.1, morphDur: 3.5, spin: 32,
  },
  // Fast small sparks (embers, small leaves)
  {
    id: 'ember-1',
    gradient: 'radial-gradient(circle, #6ca870 0%, #3e7342 45%, transparent 100%)',
    w: 220, h: 160, dur: 4, rx: 0.46, ry: 0.44, phase: Math.PI * 0.2, morphDur: 2.5, spin: -55,
  },
  {
    id: 'ember-2',
    gradient: 'radial-gradient(circle, #ebd970 0%, #a6973c 40%, transparent 100%)',
    w: 200, h: 140, dur: 5, rx: 0.42, ry: 0.48, phase: Math.PI * 1.8, morphDur: 2, spin: 48,
  },
  {
    id: 'ember-3',
    gradient: 'radial-gradient(circle, #24462c 0%, #112516 40%, transparent 100%)',
    w: 180, h: 120, dur: 3.5, rx: 0.50, ry: 0.42, phase: Math.PI * 0.95, morphDur: 1.8, spin: -70,
  },
]

function generateLeafBR(seed) {
  const r = (n, lo = 15, hi = 78) =>
    Math.round(Math.abs(Math.sin(seed * 11.3 + n * 19.7)) * (hi - lo) + lo)
  return Array.from({ length: 8 }, (_, i) =>
    `${r(i * 2)}% ${100 - r(i * 2)}% ${r(i * 2 + 1)}% ${100 - r(i * 2 + 1)}% / ${r(i * 3)}% ${r(i * 3 + 1)}% ${100 - r(i * 3 + 1)}% ${100 - r(i * 3)}%`
  )
}

function AutumnLeaf({ leaf }) {
  const { id, gradient, w, h, dur, rx, ry, phase, morphDur, spin } = leaf
  const seed = id.split('').reduce((s, c) => s + c.charCodeAt(0), 0)
  const morphFrames = useMemo(() => generateLeafBR(seed), [seed])

  const steps = 14
  const xs = Array.from({ length: steps + 1 }, (_, i) => {
    const t = (i / steps) * Math.PI * 2 + phase
    return `calc(50vw - ${w / 2}px + ${rx * 100}vw * ${Math.cos(t).toFixed(4)})`
  })
  const ys = Array.from({ length: steps + 1 }, (_, i) => {
    const t = (i / steps) * Math.PI * 2 * 1.27 + phase + 0.5
    return `calc(50vh - ${h / 2}px + ${ry * 100}vh * ${Math.sin(t).toFixed(4)})`
  })

  return (
    <motion.div
      id={id}
      aria-hidden="true"
      style={{
        position: 'absolute',
        width: w,
        height: h,
        background: gradient,
        mixBlendMode: 'screen',
        opacity: 0.88,
        willChange: 'transform, border-radius',
        pointerEvents: 'none',
      }}
      animate={{
        x: xs,
        y: ys,
        borderRadius: morphFrames,
        rotate: [0, spin, spin * 0.4, spin * 1.6, spin * -0.3, spin * 0.9, 0],
        scale: [1, 1.15, 0.88, 1.22, 0.82, 1.10, 1],
      }}
      transition={{
        x: { duration: dur, repeat: Infinity, ease: 'linear' },
        y: { duration: dur * 1.35, repeat: Infinity, ease: 'linear' },
        borderRadius: { duration: morphDur, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' },
        rotate: { duration: dur * 0.8, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' },
        scale: { duration: morphDur * 1.1, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' },
      }}
    />
  )
}

/* ═══════════════════════════════════════════════════════════
   GOLDEN CENTRE — torn by Mannerism filter
   ═══════════════════════════════════════════════════════════ */
function GoldenCentre() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
      style={{ zIndex: 30 }}
      aria-label="Perfect golden centre"
    >
      {[440, 300, 190].map((d, i) => (
        <div key={d} className="absolute rounded-full" style={{
          width: d, height: d,
          border: `${[0.5, 1, 1.5][i]}px solid rgba(201,168,76,${[0.08, 0.16, 0.26][i]})`,
          filter: 'url(#warp-centre)',
        }} />
      ))}

      {/* The diamond */}
      <div style={{
        position: 'absolute',
        width: 96, height: 96,
        background: 'linear-gradient(135deg, #fff8d0 0%, #f0d080 28%, #c9a84c 62%, #7a5c10 100%)',
        transform: 'rotate(45deg)',
        boxShadow: `
          0 0 0 2px rgba(240,208,128,0.7),
          0 0 50px 12px rgba(201,168,76,0.8),
          0 0 120px 40px rgba(201,168,76,0.35),
          0 0 240px 90px rgba(201,168,76,0.12)
        `,
        filter: 'url(#warp-centre)',
        zIndex: 31,
      }} />

      {/* Tiny inner sun */}
      <div style={{
        position: 'absolute',
        width: 24, height: 24,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 30%, #ffffff 0%, #fff8d0 30%, #f0d080 70%, #c9a84c 100%)',
        boxShadow: '0 0 30px 12px rgba(255,240,180,0.95)',
        filter: 'url(#warp-centre)',
        zIndex: 32,
      }} />
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   FLOATING MICRO-LEAVES — tiny embers / spores drifting
   ═══════════════════════════════════════════════════════════ */
function MicroLeaves() {
  const items = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: 10 + Math.random() * 80,
      size: 2 + Math.random() * 5,
      dur: 5 + Math.random() * 10,
      delay: Math.random() * 8,
      color: [
        'rgba(76, 138, 92, 0.7)',   // Vibrant green
        'rgba(140, 157, 100, 0.65)', // Olive green
        'rgba(211, 196, 87, 0.65)',  // Yellow
        'rgba(156, 179, 150, 0.6)',  // Sage green
        'rgba(31, 54, 36, 0.75)',    // Forest green
      ][i % 5],
    })),
  [])

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {items.map(p => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size * 0.6,
            background: p.color,
            borderRadius: '60% 40% 70% 30% / 50% 60% 40% 50%',
          }}
          animate={{
            y: [0, 40, -20, 80, 10, 0],
            x: [0, 20, -15, 30, -8, 0],
            rotate: [0, 45, -30, 90, 20, 0],
            opacity: [0, 0.85, 0.5, 0.9, 0.3, 0],
            scale: [0.6, 1.3, 0.8, 1.5, 0.7, 0.6],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export default function App() {
  return (
    <main
      id="mannerism-canvas"
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#0a0604' }}
      aria-label="Mannerism — Renaissance steel grid vs Baroque autumn leaves"
    >
      <FilterDefs />

      {/* LAYER 1 — Metallic steel grid (Renaissance) */}
      <RenaissanceGrid />

      {/* LAYER 2 — Autumn leaves (Baroque) */}
      {LEAVES.map(leaf => <AutumnLeaf key={leaf.id} leaf={leaf} />)}

      {/* Micro-leaf embers */}
      <MicroLeaves />

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at 50% 50%, transparent 18%, rgba(10,6,4,0.5) 72%, rgba(10,6,4,0.92) 100%)',
        zIndex: 20,
      }} aria-hidden="true" />

      {/* LAYER 3 — Golden centre (Mannerism tension) */}
      <GoldenCentre />
    </main>
  )
}
