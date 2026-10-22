import React, { useEffect, useRef, useState } from 'react'
import { animate } from 'motion'
import {
  ANATOMY_CALLOUTS,
  type AnatomyComponentCallout,
  FPS,
  getStageForFrame,
  STAGES,
  TOTAL_FRAMES,
  TOTAL_SECONDS,
} from './data/explainerSpec'
import { CryoAnatomyStage } from './components/CryoAnatomyStage'
import { AnimatedCounter } from './components/AnimatedCounter'
import { MediumArticleView } from './components/MediumArticleView'
import {
  Activity,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Eye,
  Flame,
  Gauge,
  Info,
  Layers,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
} from 'lucide-react'

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

function trackCanonicalEvent(
  eventName:
    | 'content_engagement_click'
    | 'tool_complete'
    | 'self_serve_cta_click',
  params: Record<string, string | number>
) {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: eventName,
      property_id: 'cryogenic-feed-purification-explainer',
      ...params,
    })
  }
}

export function App() {
  const [frame, setFrame] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState<boolean>(true)
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1)
  const [activeTab, setActiveTab] = useState<'explainer' | 'article' | 'spec'>(
    'explainer'
  )
  const [selectedCallout, setSelectedCallout] =
    useState<AnatomyComponentCallout | null>(ANATOMY_CALLOUTS[1])
  const [layers, setLayers] = useState({
    primaryTransport: true,
    energyActuation: true,
    controlState: true,
    cutawayView: true,
    lossesAndLimits: false,
  })
  const [completedOnce, setCompletedOnce] = useState(false)

  // Pattern C: Damped Spring Pointer Follower
  const stageContainerRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)

  const currentStage = getStageForFrame(frame)
  const elapsedSeconds = frame / FPS

  // Deterministic 30fps playback loop using requestAnimationFrame
  useEffect(() => {
    if (!isPlaying) return

    let lastTime = performance.now()
    let animationFrameId: number
    const frameInterval = 1000 / (FPS * playbackSpeed)

    const tick = (now: number) => {
      const delta = now - lastTime
      if (delta >= frameInterval) {
        const framesToAdvance = Math.max(1, Math.floor(delta / frameInterval))
        lastTime = now - (delta % frameInterval)

        setFrame((prev) => {
          const next = prev + framesToAdvance
          if (next >= TOTAL_FRAMES) {
            if (!completedOnce) {
              setCompletedOnce(true)
              trackCanonicalEvent('tool_complete', {
                content_type: 'motion_explainer_34s',
                placement: 'timeline_player',
              })
            }
            return 0
          }
          return next
        })
      }
      animationFrameId = requestAnimationFrame(tick)
    }

    animationFrameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animationFrameId)
  }, [isPlaying, playbackSpeed, completedOnce])

  // Pattern C: Damped spring pointer follower on the main stage container
  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = stageContainerRef.current
    const follower = followerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    container.style.setProperty('--mx', `${(x / rect.width) * 100}%`)
    container.style.setProperty('--my', `${(y / rect.height) * 100}%`)

    if (follower) {
      animate(
        follower,
        {
          transform: `translate3d(${x - 14}px, ${y - 14}px, 0px)`,
        },
        {
          type: 'spring',
          stiffness: 380,
          damping: 26,
        }
      )
    }
  }

  const handleStageSelect = (startFrame: number, stageId: number) => {
    setFrame(startFrame)
    trackCanonicalEvent('content_engagement_click', {
      content_type: 'stage_selector',
      cta_target: `stage_${stageId}_frame_${startFrame}`,
      placement: 'stage_stepper',
    })
  }

  const toggleLayer = (key: keyof typeof layers) => {
    setLayers((prev) => {
      const updated = { ...prev, [key]: !prev[key] }
      trackCanonicalEvent('content_engagement_click', {
        content_type: 'layer_toggle',
        cta_target: `${key}_${updated[key] ? 'on' : 'off'}`,
        placement: 'layer_inspector',
      })
      return updated
    })
  }

  // Qualitative relative indicators for animated counters (derived from frame)
  const stageCompletionPct =
    ((frame - currentStage.startFrame) /
      (currentStage.endFrame - currentStage.startFrame + 1)) *
    100
  const totalCompletionPct = (frame / (TOTAL_FRAMES - 1)) * 100

  return (
    <div className="min-h-screen bg-[#0B1019] text-[#F1F5F9] flex flex-col">
      {/* Pattern A: Zero-Maintenance Infinite Marquee / Telemetry Ticker */}
      <div className="border-b border-[#344257]/70 bg-[#070B12] py-1.5 overflow-hidden text-[11px] font-mono">
        <div className="marquee-track flex items-center gap-8 text-[#94A3B8]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-[#00E5FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF]" />
                SPEC // 34.0s DURATION • 30 FPS • 1,020 FRAMES (INDEXED 0–1019)
              </span>
              <span>VERTICAL // INDUSTRIAL GASES &amp; CRYOGENICS</span>
              <span className="text-[#CBD5E1]">
                STAGE PALETTE // #0B1019 STAGE • #344257 MATERIAL • #00E5FF TRANSPORT • #FFD166 ENERGY • #9D4EDD CONTROL
              </span>
              <span className="text-[#FFD166]">
                TECHNICAL LIMIT // ADSORBENTS &amp; CYCLES VARY • NO REGENERATION RECIPE OR TOTAL REMOVAL GUARANTEE
              </span>
              <span className="text-[#D8B4FE]">
                BASIS // AIR PRODUCTS CRYOGENIC AIR SEPARATION ARCHITECTURE (CONCEPTUAL SCHEMATIC)
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Header & Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#344257]/80 bg-[#0B1019]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#00E5FF]/50 bg-[#00E5FF]/10 text-[#00E5FF] font-mono font-bold text-sm">
              ASU
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-[#F8FAFC]">
                  Cryogenic Feed Purification — Anatomy Motion Explainer
                </h1>
                <span className="hidden md:inline-block rounded bg-[#344257]/50 border border-[#4B5E78] px-2 py-0.5 font-mono text-[10px] text-[#CBD5E1]">
                  1,020 FRAMES @ 30 FPS
                </span>
              </div>
              <p className="text-xs text-[#94A3B8]">
                Upstream H₂O &amp; CO₂ Molecular Sieve Adsorption, Regeneration &amp; Cold Box Protection
              </p>
            </div>
          </div>

          {/* Primary View Mode Switcher */}
          <nav
            aria-label="Primary View Modes"
            className="flex items-center gap-1.5 rounded-lg border border-[#344257] bg-[#111827] p-1"
          >
            <button
              type="button"
              onClick={() => {
                setActiveTab('explainer')
                trackCanonicalEvent('self_serve_cta_click', {
                  cta_target: 'tab_explainer',
                  placement: 'header_nav',
                })
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-mono font-medium transition-colors cursor-pointer ${
                activeTab === 'explainer'
                  ? 'bg-[#00E5FF] text-[#0B1019] font-semibold'
                  : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              Motion Explainer (0–1019)
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('article')
                trackCanonicalEvent('self_serve_cta_click', {
                  cta_target: 'tab_medium_article',
                  placement: 'header_nav',
                })
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-mono font-medium transition-colors cursor-pointer ${
                activeTab === 'article'
                  ? 'bg-[#00E5FF] text-[#0B1019] font-semibold'
                  : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Medium Engineering Article
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('spec')
                trackCanonicalEvent('self_serve_cta_click', {
                  cta_target: 'tab_spec_audit',
                  placement: 'header_nav',
                })
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-mono font-medium transition-colors cursor-pointer ${
                activeTab === 'spec'
                  ? 'bg-[#00E5FF] text-[#0B1019] font-semibold'
                  : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              <Sliders className="h-3.5 w-3.5" />
              Frame &amp; Production Spec
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-6">
        {activeTab === 'explainer' && (
          <div className="space-y-6">
            {/* Top KPI & Telemetry Strip (Pattern B: AnimatedCounters) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="hud-glass rounded-xl p-3.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                  <span>FRAME INDEX (0–1019)</span>
                  <Gauge className="h-3.5 w-3.5 text-[#00E5FF]" />
                </div>
                <div className="mt-1 flex items-baseline gap-2 font-mono">
                  <AnimatedCounter
                    value={frame}
                    decimals={0}
                    className="text-2xl font-bold text-[#00E5FF]"
                    duration={0.08}
                  />
                  <span className="text-xs text-[#64748B]">/ 1019f</span>
                </div>
              </div>

              <div className="hud-glass rounded-xl p-3.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                  <span>TIMELINE CLOCK (30 FPS)</span>
                  <Activity className="h-3.5 w-3.5 text-[#FFD166]" />
                </div>
                <div className="mt-1 flex items-baseline gap-2 font-mono">
                  <AnimatedCounter
                    value={elapsedSeconds}
                    decimals={2}
                    suffix="s"
                    className="text-2xl font-bold text-[#FFD166]"
                    duration={0.08}
                  />
                  <span className="text-xs text-[#64748B]">/ {TOTAL_SECONDS}.00s</span>
                </div>
              </div>

              <div className="hud-glass rounded-xl p-3.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                  <span>STAGE COMPLETION</span>
                  <Cpu className="h-3.5 w-3.5 text-[#9D4EDD]" />
                </div>
                <div className="mt-1 flex items-baseline gap-2 font-mono">
                  <AnimatedCounter
                    value={stageCompletionPct}
                    decimals={1}
                    suffix="%"
                    className="text-2xl font-bold text-[#D8B4FE]"
                    duration={0.12}
                  />
                  <span className="text-xs text-[#64748B]">Stage 0{currentStage.id}</span>
                </div>
              </div>

              <div className="hud-glass rounded-xl p-3.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                  <span>CYCLE PROGRESSION</span>
                  <ShieldCheck className="h-3.5 w-3.5 text-[#00E5FF]" />
                </div>
                <div className="mt-1 flex items-baseline gap-2 font-mono">
                  <AnimatedCounter
                    value={totalCompletionPct}
                    decimals={1}
                    suffix="%"
                    className="text-2xl font-bold text-[#F1F5F9]"
                    duration={0.12}
                  />
                  <span className="text-xs text-[#00E5FF]">Active</span>
                </div>
              </div>
            </div>

            {/* Primary Viewport + Right-Hand Inspector Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 8 Columns: Anatomical Stage + Precision 1,020-Frame Controller */}
              <div className="lg:col-span-8 space-y-4">
                <div
                  ref={stageContainerRef}
                  onPointerMove={handleStagePointerMove}
                  className="spotlight-surface relative rounded-xl"
                >
                  {/* Pattern C: Damped Spring Pointer Follower Ring */}
                  <div
                    ref={followerRef}
                    className="pointer-events-none absolute top-0 left-0 z-20 hidden lg:block h-7 w-7 rounded-full border border-[#00E5FF]/45 bg-[#00E5FF]/5"
                    style={{ willChange: 'transform' }}
                  />

                  <CryoAnatomyStage
                    frame={frame}
                    currentStage={currentStage}
                    selectedCallout={selectedCallout}
                    onSelectCallout={(c) => {
                      setSelectedCallout(c)
                      trackCanonicalEvent('content_engagement_click', {
                        content_type: 'anatomy_hotspot',
                        cta_target: c.id,
                        placement: 'svg_stage',
                      })
                    }}
                    layers={layers}
                  />
                </div>

                {/* Precision Frame Scrubber & Playback Controls */}
                <div className="hud-glass rounded-xl p-4 space-y-4">
                  {/* 5-Stage Segmented Timeline Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
                      <span>TIMELINE SCRUBBER // DRAG TO INSPECT ANY FRAME (0–1019)</span>
                      <span className="text-[#00E5FF]">
                        {currentStage.startSec}s–{currentStage.endSec}s ({currentStage.startFrame}–{currentStage.endFrame}f)
                      </span>
                    </div>

                    <input
                      type="range"
                      min={0}
                      max={TOTAL_FRAMES - 1}
                      value={frame}
                      aria-label="Frame Scrubber (0 to 1019)"
                      onChange={(e) => {
                        setIsPlaying(false)
                        setFrame(Number(e.target.value))
                      }}
                      className="w-full accent-[#00E5FF] cursor-pointer h-2 rounded-lg bg-[#1E293B]"
                    />

                    {/* 5 Stage Quick-Jump Segments */}
                    <div className="grid grid-cols-5 gap-1.5 pt-1">
                      {STAGES.map((stage) => {
                        const isActive = stage.id === currentStage.id
                        return (
                          <button
                            key={stage.id}
                            type="button"
                            onClick={() => handleStageSelect(stage.startFrame, stage.id)}
                            title={`${stage.title} (Frames ${stage.startFrame}–${stage.endFrame})`}
                            className={`text-left rounded-lg border p-2 transition-all cursor-pointer ${
                              isActive
                                ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#F8FAFC]'
                                : 'border-[#344257]/70 bg-[#0B1019]/70 text-[#94A3B8] hover:border-[#4B5E78] hover:text-[#E2E8F0]'
                            }`}
                          >
                            <div className="flex items-center justify-between font-mono text-[10px]">
                              <span className={isActive ? 'text-[#00E5FF] font-bold' : ''}>
                                S0{stage.id}
                              </span>
                              <span>
                                {stage.startFrame}–{stage.endFrame}
                              </span>
                            </div>
                            <div className="mt-1 truncate text-xs font-medium">
                              {stage.title}
                            </div>
                            <div className="mt-1 h-1 w-full rounded bg-[#1E293B] overflow-hidden">
                              <div
                                className="h-full bg-[#00E5FF]"
                                style={{
                                  width: isActive
                                    ? `${Math.min(100, Math.max(8, stageCompletionPct))}%`
                                    : frame > stage.endFrame
                                      ? '100%'
                                      : '0%',
                                }}
                              />
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Transport Buttons & Layer Toggles */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#344257]/60 pt-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#00E5FF] px-3.5 py-2 font-mono text-xs font-bold text-[#0B1019] hover:bg-[#00E5FF]/90 transition-colors cursor-pointer"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5" />
                            PAUSE
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" />
                            PLAY
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false)
                          setFrame((f) => Math.max(0, f - 1))
                        }}
                        title="Step Back 1 Frame"
                        className="rounded-lg border border-[#344257] bg-[#0B1019] p-2 text-[#CBD5E1] hover:border-[#00E5FF] cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false)
                          setFrame((f) => Math.min(TOTAL_FRAMES - 1, f + 1))
                        }}
                        title="Step Forward 1 Frame"
                        className="rounded-lg border border-[#344257] bg-[#0B1019] p-2 text-[#CBD5E1] hover:border-[#00E5FF] cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setFrame(0)
                          setIsPlaying(true)
                        }}
                        title="Reset to Frame 0"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#344257] bg-[#0B1019] px-2.5 py-2 font-mono text-xs text-[#94A3B8] hover:text-white cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        F0000
                      </button>

                      {/* Speed Selector */}
                      <div className="flex items-center rounded-lg border border-[#344257] bg-[#0B1019] p-0.5 font-mono text-xs">
                        {[0.5, 1, 2].map((spd) => (
                          <button
                            key={spd}
                            type="button"
                            onClick={() => setPlaybackSpeed(spd)}
                            className={`rounded px-2 py-1 cursor-pointer ${
                              playbackSpeed === spd
                                ? 'bg-[#344257] text-[#00E5FF] font-bold'
                                : 'text-[#94A3B8] hover:text-white'
                            }`}
                          >
                            {spd}x
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Semantic Layer Filters */}
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                      <span className="text-[#64748B] mr-1 flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5" /> OVERLAYS:
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleLayer('primaryTransport')}
                        className={`rounded-md border px-2.5 py-1 cursor-pointer transition-colors ${
                          layers.primaryTransport
                            ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                            : 'border-[#344257] bg-[#0B1019] text-[#64748B]'
                        }`}
                      >
                        #00E5FF Transport
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleLayer('energyActuation')}
                        className={`rounded-md border px-2.5 py-1 cursor-pointer transition-colors ${
                          layers.energyActuation
                            ? 'border-[#FFD166] bg-[#FFD166]/15 text-[#FFD166]'
                            : 'border-[#344257] bg-[#0B1019] text-[#64748B]'
                        }`}
                      >
                        #FFD166 Regen Energy
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleLayer('controlState')}
                        className={`rounded-md border px-2.5 py-1 cursor-pointer transition-colors ${
                          layers.controlState
                            ? 'border-[#9D4EDD] bg-[#9D4EDD]/15 text-[#D8B4FE]'
                            : 'border-[#344257] bg-[#0B1019] text-[#64748B]'
                        }`}
                      >
                        #9D4EDD Control
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleLayer('cutawayView')}
                        className={`rounded-md border px-2.5 py-1 cursor-pointer transition-colors ${
                          layers.cutawayView
                            ? 'border-[#64748B] bg-[#344257]/40 text-[#F1F5F9]'
                            : 'border-[#344257] bg-[#0B1019] text-[#64748B]'
                        }`}
                      >
                        <Eye className="inline h-3 w-3 mr-1" />
                        Bed Cutaway
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleLayer('lossesAndLimits')}
                        className={`rounded-md border px-2.5 py-1 cursor-pointer transition-colors ${
                          layers.lossesAndLimits
                            ? 'border-[#FFD166] bg-[#FFD166]/20 text-[#FFD166]'
                            : 'border-[#344257] bg-[#0B1019] text-[#64748B]'
                        }`}
                      >
                        Losses &amp; Limits
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 4 Columns: Active Stage Causal Briefing + Selected Component Anatomy */}
              <div className="lg:col-span-4 space-y-4">
                {/* Active Stage Narrative & Accounting Card */}
                <div className="hud-glass rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#344257]/70 pb-3">
                    <div>
                      <div className="font-mono text-xs text-[#00E5FF] font-semibold">
                        {currentStage.code}
                      </div>
                      <h2 className="text-lg font-bold text-[#F8FAFC] mt-0.5">
                        {currentStage.title}
                      </h2>
                    </div>
                    <span className="rounded-md bg-[#1E293B] border border-[#344257] px-2.5 py-1 font-mono text-xs text-[#CBD5E1]">
                      {currentStage.startSec}–{currentStage.endSec}s
                    </span>
                  </div>

                  <p className="text-sm text-[#E2E8F0] leading-relaxed">
                    {currentStage.causalSummary}
                  </p>

                  <div className="space-y-2">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Active Mechanisms in Frame Range:
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
                      {currentStage.activeMechanisms.map((m, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#00E5FF] shrink-0" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mass / Energy / Momentum Accounting Box */}
                  <div className="rounded-lg border border-[#00E5FF]/30 bg-[#0B1019]/80 p-3 space-y-1">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#00E5FF] font-semibold">
                      Mass &amp; Energy Accounting
                    </div>
                    <p className="font-mono text-xs text-[#CBD5E1] leading-relaxed">
                      {currentStage.accountingNote}
                    </p>
                  </div>

                  {/* Technical Limits & Uncertainty Box */}
                  <div className="rounded-lg border border-[#FFD166]/35 bg-[#1F1912]/60 p-3 space-y-1">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#FFD166] font-semibold flex items-center gap-1.5">
                      <Flame className="h-3.5 w-3.5" />
                      Technical Limits &amp; Scope
                    </div>
                    <p className="text-xs text-[#E2E8F0] leading-relaxed">
                      {currentStage.uncertaintyAndLimits}
                    </p>
                  </div>
                </div>

                {/* Interactive Component Callout Inspector */}
                <div className="hud-glass rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#344257]/70 pb-2.5">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#D8B4FE]">
                      <Info className="h-4 w-4 text-[#9D4EDD]" />
                      ANATOMY HOTSPOT INSPECTOR
                    </div>
                    <span className="font-mono text-[10px] text-[#94A3B8]">
                      CLICK PINS ON STAGE
                    </span>
                  </div>

                  {/* Component Quick-Select Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {ANATOMY_CALLOUTS.map((callout) => {
                      const active = selectedCallout?.id === callout.id
                      return (
                        <button
                          key={callout.id}
                          type="button"
                          onClick={() => setSelectedCallout(callout)}
                          className={`rounded px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#00E5FF] text-[#0B1019] font-bold'
                              : 'bg-[#0B1019] text-[#94A3B8] border border-[#344257] hover:text-white'
                          }`}
                        >
                          {callout.name.split(' (')[0]}
                        </button>
                      )
                    })}
                  </div>

                  {selectedCallout && (
                    <div className="rounded-lg border border-[#344257] bg-[#0B1019]/90 p-3.5 space-y-2.5 text-xs">
                      <div className="font-semibold text-sm text-[#F8FAFC]">
                        {selectedCallout.name}
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase text-[#00E5FF] block">
                          Functional Role:
                        </span>
                        <p className="text-[#CBD5E1] mt-0.5 leading-relaxed">
                          {selectedCallout.role}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase text-[#FFD166] block">
                          Physical Principle:
                        </span>
                        <p className="text-[#CBD5E1] mt-0.5 leading-relaxed">
                          {selectedCallout.physicalPrinciple}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase text-[#D8B4FE] block">
                          Downstream Consequence if Omitted:
                        </span>
                        <p className="text-[#CBD5E1] mt-0.5 leading-relaxed">
                          {selectedCallout.failureModeIfOmitted}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Banner CTA to Read Full Medium Article Below or Switch Tab */}
            <div className="hud-glass rounded-xl p-5 flex flex-wrap items-center justify-between gap-4 border-l-4 border-l-[#00E5FF]">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-xs text-[#00E5FF] font-semibold">
                  <Sparkles className="h-4 w-4" />
                  COMPANION TECHNICAL PUBLICATION INCLUDED
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC]">
                  Why Cryogenic Air Separation Plants Freeze Without Front-End Feed Purification
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8]">
                  Read the full SEO/AEO-optimized Medium engineering article with custom Hero schematic, thermodynamic phase boundaries, and packed-bed differential equations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('article')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#00E5FF] px-4 py-2.5 font-mono text-xs font-bold text-[#0B1019] hover:bg-[#00E5FF]/90 transition-colors cursor-pointer shrink-0"
              >
                <BookOpen className="h-4 w-4" />
                Open Full Medium Article &amp; Hero Image
              </button>
            </div>
          </div>
        )}

        {activeTab === 'article' && (
          <MediumArticleView
            onJumpToFrame={(targetFrame) => {
              setFrame(targetFrame)
              setIsPlaying(false)
              setActiveTab('explainer')
            }}
          />
        )}

        {activeTab === 'spec' && (
          <div className="mx-auto max-w-5xl space-y-6 pb-12">
            <div className="hud-glass rounded-xl p-6 space-y-4">
              <h2 className="text-2xl font-bold text-[#F8FAFC]">
                Production Rules, Palette Specification &amp; Reference Compliance Audit
              </h2>
              <p className="text-sm text-[#94A3B8]">
                Every visual element, camera interpolation, and text annotation in this build is governed by strict non-fabrication and engineering evidence rules.
              </p>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 pt-2">
                {[
                  {
                    hex: '#0B1019',
                    name: 'Dark Technical Stage',
                    role: 'Primary background canvas for high-contrast legibility.',
                  },
                  {
                    hex: '#344257',
                    name: 'Neutral Vessel Material',
                    role: 'Physically plausible metallic housings, shells, and piping.',
                  },
                  {
                    hex: '#00E5FF',
                    name: 'Primary Transport / Signal',
                    role: 'Purified N₂/O₂ gas pathway and clean stream tracking.',
                  },
                  {
                    hex: '#FFD166',
                    name: 'Energy / Actuation',
                    role: 'Thermal desorption heating pulse and waste purge loop.',
                  },
                  {
                    hex: '#9D4EDD',
                    name: 'Control / State',
                    role: 'Automated valve sequencing, ΔP sensors, and trace analyzer.',
                  },
                ].map((swatch) => (
                  <div
                    key={swatch.hex}
                    className="rounded-lg border border-[#344257] bg-[#0B1019] p-3.5 space-y-2"
                  >
                    <div
                      className="h-10 w-full rounded border border-white/15"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="font-mono text-xs font-bold text-[#F8FAFC]">
                      {swatch.hex}
                    </div>
                    <div className="text-xs font-semibold text-[#CBD5E1]">
                      {swatch.name}
                    </div>
                    <p className="text-[11px] text-[#94A3B8] leading-snug">
                      {swatch.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hud-glass rounded-xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-[#F8FAFC] font-mono">
                Factual &amp; Production Rule Verification Matrix
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="border-b border-[#344257] text-[#94A3B8] uppercase">
                      <th className="py-2.5 px-3">Constraint / Rule</th>
                      <th className="py-2.5 px-3">Implementation in Codebase</th>
                      <th className="py-2.5 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#344257]/50 text-[#CBD5E1]">
                    <tr>
                      <td className="py-2.5 px-3">34s, 30 fps, 1,020 frames (0–1019)</td>
                      <td className="py-2.5 px-3">
                        Deterministic state machine in <code>explainerSpec.ts</code> with exact frame bounds 0–149, 150–299, 300–509, 510–749, 750–1019.
                      </td>
                      <td className="py-2.5 px-3 text-[#00E5FF]">VERIFIED</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3">No fabricated dimensions or recipes</td>
                      <td className="py-2.5 px-3">
                        Labeled conceptual schematic; no invented vessel wall thicknesses, cycle hold recipes, or guaranteed removal percentages.
                      </td>
                      <td className="py-2.5 px-3 text-[#00E5FF]">VERIFIED</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3">Qualitative graphs only unless backed by data</td>
                      <td className="py-2.5 px-3">
                        Stage 2 MTZ plot and Stage 4 TSA thermal pulse inset explicitly labeled as qualitative mathematical diagrams.
                      </td>
                      <td className="py-2.5 px-3 text-[#00E5FF]">VERIFIED</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3">Label changed scale, slow-mo &amp; time compression</td>
                      <td className="py-2.5 px-3">
                        Live HUD badges display scale and time-compression ratios per stage (e.g., Stage 4 hours-to-seconds compression).
                      </td>
                      <td className="py-2.5 px-3 text-[#00E5FF]">VERIFIED</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3">Mass &amp; energy accounting + visible losses</td>
                      <td className="py-2.5 px-3">
                        Condensate drain, bed ΔP loss, regeneration heater Q̇_in, and purge exhaust explicitly rendered and accounted for.
                      </td>
                      <td className="py-2.5 px-3 text-[#00E5FF]">VERIFIED</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer with Privacy, Provenance & Reference Notice */}
      <footer className="border-t border-[#344257]/70 bg-[#070B12] py-6 px-4 sm:px-6 text-xs text-[#94A3B8]">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-mono text-[#E2E8F0] font-semibold">
              CRYOGENIC FEED PURIFICATION // CODE-DRIVEN ANATOMICAL EXPLAINER (FRAMES 0–1019)
            </div>
            <p className="text-[11px] text-[#64748B]">
              Mechanism Reference:{' '}
              <a
                href="https://www.airproducts.com/supply-modes/gen-gas-on-site/onsite-nitrogen-generation/cryogenic-nitrogen-plant"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00E5FF] underline"
              >
                Air Products — PRISM® On-site Cryogenic Nitrogen Plants
              </a>
              . Illustrative conceptual schematic; not a certified engineering design or operational manual.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <a
              href="./dashboard-Claude.html"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-[#344257] bg-[#111827] px-3 py-1.5 text-[#00E5FF] hover:border-[#00E5FF]"
            >
              7-Theme Strategy Dashboard ↗
            </a>
            <span className="text-[#64748B]">
              Privacy: Analytics-only local state • No PII collected
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
