import React from 'react'
import {
  ANATOMY_CALLOUTS,
  type AnatomyComponentCallout,
  interpolateCamera,
  type StageSpec,
} from '../data/explainerSpec'

interface CryoAnatomyStageProps {
  frame: number
  currentStage: StageSpec
  selectedCallout: AnatomyComponentCallout | null
  onSelectCallout: (callout: AnatomyComponentCallout) => void
  layers: {
    primaryTransport: boolean
    energyActuation: boolean
    controlState: boolean
    cutawayView: boolean
    lossesAndLimits: boolean
  }
}

export const CryoAnatomyStage: React.FC<CryoAnatomyStageProps> = ({
  frame,
  currentStage,
  selectedCallout,
  onSelectCallout,
  layers,
}) => {
  const cam = interpolateCamera(frame)
  const isStage1 = currentStage.id === 1
  const isStage2 = currentStage.id === 2
  const isStage3 = currentStage.id === 3
  const isStage4 = currentStage.id === 4
  const isStage5 = currentStage.id === 5

  // Deterministic phase offsets driven strictly by frame index (0..1019)
  const flowDashOffset = -((frame * 2.4) % 48)
  const slowFlowDashOffset = -((frame * 1.1) % 36)
  const regenDashOffset = (frame * 2.0) % 40
  const controlPulseOpacity = 0.55 + 0.35 * Math.sin((frame / 30) * Math.PI * 1.2)

  // Stage 2 sectional close-up progress (0..1 during frames 150..299)
  const mtzFrontProgress =
    frame < 150
      ? 0.25
      : frame <= 299
        ? 0.25 + ((frame - 150) / 150) * 0.42
        : 0.67

  // Stage 4 thermal wave front (0..1 during frames 510..749)
  const regenThermalProgress =
    frame < 510
      ? 0.15
      : frame <= 749
        ? Math.min(1, (frame - 510) / 210)
        : 0.3

  // Deterministic particle coordinates for Vessel A cutaway (H2O & CO2 capture vs N2/O2 passage)
  const feedParticles = Array.from({ length: 18 }, (_, i) => {
    const seed = i * 37.3
    const laneX = 272 + (i % 6) * 14
    const cycle = ((frame * (isStage2 ? 0.85 : 1.5) + seed) % 140) / 140
    // y goes from bottom of Vessel A (318) to top of Vessel A (165)
    const y = 318 - cycle * 153
    const isH2O = i % 3 === 1
    const isCO2 = i % 3 === 2
    // H2O trapped in lower basal layer (y > 268), CO2 trapped in middle sieve layer (y > 215)
    const trappedY = isH2O ? 275 + (i % 3) * 9 : isCO2 ? 225 + (i % 4) * 8 : y
    const effectiveY = isH2O ? Math.max(y, trappedY) : isCO2 ? Math.max(y, trappedY) : y
    const isCaptured = (isH2O && y <= trappedY) || (isCO2 && y <= trappedY)
    return {
      id: i,
      x: laneX + Math.sin(cycle * 6 + i) * 3,
      y: effectiveY,
      type: isH2O ? 'H2O' : isCO2 ? 'CO2' : 'N2',
      isCaptured,
    }
  })

  // Deterministic desorption particles in Vessel B during Stage 4 (counter-current downward/vent)
  const regenParticles = Array.from({ length: 14 }, (_, i) => {
    const seed = i * 29.1
    const laneX = 274 + (i % 5) * 16
    const cycle = ((frame * 1.3 + seed) % 120) / 120
    // Counter-current flow from top of Vessel B (355) to bottom vent (495)
    const y = 355 + cycle * 140
    const isDesorbed = i % 2 === 0
    return {
      id: i,
      x: laneX + Math.cos(cycle * 5 + i) * 2.5,
      y,
      isDesorbed,
    }
  })

  const showCutaway = layers.cutawayView || isStage2 || isStage4

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-[#344257] bg-[#0B1019] bg-tech-grid shadow-2xl">
      {/* Top Diagnostic Telemetry Ribbon inside Stage */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#344257]/70 bg-[#0B1019]/90 px-4 py-2.5 text-xs font-mono">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded bg-[#00E5FF]/15 px-2 py-0.5 text-[#00E5FF] font-semibold border border-[#00E5FF]/40">
            <span className="h-2 w-2 rounded-full bg-[#00E5FF]" />
            {currentStage.code}
          </span>
          <span className="text-[#F1F5F9] font-medium">{currentStage.title}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#94A3B8]">
          <span className="rounded border border-[#344257] bg-[#111827] px-2 py-0.5 text-[#CBD5E1]">
            SCALE: {currentStage.scaleLabel}
          </span>
          <span className="rounded border border-[#FFD166]/40 bg-[#FFD166]/10 px-2 py-0.5 text-[#FFD166]">
            TIME: {currentStage.timeScaleLabel}
          </span>
          <span className="rounded border border-[#9D4EDD]/40 bg-[#9D4EDD]/10 px-2 py-0.5 text-[#D8B4FE]">
            BASIS: {currentStage.evidenceGrade.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Main Interactive SVG Viewport with 3D / Camera Transform */}
      <div
        className="relative w-full aspect-[16/9] min-h-[420px] flex items-center justify-center overflow-hidden"
        style={{ perspective: '1400px' }}
      >
        <div
          className="w-full h-full flex items-center justify-center"
          style={{
            willChange: 'transform',
            transform: `translate3d(${cam.x}px, ${cam.y}px, 0px) scale(${cam.scale}) rotateX(${cam.rotateX}deg) rotateZ(${cam.rotateZ}deg)`,
            transition: 'transform 60ms linear',
          }}
        >
          <svg
            viewBox="0 0 1000 560"
            className="w-full h-full select-none"
            role="img"
            aria-label={`Cryogenic feed purification anatomical schematic at frame ${frame}, ${currentStage.title}`}
          >
            <defs>
              {/* Glow filters for explanatory overlays */}
              <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="violetGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Vessel metallic gradient (#344257 neutral material) */}
              <linearGradient id="vesselMetallic" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#263142" />
                <stop offset="35%" stopColor="#344257" />
                <stop offset="70%" stopColor="#43546E" />
                <stop offset="100%" stopColor="#253040" />
              </linearGradient>

              {/* Cold box neutral gradient */}
              <linearGradient id="coldBoxMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1D2636" />
                <stop offset="50%" stopColor="#2B374B" />
                <stop offset="100%" stopColor="#161E2B" />
              </linearGradient>

              {/* Packed bed pattern */}
              <pattern id="sievePattern" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.6" fill="#4B5E78" opacity="0.55" />
                <circle cx="8" cy="8" r="1.6" fill="#4B5E78" opacity="0.55" />
              </pattern>

              {/* Basal alumina pattern */}
              <pattern id="aluminaPattern" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="4" cy="4" r="2.2" fill="#64748B" opacity="0.5" />
                <circle cx="10" cy="9" r="2.2" fill="#64748B" opacity="0.5" />
              </pattern>

              {/* Arrow markers */}
              <marker
                id="arrowCyan"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#00E5FF" />
              </marker>
              <marker
                id="arrowGold"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#FFD166" />
              </marker>
              <marker
                id="arrowViolet"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#9D4EDD" />
              </marker>
            </defs>

            {/* Technical Stage Reference Coordinates & ZoneDividers */}
            <g opacity={isStage2 ? 0.25 : 0.65}>
              <line x1="205" y1="40" x2="205" y2="525" stroke="#344257" strokeDasharray="4 6" />
              <line x1="600" y1="40" x2="600" y2="525" stroke="#344257" strokeDasharray="4 6" />
              <text x="30" y="58" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">
                01 // COMPRESSION &amp; COOLING
              </text>
              <text x="220" y="58" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
                02 // FRONT-END PURIFICATION (DUAL ADSORBENT VESSELS)
              </text>
              <text x="615" y="58" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
                03 // CRYOGENIC COLD BOX (VACUUM CAN &amp; DISTILLATION)
              </text>
            </g>

            {/* ============================================================
                ZONE 1: UPSTREAM COMPRESSION, AFTERCOOLER & KNOCKOUT
               ============================================================ */}
            <g opacity={isStage2 ? 0.35 : 1}>
              {/* Atmospheric Air Intake Duct */}
              <rect
                x="24"
                y="235"
                width="46"
                height="32"
                rx="3"
                fill="url(#vesselMetallic)"
                stroke="#4B5E78"
                strokeWidth="1.5"
              />
              <text x="24" y="226" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
                ATM AIR FEED
              </text>
              <text x="24" y="282" fill="#64748B" fontSize="8.5" fontFamily="JetBrains Mono">
                N₂ + O₂ + H₂O + CO₂
              </text>

              {/* Main Air Compressor (MAC) + Aftercooler Symbol */}
              <polygon
                points="70,228 112,240 112,262 70,274"
                fill="url(#vesselMetallic)"
                stroke="#64748B"
                strokeWidth="1.5"
              />
              <text x="76" y="254" fill="#E2E8F0" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">
                MAC
              </text>

              {/* Aftercooler & Condensate Knock-Out Vessel */}
              <rect
                x="124"
                y="220"
                width="44"
                height="74"
                rx="10"
                fill="url(#vesselMetallic)"
                stroke="#4B5E78"
                strokeWidth="1.5"
              />
              <line x1="130" y1="248" x2="162" y2="248" stroke="#64748B" strokeDasharray="2 2" />
              <text x="131" y="241" fill="#CBD5E1" fontSize="8" fontFamily="JetBrains Mono">
                COOLER
              </text>
              <text x="133" y="266" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono">
                KO DRUM
              </text>

              {/* Bulk Condensate Drain (Mass Balance Accounting) */}
              <path
                d="M 146 294 L 146 326 L 166 326"
                fill="none"
                stroke="#64748B"
                strokeWidth="1.5"
              />
              <text x="122" y="340" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono">
                BULK H₂O(l) DRAIN
              </text>

              {/* Feed manifold from Knockout Drum to Vessel A / Vessel B split */}
              <path
                d="M 168 252 L 218 252 L 218 328 L 310 328 L 310 318"
                fill="none"
                stroke="#344257"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {layers.primaryTransport && (
                <path
                  d="M 28 251 L 124 251 M 168 252 L 218 252 L 218 328 L 310 328 L 310 318"
                  fill="none"
                  stroke="#00E5FF"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeDashoffset={flowDashOffset}
                  filter="url(#cyanGlow)"
                />
              )}
            </g>

            {/* ============================================================
                ZONE 2A: ADSORBENT VESSEL A (ONLINE / ACTIVE PURIFICATION)
               ============================================================ */}
            <g>
              {/* Focus Highlight Halo during Stage 1 & Stage 2 */}
              {(isStage1 || isStage2) && (
                <rect
                  x="248"
                  y="142"
                  width="124"
                  height="190"
                  rx="24"
                  fill="none"
                  stroke="#00E5FF"
                  strokeWidth={isStage2 ? '2' : '1.2'}
                  strokeDasharray="5 4"
                  opacity={isStage2 ? 0.85 : 0.45}
                />
              )}

              {/* Vessel A Outer Structural Shell (#344257) */}
              <rect
                x="260"
                y="152"
                width="100"
                height="168"
                rx="22"
                fill="url(#vesselMetallic)"
                stroke="#64748B"
                strokeWidth="2.2"
              />

              {/* Vessel A Cutaway Interior (Layered Adsorbent Bed) */}
              {showCutaway && (
                <g>
                  <rect
                    x="268"
                    y="168"
                    width="84"
                    height="136"
                    rx="10"
                    fill="#0F172A"
                    stroke="#4B5E78"
                    strokeWidth="1"
                  />

                  {/* Upper Sieve Zone (CO2 + trace HC removal) */}
                  <rect
                    x="270"
                    y="174"
                    width="80"
                    height="90"
                    fill="url(#sievePattern)"
                  />

                  {/* Basal Moisture Zone (H2O vapor removal) */}
                  <rect
                    x="270"
                    y="264"
                    width="80"
                    height="38"
                    fill="url(#aluminaPattern)"
                  />

                  {/* Mass Transfer Zone (MTZ) Dynamic Overlay */}
                  <rect
                    x="270"
                    y={302 - mtzFrontProgress * 110}
                    width="80"
                    height={mtzFrontProgress * 110}
                    fill="#00E5FF"
                    opacity="0.12"
                  />
                  <line
                    x1="270"
                    y1={302 - mtzFrontProgress * 110}
                    x2="350"
                    y2={302 - mtzFrontProgress * 110}
                    stroke="#00E5FF"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />

                  {/* Bed Distributor Grids */}
                  <line x1="270" y1="264" x2="350" y2="264" stroke="#64748B" strokeWidth="1" strokeDasharray="2 2" />
                  <line x1="270" y1="302" x2="350" y2="302" stroke="#64748B" strokeWidth="1.5" />
                  <line x1="270" y1="174" x2="350" y2="174" stroke="#64748B" strokeWidth="1.5" />

                  {/* Selective Adsorption Particles inside Vessel A */}
                  {feedParticles.map((p) => {
                    if (p.type === 'N2' && !layers.primaryTransport) return null
                    const fill =
                      p.type === 'N2'
                        ? '#00E5FF'
                        : p.type === 'H2O'
                          ? '#38BDF8'
                          : '#F59E0B'
                    return (
                      <g key={p.id} transform={`translate(${p.x}, ${p.y})`}>
                        <circle
                          r={p.type === 'N2' ? 2.3 : 2.8}
                          fill={fill}
                          opacity={p.isCaptured ? 0.9 : 0.85}
                        />
                        {p.isCaptured && isStage2 && (
                          <circle
                            r="5"
                            fill="none"
                            stroke={fill}
                            strokeWidth="0.8"
                            opacity="0.55"
                          />
                        )}
                      </g>
                    )
                  })}
                </g>
              )}

              {/* Vessel A Header Labels */}
              <text x="270" y="144" fill="#F1F5F9" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                VESSEL A [ONLINE]
              </text>
              <text x="366" y="188" fill="#00E5FF" fontSize="8.5" fontFamily="JetBrains Mono">
                ← CLEAN ZONE (N₂/O₂)
              </text>
              <text x="366" y="232" fill="#CBD5E1" fontSize="8.5" fontFamily="JetBrains Mono">
                ← CO₂ MTZ FRONT
              </text>
              <text x="366" y="284" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono">
                ← BASAL H₂O CAPTURE
              </text>
            </g>

            {/* ============================================================
                STAGE 2 SPECIALIST OVERLAY: SECTIONAL CONCENTRATION & PORE INSET
               ============================================================ */}
            {isStage2 && (
              <g transform="translate(38, 86)">
                <rect
                  x="0"
                  y="0"
                  width="195"
                  height="168"
                  rx="8"
                  fill="#0B1019"
                  fillOpacity="0.94"
                  stroke="#00E5FF"
                  strokeWidth="1.4"
                />
                <text x="12" y="20" fill="#00E5FF" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">
                  SECTIONAL PROFILE (QUALITATIVE)
                </text>
                <text x="12" y="33" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono">
                  Selective Physisorption vs. Bed Height (z/L)
                </text>

                {/* Qualitative Axes */}
                <line x1="28" y1="132" x2="178" y2="132" stroke="#4B5E78" strokeWidth="1" />
                <line x1="28" y1="46" x2="28" y2="132" stroke="#4B5E78" strokeWidth="1" />
                <text x="32" y="54" fill="#64748B" fontSize="7.5" fontFamily="JetBrains Mono">
                  Outlet (z=L)
                </text>
                <text x="32" y="127" fill="#64748B" fontSize="7.5" fontFamily="JetBrains Mono">
                  Inlet (z=0)
                </text>
                <text x="115" y="144" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono">
                  Rel. Conc. (C/C₀)
                </text>

                {/* H2O curve (sharp drop near inlet) */}
                <path
                  d="M 168 130 C 120 126, 55 118, 30 98 L 30 48"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2"
                />
                {/* CO2 S-curve (MTZ wave mid-bed) */}
                <path
                  d="M 168 130 C 155 110, 95 96, 42 74 C 32 68, 30 60, 30 48"
                  fill="none"
                  stroke="#FFD166"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                {/* N2/O2 bulk carrier (unadsorbed) */}
                <line x1="168" y1="130" x2="168" y2="48" stroke="#00E5FF" strokeWidth="2" />

                {/* Legend */}
                <circle cx="16" cy="155" r="3" fill="#38BDF8" />
                <text x="23" y="158" fill="#CBD5E1" fontSize="7.5" fontFamily="JetBrains Mono">
                  H₂O
                </text>
                <circle cx="56" cy="155" r="3" fill="#FFD166" />
                <text x="63" y="158" fill="#CBD5E1" fontSize="7.5" fontFamily="JetBrains Mono">
                  CO₂ MTZ
                </text>
                <circle cx="114" cy="155" r="3" fill="#00E5FF" />
                <text x="121" y="158" fill="#00E5FF" fontSize="7.5" fontFamily="JetBrains Mono">
                  N₂/O₂ Pass
                </text>
              </g>
            )}

            {/* ============================================================
                ZONE 2B: ADSORBENT VESSEL B (OFFLINE / REGENERATION STATE)
               ============================================================ */}
            <g opacity={isStage2 ? 0.35 : 1}>
              {/* Highlight Halo during Stage 4 */}
              {isStage4 && (
                <rect
                  x="248"
                  y="338"
                  width="124"
                  height="182"
                  rx="24"
                  fill="none"
                  stroke="#FFD166"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  filter="url(#goldGlow)"
                />
              )}

              {/* Vessel B Outer Structural Shell (#344257) */}
              <rect
                x="260"
                y="346"
                width="100"
                height="164"
                rx="22"
                fill="url(#vesselMetallic)"
                stroke={isStage4 ? '#FFD166' : '#64748B'}
                strokeWidth={isStage4 ? '2.2' : '1.8'}
              />

              {/* Vessel B Cutaway Interior */}
              {showCutaway && (
                <g>
                  <rect
                    x="268"
                    y="360"
                    width="84"
                    height="136"
                    rx="10"
                    fill="#0F172A"
                    stroke="#4B5E78"
                    strokeWidth="1"
                  />
                  <rect
                    x="270"
                    y="366"
                    width="80"
                    height="124"
                    fill="url(#sievePattern)"
                  />

                  {/* Thermal Desorption Wave (#FFD166) sweeping top-to-bottom */}
                  {layers.energyActuation && (
                    <rect
                      x="270"
                      y="366"
                      width="80"
                      height={25 + regenThermalProgress * 98}
                      fill="#FFD166"
                      opacity={isStage4 ? 0.28 : 0.14}
                    />
                  )}

                  {/* Desorbing H2O & CO2 particles swept out by dry waste gas */}
                  {(isStage4 || isStage5) &&
                    layers.energyActuation &&
                    regenParticles.map((rp) => (
                      <circle
                        key={rp.id}
                        cx={rp.x}
                        cy={rp.y}
                        r={rp.isDesorbed ? 2.6 : 2.0}
                        fill={rp.isDesorbed ? '#FFD166' : '#94A3B8'}
                        opacity="0.85"
                      />
                    ))}
                </g>
              )}

              <text
                x="264"
                y="526"
                fill={isStage4 ? '#FFD166' : '#CBD5E1'}
                fontSize="10"
                fontFamily="JetBrains Mono"
                fontWeight="700"
              >
                VESSEL B [REGEN / STANDBY]
              </text>

              {/* Regeneration Exhaust Vent at bottom of Vessel B */}
              <path
                d="M 310 510 L 310 542 L 220 542"
                fill="none"
                stroke="#4B5E78"
                strokeWidth="5"
              />
              {layers.energyActuation && (
                <path
                  d="M 310 506 L 310 542 L 220 542"
                  fill="none"
                  stroke="#FFD166"
                  strokeWidth="2.2"
                  strokeDasharray="5 5"
                  strokeDashoffset={-regenDashOffset}
                  markerEnd="url(#arrowGold)"
                />
              )}
              <text x="108" y="545" fill="#FFD166" fontSize="8.5" fontFamily="JetBrains Mono">
                VENT (DESORBED H₂O + CO₂)
              </text>
            </g>

            {/* ============================================================
                ZONE 2C: PURIFIED FEED CAUSAL PATHWAY & CONTROL TELEMETRY
               ============================================================ */}
            <g opacity={isStage2 ? 0.4 : 1}>
              {/* Primary Purified Feed Pipe from Vessel A top to Cold Box (#00E5FF) */}
              <path
                d="M 310 152 L 310 116 L 628 116 L 628 210"
                fill="none"
                stroke="#344257"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {layers.primaryTransport && (
                <path
                  d="M 310 152 L 310 116 L 628 116 L 628 210"
                  fill="none"
                  stroke="#00E5FF"
                  strokeWidth={isStage3 ? '4' : '2.8'}
                  strokeDasharray="8 6"
                  strokeDashoffset={flowDashOffset}
                  filter="url(#cyanGlow)"
                  markerEnd="url(#arrowCyan)"
                />
              )}

              {/* Particulate After-Filter Housing (FF-101) */}
              <rect
                x="442"
                y="100"
                width="34"
                height="32"
                rx="4"
                fill="url(#vesselMetallic)"
                stroke="#00E5FF"
                strokeWidth="1.5"
              />
              <line x1="459" y1="103" x2="459" y2="129" stroke="#00E5FF" strokeDasharray="2 2" />
              <text x="434" y="93" fill="#00E5FF" fontSize="8" fontFamily="JetBrains Mono">
                DUST FILTER
              </text>

              {/* Automated Sequence Isolation Valve KV-101 (Online) */}
              <polygon
                points="375,108 395,124 395,108 375,124"
                fill="#00E5FF"
                stroke="#0B1019"
                strokeWidth="1"
              />
              <text x="368" y="102" fill="#00E5FF" fontSize="8" fontFamily="JetBrains Mono">
                KV-101 (OPEN)
              </text>

              {/* Control & State Telemetry Overlay (#9D4EDD) */}
              {layers.controlState && (
                <g>
                  {/* PLC / Sequence Controller Master Node */}
                  <rect
                    x="456"
                    y="176"
                    width="116"
                    height="56"
                    rx="6"
                    fill="#141026"
                    stroke="#9D4EDD"
                    strokeWidth={isStage3 ? '2.2' : '1.5'}
                    filter={isStage3 ? 'url(#violetGlow)' : undefined}
                  />
                  <text x="466" y="193" fill="#D8B4FE" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">
                    CTRL // SEQ-PLC
                  </text>
                  <text x="466" y="207" fill="#E2E8F0" fontSize="8" fontFamily="JetBrains Mono">
                    AT-201: CO₂/H₂O GUARD
                  </text>
                  <text x="466" y="220" fill="#A855F7" fontSize="8" fontFamily="JetBrains Mono">
                    ΔP BED &amp; VALVE SYNC
                  </text>

                  {/* Control Signal Lines (#9D4EDD) to Valves & Analyzer */}
                  <path
                    d="M 456 195 L 385 195 L 385 126"
                    fill="none"
                    stroke="#9D4EDD"
                    strokeWidth="1.6"
                    strokeDasharray="3 3"
                    opacity={controlPulseOpacity}
                  />
                  <path
                    d="M 540 176 L 540 116"
                    fill="none"
                    stroke="#9D4EDD"
                    strokeWidth="1.6"
                    strokeDasharray="3 3"
                    opacity={controlPulseOpacity}
                  />
                  <circle cx="540" cy="116" r="5" fill="#9D4EDD" />
                  <text x="515" y="102" fill="#D8B4FE" fontSize="8" fontFamily="JetBrains Mono">
                    AT-201 ANALYZER
                  </text>

                  {/* Control Signal Line to Regeneration Valve & Heater */}
                  <path
                    d="M 514 232 L 514 395"
                    fill="none"
                    stroke="#9D4EDD"
                    strokeWidth="1.6"
                    strokeDasharray="3 3"
                    opacity={controlPulseOpacity}
                  />
                </g>
              )}

              {/* ============================================================
                  REGENERATION LOOP PIPING & THERMAL ACTUATION (#FFD166)
                 ============================================================ */}
              {/* Waste O2-Enriched Gas Return from Cold Box to Regen Heater & Vessel B */}
              <path
                d="M 655 415 L 555 415 L 435 415 L 435 352 L 352 352"
                fill="none"
                stroke="#344257"
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {layers.energyActuation && (
                <path
                  d="M 655 415 L 555 415 L 435 415 L 435 352 L 352 352"
                  fill="none"
                  stroke="#FFD166"
                  strokeWidth={isStage4 ? '3.5' : '2.2'}
                  strokeDasharray="7 5"
                  strokeDashoffset={-regenDashOffset}
                  filter={isStage4 ? 'url(#goldGlow)' : undefined}
                  markerEnd="url(#arrowGold)"
                />
              )}

              {/* Regeneration Heater Block (#FFD166 Energy Actuation) */}
              <rect
                x="472"
                y="394"
                width="74"
                height="42"
                rx="6"
                fill="#1F1912"
                stroke="#FFD166"
                strokeWidth={isStage4 ? '2.4' : '1.6'}
                filter={isStage4 ? 'url(#goldGlow)' : undefined}
              />
              <path
                d="M 484 415 L 492 405 L 500 425 L 508 405 L 516 425 L 524 405 L 532 415"
                fill="none"
                stroke="#FFD166"
                strokeWidth="2"
              />
              <text x="470" y="386" fill="#FFD166" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">
                REGEN HEATER (Q̇_IN)
              </text>
              <text x="466" y="450" fill="#FDE68A" fontSize="7.5" fontFamily="JetBrains Mono">
                DRY O₂-ENRICHED WASTE PURGE
              </text>
            </g>

            {/* ============================================================
                STAGE 4 SPECIALIST INSET: QUALITATIVE REGENERATION CYCLE CURVE
               ============================================================ */}
            {isStage4 && (
              <g transform="translate(36, 300)">
                <rect
                  x="0"
                  y="0"
                  width="202"
                  height="168"
                  rx="8"
                  fill="#0B1019"
                  fillOpacity="0.95"
                  stroke="#FFD166"
                  strokeWidth="1.5"
                />
                <text x="12" y="19" fill="#FFD166" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">
                  REGENERATION STATE INSET
                </text>
                <text x="12" y="32" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono">
                  Qualitative TSA Thermal Pulse &amp; Desorption
                </text>

                {/* Axes */}
                <line x1="26" y1="128" x2="186" y2="128" stroke="#4B5E78" strokeWidth="1" />
                <line x1="26" y1="44" x2="26" y2="128" stroke="#4B5E78" strokeWidth="1" />

                {/* Phase Dividers: Depress -> Heat -> Cool -> Repress */}
                <line x1="56" y1="44" x2="56" y2="128" stroke="#344257" strokeDasharray="2 2" />
                <line x1="118" y1="44" x2="118" y2="128" stroke="#344257" strokeDasharray="2 2" />
                <line x1="162" y1="44" x2="162" y2="128" stroke="#344257" strokeDasharray="2 2" />

                <text x="28" y="54" fill="#94A3B8" fontSize="6.5" fontFamily="JetBrains Mono">
                  1.DEPR
                </text>
                <text x="64" y="54" fill="#FFD166" fontSize="6.5" fontFamily="JetBrains Mono">
                  2.HEAT PULSE
                </text>
                <text x="124" y="54" fill="#00E5FF" fontSize="6.5" fontFamily="JetBrains Mono">
                  3.COOL
                </text>
                <text x="164" y="54" fill="#D8B4FE" fontSize="6.5" fontFamily="JetBrains Mono">
                  4.REPR
                </text>

                {/* Qualitative Thermal Curve (#FFD166) */}
                <path
                  d="M 28 118 L 56 118 C 75 118, 82 64, 108 64 C 128 64, 142 114, 162 116 L 184 116"
                  fill="none"
                  stroke="#FFD166"
                  strokeWidth="2.2"
                />

                {/* Qualitative Residual Bed Loading Curve (#9D4EDD) */}
                <path
                  d="M 28 66 L 56 68 C 80 72, 102 108, 132 120 L 184 122"
                  fill="none"
                  stroke="#9D4EDD"
                  strokeWidth="1.8"
                  strokeDasharray="4 2"
                />

                {/* Moving Playhead on Inset */}
                <line
                  x1={28 + regenThermalProgress * 154}
                  y1="44"
                  x2={28 + regenThermalProgress * 154}
                  y2="128"
                  stroke="#F1F5F9"
                  strokeWidth="1.2"
                />

                <text x="12" y="145" fill="#FFD166" fontSize="7.5" fontFamily="JetBrains Mono">
                  — T_bed (Thermal Actuation)
                </text>
                <text x="12" y="157" fill="#D8B4FE" fontSize="7.5" fontFamily="JetBrains Mono">
                  -- q_bed (Adsorbed H₂O/CO₂ Load)
                </text>
              </g>
            )}

            {/* ============================================================
                ZONE 3: DOWNSTREAM CRYOGENIC COLD BOX (VACUUM CAN & COLUMN)
               ============================================================ */}
            <g opacity={isStage2 ? 0.3 : 1}>
              {/* Cold Box Vacuum Can Outer Enclosure (#344257) */}
              <rect
                x="628"
                y="88"
                width="336"
                height="415"
                rx="14"
                fill="url(#coldBoxMetallic)"
                stroke={isStage5 ? '#00E5FF' : '#4B5E78'}
                strokeWidth={isStage5 ? '2.4' : '1.8'}
              />

              {/* Vacuum Insulation Wall Hatch */}
              <rect
                x="636"
                y="96"
                width="320"
                height="399"
                rx="10"
                fill="#0D1420"
                stroke="#344257"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              <text x="648" y="116" fill="#E2E8F0" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">
                CRYOGENIC COLD BOX (VACUUM CAN)
              </text>
              <text x="648" y="130" fill="#00E5FF" fontSize="8.5" fontFamily="JetBrains Mono">
                PROTECTED FROM H₂O ICE &amp; CO₂ DRY-ICE PLUGGING
              </text>

              {/* Main Heat Exchanger (BAHX Schematic) */}
              <rect
                x="658"
                y="175"
                width="86"
                height="165"
                rx="6"
                fill="#162032"
                stroke="#00E5FF"
                strokeWidth="1.6"
              />
              {/* Finned micro-channel lines inside BAHX */}
              <line x1="674" y1="183" x2="674" y2="332" stroke="#344257" strokeWidth="1.2" />
              <line x1="690" y1="183" x2="690" y2="332" stroke="#00E5FF" strokeWidth="1.2" opacity="0.6" />
              <line x1="706" y1="183" x2="706" y2="332" stroke="#344257" strokeWidth="1.2" />
              <line x1="722" y1="183" x2="722" y2="332" stroke="#FFD166" strokeWidth="1.2" opacity="0.5" />

              <text x="665" y="167" fill="#CBD5E1" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">
                MAIN HEX (BAHX)
              </text>
              <text x="663" y="354" fill="#00E5FF" fontSize="8" fontFamily="JetBrains Mono">
                CLEAR MICRO-CHANNELS
              </text>

              {/* Cryogenic Distillation Column */}
              <rect
                x="788"
                y="146"
                width="88"
                height="295"
                rx="38"
                fill="url(#vesselMetallic)"
                stroke="#00E5FF"
                strokeWidth="1.8"
              />
              {/* Distillation Trays / Structured Packing Schematic */}
              {[190, 225, 260, 295, 330, 365, 400].map((trayY) => (
                <line
                  key={trayY}
                  x1="798"
                  y1={trayY}
                  x2="866"
                  y2={trayY}
                  stroke="#94A3B8"
                  strokeWidth="1.2"
                  strokeDasharray="5 3"
                />
              ))}
              <text x="795" y="136" fill="#F1F5F9" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">
                DISTILLATION COL.
              </text>

              {/* Internal Cold Feed from BAHX to Distillation Column */}
              {layers.primaryTransport && (
                <path
                  d="M 744 305 L 788 305"
                  fill="none"
                  stroke="#00E5FF"
                  strokeWidth="2.8"
                  strokeDasharray="5 4"
                  strokeDashoffset={slowFlowDashOffset}
                  filter="url(#cyanGlow)"
                />
              )}

              {/* Top Product: High-Purity Gaseous Nitrogen (GAN) Supply Line */}
              <path
                d="M 832 146 L 832 115 L 948 115 L 948 175"
                fill="none"
                stroke="#00E5FF"
                strokeWidth="3.2"
                strokeDasharray="7 5"
                strokeDashoffset={flowDashOffset}
                filter="url(#cyanGlow)"
                markerEnd="url(#arrowCyan)"
              />
              <rect
                x="886"
                y="178"
                width="62"
                height="52"
                rx="6"
                fill="#0B192C"
                stroke="#00E5FF"
                strokeWidth="1.5"
              />
              <text x="893" y="196" fill="#00E5FF" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">
                N₂ PRODUCT
              </text>
              <text x="893" y="209" fill="#E2E8F0" fontSize="7.5" fontFamily="JetBrains Mono">
                ~5 ppm O₂ std
              </text>
              <text x="893" y="221" fill="#94A3B8" fontSize="7" fontFamily="JetBrains Mono">
                SUPPLY LINE
              </text>

              {/* Bottom Waste Stream: O2-Enriched Waste routed back through BAHX to Regen */}
              <path
                d="M 832 441 L 832 468 L 718 468 L 718 340 M 695 340 L 695 415 L 655 415"
                fill="none"
                stroke="#FFD166"
                strokeWidth="2"
                strokeDasharray="5 5"
                strokeDashoffset={-regenDashOffset}
                opacity="0.85"
              />
              <text x="732" y="482" fill="#FFD166" fontSize="8" fontFamily="JetBrains Mono">
                O₂-ENRICHED WASTE STREAM
              </text>
            </g>

            {/* ============================================================
                STAGE 5 & LOSSES LAYER: VISIBLE LOSSES, LIMITS & UNCERTAINTY
               ============================================================ */}
            {(isStage5 || layers.lossesAndLimits) && (
              <g>
                {/* Loss 1: Bed Frictional Pressure Drop (ΔP) */}
                <g transform="translate(232, 68)">
                  <rect
                    x="0"
                    y="0"
                    width="165"
                    height="36"
                    rx="5"
                    fill="#1E1B2E"
                    stroke="#9D4EDD"
                    strokeWidth="1.2"
                  />
                  <text x="8" y="15" fill="#D8B4FE" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">
                    LOSS // PACKED BED ΔP
                  </text>
                  <text x="8" y="28" fill="#CBD5E1" fontSize="7.5" fontFamily="JetBrains Mono">
                    Frictional pressure loss across media
                  </text>
                </g>

                {/* Loss 2: Regeneration Purge & Thermal Parasitic Load */}
                <g transform="translate(418, 466)">
                  <rect
                    x="0"
                    y="0"
                    width="192"
                    height="48"
                    rx="5"
                    fill="#231C12"
                    stroke="#FFD166"
                    strokeWidth="1.2"
                  />
                  <text x="8" y="15" fill="#FFD166" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">
                    PARASITIC LOAD // REGEN ENERGY
                  </text>
                  <text x="8" y="28" fill="#E2E8F0" fontSize="7.5" fontFamily="JetBrains Mono">
                    Q̇_regen heater + purge gas consumption
                  </text>
                  <text x="8" y="40" fill="#94A3B8" fontSize="7" fontFamily="JetBrains Mono">
                    + depressurization switchover gas loss
                  </text>
                </g>

                {/* Limit 3: Adsorbent Selectivity Boundary */}
                <g transform="translate(646, 428)">
                  <rect
                    x="0"
                    y="0"
                    width="298"
                    height="56"
                    rx="5"
                    fill="#111827"
                    stroke="#00E5FF"
                    strokeWidth="1.2"
                  />
                  <text x="10" y="16" fill="#00E5FF" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">
                    TECHNICAL LIMIT // ADSORBENT SELECTIVITY
                  </text>
                  <text x="10" y="30" fill="#E2E8F0" fontSize="7.5" fontFamily="JetBrains Mono">
                    Adsorbents &amp; cycles vary. No total removal guarantee.
                  </text>
                  <text x="10" y="43" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono">
                    Light HCs (CH₄, H₂, CO) weakly adsorbed without catalyst.
                  </text>
                </g>
              </g>
            )}

            {/* ============================================================
                INTERACTIVE ANATOMY HOTSPOT PINS
               ============================================================ */}
            {ANATOMY_CALLOUTS.map((callout) => {
              const isSelected = selectedCallout?.id === callout.id
              const isRelevantToStage = callout.stageIds.includes(currentStage.id)
              const pinColor =
                callout.category === 'transport'
                  ? '#00E5FF'
                  : callout.category === 'energy'
                    ? '#FFD166'
                    : callout.category === 'control'
                      ? '#9D4EDD'
                      : '#94A3B8'

              return (
                <g
                  key={callout.id}
                  transform={`translate(${callout.coordinates.x}, ${callout.coordinates.y})`}
                  onClick={() => onSelectCallout(callout)}
                  className="cursor-pointer"
                  opacity={isRelevantToStage || isSelected ? 1 : 0.45}
                >
                  <circle
                    r={isSelected ? 13 : 9}
                    fill="#0B1019"
                    stroke={pinColor}
                    strokeWidth={isSelected ? 2.5 : 1.8}
                  />
                  <circle r="3.5" fill={pinColor} />
                </g>
              )
            })}
          </svg>
        </div>

        {/* Bottom-Left Color Semantics Key Overlay (Explanatory Overlays, Not Literal Emission) */}
        <div className="pointer-events-none absolute bottom-3 left-3 hidden sm:flex flex-wrap items-center gap-3 rounded-lg border border-[#344257]/80 bg-[#0B1019]/90 px-3 py-1.5 text-[11px] font-mono backdrop-blur-md">
          <span className="text-[#94A3B8] uppercase">Overlay Key (Non-Emissive):</span>
          <span className="inline-flex items-center gap-1.5 text-[#CBD5E1]">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#344257] border border-[#64748B]" />
            #344257 Vessel/Material
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#00E5FF]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#00E5FF]" />
            #00E5FF Primary Transport
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#FFD166]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFD166]" />
            #FFD166 Energy/Actuation
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#D8B4FE]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9D4EDD]" />
            #9D4EDD Control/State
          </span>
        </div>

        {/* Bottom-Right Live Frame & Time Readout */}
        <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-3 rounded-lg border border-[#344257]/80 bg-[#0B1019]/90 px-3 py-1.5 text-xs font-mono backdrop-blur-md">
          <div>
            <span className="text-[#64748B]">FRAME </span>
            <span className="text-[#00E5FF] font-bold">
              {String(frame).padStart(4, '0')}
            </span>
            <span className="text-[#64748B]"> / 1019</span>
          </div>
          <span className="text-[#344257]">|</span>
          <div>
            <span className="text-[#64748B]">T+ </span>
            <span className="text-[#F1F5F9] font-semibold">
              {(frame / 30).toFixed(2)}s
            </span>
            <span className="text-[#64748B]"> / 34.00s</span>
          </div>
        </div>
      </div>
    </div>
  )
}
