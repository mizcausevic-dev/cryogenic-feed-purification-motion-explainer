import React, { useState } from 'react'
import { ARTICLE_META } from '../data/mediumArticle'
import { STAGES } from '../data/explainerSpec'
import {
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Layers,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'

interface MediumArticleViewProps {
  onJumpToFrame?: (frame: number) => void
}

export const MediumArticleView: React.FC<MediumArticleViewProps> = ({
  onJumpToFrame,
}) => {
  const [copiedMeta, setCopiedMeta] = useState(false)

  const handleCopyMeta = () => {
    const metaBlock = `Title Tag: ${ARTICLE_META.titleTag}\nMeta Description: ${ARTICLE_META.metaDescription}\nSlug: /${ARTICLE_META.slug}\nPrimary Keyword: ${ARTICLE_META.primaryKeyword}\nSecondary Keywords: ${ARTICLE_META.secondaryKeywords.join(', ')}`
    navigator.clipboard.writeText(metaBlock)
    setCopiedMeta(true)
    setTimeout(() => setCopiedMeta(false), 2000)
  }

  return (
    <article className="mx-auto max-w-4xl space-y-10 pb-16">
      {/* SEO / AEO Editorial Metadata Card */}
      <div className="rounded-xl border border-[#344257] bg-[#111827]/90 p-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#344257]/70 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#00E5FF]" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#00E5FF] font-semibold">
              SEO / GEO / AEO Publication Package — Ready for Medium &amp; Technical Canon
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyMeta}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#344257] bg-[#0B1019] px-3 py-1 text-xs font-mono text-[#E2E8F0] hover:border-[#00E5FF] transition-colors cursor-pointer"
          >
            {copiedMeta ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#00E5FF]" />
                Copied SEO Package
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#94A3B8]" />
                Copy SEO Metadata
              </>
            )}
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs font-mono">
          <div className="rounded-lg border border-[#344257]/60 bg-[#0B1019]/70 p-3">
            <div className="text-[#64748B] uppercase">Title Tag (59 chars core)</div>
            <div className="mt-1 text-[#F1F5F9] font-medium">{ARTICLE_META.titleTag}</div>
          </div>
          <div className="rounded-lg border border-[#344257]/60 bg-[#0B1019]/70 p-3">
            <div className="text-[#64748B] uppercase">URL Slug</div>
            <div className="mt-1 text-[#00E5FF]">/{ARTICLE_META.slug}</div>
          </div>
          <div className="sm:col-span-2 rounded-lg border border-[#344257]/60 bg-[#0B1019]/70 p-3">
            <div className="text-[#64748B] uppercase">Meta Description (158 chars)</div>
            <div className="mt-1 text-[#CBD5E1]">{ARTICLE_META.metaDescription}</div>
          </div>
          <div className="sm:col-span-2 flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[#64748B] uppercase">Target Keywords:</span>
            <span className="rounded bg-[#00E5FF]/15 border border-[#00E5FF]/40 px-2 py-0.5 text-[#00E5FF]">
              {ARTICLE_META.primaryKeyword} (Primary)
            </span>
            {ARTICLE_META.secondaryKeywords.map((kw) => (
              <span
                key={kw}
                className="rounded bg-[#1E293B] border border-[#344257] px-2 py-0.5 text-[#94A3B8]"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Article Header */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5 text-[#00E5FF]">
            <BookOpen className="h-3.5 w-3.5" />
            INDUSTRIAL GASES &amp; CRYOGENICS
          </span>
          <span>•</span>
          <span>{ARTICLE_META.publishDate}</span>
          <span>•</span>
          <span>{ARTICLE_META.readingTimeMinutes} min read</span>
          <span>•</span>
          <span>By {ARTICLE_META.authorOrganization}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC] leading-[1.15]">
          {ARTICLE_META.h1}
        </h1>

        <p className="text-lg sm:text-xl text-[#94A3B8] leading-relaxed">
          {ARTICLE_META.subtitle}
        </p>

        {/* Hero Image with Caption */}
        <figure className="overflow-hidden rounded-xl border border-[#344257] bg-[#0B1019] shadow-2xl">
          <img
            src="./assets/cryogenic-feed-purification-hero.jpg"
            alt="Anatomical cutaway schematic of cryogenic feed purification showing dual molecular sieve adsorbent vessels upstream of a cryogenic air separation cold box, with cyan primary transport, gold regeneration heating, and violet valve control overlays."
            className="w-full h-auto object-cover max-h-[480px]"
            loading="eager"
          />
          <figcaption className="border-t border-[#344257]/70 bg-[#0B1019] px-4 py-3 text-xs font-mono text-[#94A3B8] flex flex-wrap items-center justify-between gap-2">
            <span>
              FIG 1.0 // Conceptual anatomical schematic of front-end air purification upstream of a cryogenic cold box. Stage (#0B1019), neutral vessel shell (#344257), purified feed (#00E5FF), thermal regeneration (#FFD166), and control telemetry (#9D4EDD).
            </span>
            <span className="text-[#00E5FF]">[Illustrative Direction — Non-Emissive Overlays]</span>
          </figcaption>
        </figure>
      </header>

      {/* BLUF / Executive Summary Box for AEO Extraction */}
      <section
        aria-label="Bottom Line Up Front"
        className="rounded-xl border-l-4 border-l-[#00E5FF] border border-[#344257] bg-[#111827]/85 p-6 space-y-3"
      >
        <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
          BLUF // Executive Engineering Summary
        </div>
        <p className="text-[#E2E8F0] leading-relaxed">
          <strong>Cryogenic feed purification</strong> is the mandatory front-end barrier that removes water vapor (<code className="text-[#00E5FF]">H₂O</code>), carbon dioxide (<code className="text-[#FFD166]">CO₂</code>), and trace hydrocarbons from compressed atmospheric air before it enters a cryogenic air separation unit (ASU) cold box. Because cryogenic distillation operates near the boiling points of nitrogen (<code className="text-[#CBD5E1]">77.4 K</code> / <code className="text-[#CBD5E1]">-195.8 °C</code>) and oxygen (<code className="text-[#CBD5E1]">90.2 K</code> / <code className="text-[#CBD5E1]">-183.0 °C</code> at 1 atm), any moisture or <code className="text-[#CBD5E1]">CO₂</code> that slips past the front-end adsorbent vessels solidifies directly inside the brazed aluminum heat exchanger (BAHX) micro-channels and distillation column passages.
        </p>
        <p className="text-sm text-[#94A3B8] leading-relaxed">
          To make this physical causality inspectable in code, we built a deterministic <strong>34-second, 30 fps, 1,020-frame (frames 0–1019)</strong> anatomical motion explainer. Rather than treating industrial equipment as an opaque steel cylinder, this breakdown isolates each mechanism across five camera-indexed stages while keeping mass balance, energy accounting, and operational uncertainties explicit.
        </p>
      </section>

      {/* Main Prose Body */}
      <div className="space-y-8 text-[#CBD5E1] leading-relaxed text-base sm:text-[17px]">
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
            1. The Phase-Change Problem: Why Atmospheric Air Cannot Enter a Cold Box Directly
          </h2>
          <p>
            Atmospheric air appears clean at ambient conditions, but to a cryogenic heat exchanger it is a suspension of condensable solids waiting to precipitate. In an on-site cryogenic nitrogen plant, such as the process architecture documented by{' '}
            <a
              href={ARTICLE_META.mechanismReferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00E5FF] underline decoration-[#00E5FF]/50 hover:decoration-[#00E5FF] inline-flex items-center gap-1"
            >
              Air Products PRISM® Cryogenic Nitrogen Systems
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            , atmospheric air is compressed, cooled, and purified before entering a vacuum-insulated cold box (vacuum can), where a distillation column separates the feed into high-purity nitrogen gas and an oxygen-enriched waste stream.
          </p>
          <p>
            Consider the thermodynamic sequence along the primary feed pathway:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-[#E2E8F0]">
            <li>
              <strong>Water Vapor (<code className="text-[#00E5FF]">H₂O</code>):</strong> Freezes into solid ice at <code className="text-[#CBD5E1]">273.15 K</code> (<code className="text-[#CBD5E1]">0 °C</code> at atmospheric pressure). Even after an upstream compressor aftercooler and condensate knock-out drum remove bulk liquid water, the exiting air remains saturated with water vapor at the cooler&apos;s outlet temperature and pressure.
            </li>
            <li>
              <strong>Carbon Dioxide (<code className="text-[#FFD166]">CO₂</code>):</strong> Ambient air contains roughly 420 ppm of <code className="text-[#CBD5E1]">CO₂</code>. At atmospheric pressure, <code className="text-[#CBD5E1]">CO₂</code> transitions directly from gas to solid dry ice (deposition/desublimation) at <code className="text-[#CBD5E1]">194.7 K</code> (<code className="text-[#CBD5E1]">-78.5 °C</code>)—well above the cryogenic liquefaction temperatures of air (<code className="text-[#CBD5E1]">~77–90 K</code>).
            </li>
            <li>
              <strong>Trace Hydrocarbons (<code className="text-[#9D4EDD]">C₂H₂, C₂H₄, C₃+</code>):</strong> Heavy and unsaturated hydrocarbons have low solubility in cryogenic liquids and pose severe fouling or reactivity hazards if allowed to accumulate in oxygen-enriched regions of the distillation system.
            </li>
          </ul>
          <p>
            If even parts-per-million levels of <code className="text-[#CBD5E1]">H₂O</code> or <code className="text-[#CBD5E1]">CO₂</code> enter the main cryogenic heat exchanger, solid frost deposits along the finned aluminum passages. Differential pressure (<code className="text-[#9D4EDD]">ΔP</code>) rises, heat transfer efficiency degrades, and the plant eventually forces a costly warm-up defrost (deriming) outage.
          </p>
        </section>

        {/* Stage Breakdown Table (AEO Extractable Pattern) */}
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
            2. Deconstructing the 1,020-Frame Anatomical Timeline (34s @ 30 fps)
          </h2>
          <p>
            Most process flow diagrams (PFDs) flatten time into static lines, while marketing animations obscure physical mechanisms behind glowing particle effects. To bridge process engineering and developer-grade visualization, our motion specification locks every camera move and causal overlay to an exact frame index from <strong>Frame 0 to Frame 1019</strong>:
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#344257] bg-[#0B1019]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#344257] bg-[#111827] font-mono text-xs text-[#94A3B8] uppercase">
                  <th className="py-3 px-4">Frames &amp; Time</th>
                  <th className="py-3 px-4">Stage &amp; Camera Action</th>
                  <th className="py-3 px-4">Primary Physical Mechanism</th>
                  <th className="py-3 px-4">Jump</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#344257]/50">
                {STAGES.map((stage) => (
                  <tr key={stage.id} className="hover:bg-[#111827]/60 transition-colors">
                    <td className="py-3 px-4 font-mono text-xs text-[#00E5FF] whitespace-nowrap">
                      F{String(stage.startFrame).padStart(3, '0')}–{stage.endFrame}
                      <div className="text-[#64748B]">{stage.startSec}–{stage.endSec}s</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-[#F1F5F9]">{stage.title}</div>
                      <div className="text-xs text-[#94A3B8] mt-0.5">{stage.subtitle}</div>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#CBD5E1]">{stage.causalSummary}</td>
                    <td className="py-3 px-4">
                      {onJumpToFrame && (
                        <button
                          type="button"
                          onClick={() => {
                            onJumpToFrame(stage.startFrame)
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                          }}
                          className="rounded border border-[#00E5FF]/50 bg-[#00E5FF]/10 px-2.5 py-1 font-mono text-xs text-[#00E5FF] hover:bg-[#00E5FF]/20 cursor-pointer whitespace-nowrap"
                        >
                          Seek F{stage.startFrame}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
            3. Inside the Adsorbent Vessel: Layered Beds and the Mass Transfer Zone (Frames 150–299)
          </h2>
          <p>
            During <strong>Frames 150–299 (5–10s)</strong>, the camera executes a sectional cutaway into the online adsorber (<code className="text-[#00E5FF]">Vessel A</code>) and strips away non-essential piping so only the selective separation mechanism remains visible.
          </p>
          <p>
            Industrial front-end purification units frequently employ a graded or layered bed architecture inside a carbon-steel or alloy pressure vessel (<code className="text-[#94A3B8]">#344257</code>):
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-[#E2E8F0]">
            <li>
              <strong>Basal Moisture Zone (Inlet Region):</strong> Compressed air enters through a bottom flow distributor and first contacts a water-selective desiccant layer (commonly activated alumina or silica-alumina buffer media). This layer captures bulk water vapor with a lower heat of adsorption, protecting the upper zeolite sieve from hydrothermal crystal damage.
            </li>
            <li>
              <strong>Primary Molecular Sieve Zone (Upper Region):</strong> The partially dried gas flows upward into a microporous crystalline aluminosilicate zeolite (such as Type 13X molecular sieve). Although nitrogen (<code className="text-[#CBD5E1]">~3.64 Å</code> kinetic diameter), oxygen (<code className="text-[#CBD5E1]">~3.46 Å</code>), water (<code className="text-[#CBD5E1]">~2.65 Å</code>), and carbon dioxide (<code className="text-[#CBD5E1]">~3.30 Å</code>) can all physically enter the pore apertures, separation is governed by <strong>electrostatic selectivity</strong> rather than simple mechanical sieving.
            </li>
          </ol>
          <p>
            Water possesses a strong permanent dipole moment, and carbon dioxide possesses a strong quadrupole moment. The cations inside the zeolite framework bind <code className="text-[#CBD5E1]">H₂O</code> and <code className="text-[#CBD5E1]">CO₂</code> preferentially over non-polar <code className="text-[#CBD5E1]">N₂</code> and <code className="text-[#CBD5E1]">O₂</code>. As feed air continues to flow, a concentration wave known as the <strong>Mass Transfer Zone (MTZ)</strong> advances upward through the bed:
          </p>
          <pre className="overflow-x-auto rounded-lg border border-[#344257] bg-[#0B1019] p-4 font-mono text-xs text-[#E2E8F0]">
{`// Conservation of Contaminant Mass across Packed Bed Height z ∈ [0, L]
// ε · ∂C_i/∂t + u_s · ∂C_i/∂z + ρ_b · ∂q_i/∂t = D_ax · ∂²C_i/∂z²
//
// Where:
//   C_i  = gas-phase concentration of contaminant i (H2O, CO2)
//   q_i  = solid-phase adsorbed loading on molecular sieve
//   u_s  = superficial gas velocity (#00E5FF primary transport)
//   L_MTZ = length of active Mass Transfer Zone; switchover MUST occur before z_MTZ -> L`}
          </pre>
          <p>
            Notice the methodological distinction enforced in our visual explainer: because exact adsorption isotherms depend on proprietary pellet formulations, feed pressure, and ambient humidity, the concentration profile inset is explicitly labeled as a <strong>Qualitative Mathematical Diagram</strong> rather than an experimental curve.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
            4. Causal Transport vs. Control Telemetry (Frames 300–509)
          </h2>
          <p>
            A recurring failure mode in technical visualizations is conflating physical fluid flow with control signals. Between <strong>Frames 300 and 509 (10–17s)</strong>, our visual architecture separates three distinct layers by color semantics:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-[#E2E8F0]">
            <li>
              <strong>Primary Transport (<code className="text-[#00E5FF]">#00E5FF Cyan</code>):</strong> Tracks the purified air stream exiting the top of <code className="text-[#CBD5E1]">Vessel A</code>, passing through isolation valve <code className="text-[#CBD5E1]">KV-101</code>, traversing a downstream particulate dust filter (which prevents micron-scale zeolite attrition dust from scouring cryogenic valves or settling in heat exchangers), and entering the warm end of the cold box.
            </li>
            <li>
              <strong>Control &amp; State Telemetry (<code className="text-[#D8B4FE]">#9D4EDD Violet</code>):</strong> Tracks the sequence programmable logic controller (<code className="text-[#CBD5E1]">SEQ-PLC</code>), bed differential pressure transmitters (<code className="text-[#CBD5E1]">ΔP</code>), and the outlet trace gas analyzer (<code className="text-[#CBD5E1]">AT-201</code>) monitoring for <code className="text-[#CBD5E1]">CO₂</code> or dewpoint breakthrough.
            </li>
            <li>
              <strong>Neutral Structural Material (<code className="text-[#94A3B8]">#344257 Slate</code>):</strong> Represents the physical pressure boundaries, manifolds, and vacuum can shell.
            </li>
          </ul>
          <p>
            In all stages, these colors act strictly as explanatory overlays—not literal light emission.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
            5. Parallel Regeneration and Energy Accounting (Frames 510–749)
          </h2>
          <p>
            Physical adsorption is a batch accumulation process; a molecular sieve bed has finite capacity. To supply continuous 24/7 nitrogen to a refinery, semiconductor fab, or chemical plant, front-end purification pairs at least two vessels in alternating service.
          </p>
          <p>
            In <strong>Frames 510–749 (17–25s)</strong>, while <code className="text-[#00E5FF]">Vessel A</code> continues purifying feed air, <code className="text-[#FFD166]">Vessel B</code> operates in its offline regeneration state. Here the plant exploits an internal synergy of the cryogenic air separation cycle: the distillation column produces an <strong>oxygen-enriched waste gas stream</strong> that is already bone-dry and free of <code className="text-[#CBD5E1]">CO₂</code>.
          </p>
          <p>
            Rather than venting that dry waste stream unused, the plant routes it back from the cold box warm end, passes it through a regeneration heater (<code className="text-[#FFD166]">#FFD166 Gold</code> energy actuation), and sweeps it counter-currently (top-to-bottom) through <code className="text-[#FFD166]">Vessel B</code>:
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-[#E2E8F0]">
            <li>
              <strong>Depressurization:</strong> <code className="text-[#CBD5E1]">Vessel B</code> is isolated from the high-pressure feed manifold and gently depressurized to near-atmospheric pressure without fluidizing the bed.
            </li>
            <li>
              <strong>Thermal Heating Pulse (<code className="text-[#FFD166]">#FFD166</code>):</strong> Heated dry waste gas supplies the endothermic desorption enthalpy (<code className="text-[#CBD5E1]">ΔH_desorb</code>) required to break the electrostatic bonds holding <code className="text-[#CBD5E1]">CO₂</code> and <code className="text-[#CBD5E1]">H₂O</code> inside the sieve pores. Counter-current flow ensures the outlet end of the bed remains the cleanest zone.
            </li>
            <li>
              <strong>Cooling Sweep:</strong> Once the thermal wave drives the desorbed moisture and <code className="text-[#CBD5E1]">CO₂</code> out the bottom vent, the heater turns off while unheated dry waste gas continues flowing to cool the bed back to ambient operating temperature (since hot sieve cannot adsorb effectively).
            </li>
            <li>
              <strong>Repressurization:</strong> A slipstream of purified dry air slowly equalizes <code className="text-[#CBD5E1]">Vessel B</code> back to line pressure before valve switchover, preventing pressure surges in the downstream distillation column.
            </li>
          </ol>
          <p>
            Because a physical regeneration cycle spans hours whereas our explainer stage spans 8 seconds, the viewport explicitly displays a <strong>TIME-COMPRESSED CYCLE</strong> banner alongside a qualitative thermal/loading inset.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
            6. System Overview, Downstream Cold Box Protection, and Honest Technical Limits (Frames 750–1019)
          </h2>
          <p>
            In the final sequence (<strong>Frames 750–1019 | 25–34s</strong>), the camera pulls back to a stable full-system overview. Purified air enters the vacuum-insulated cold box, cools against returning product and waste streams in the main heat exchanger, and separates in the cryogenic distillation column into high-purity gaseous nitrogen (typically achieving standard purities of <strong>5 ppm oxygen in nitrogen</strong>, with flow rates spanning <strong>&lt;25,000 scfh to &gt;2,000,000 scfh</strong> per Air Products&apos; published PRISM® cryogenic nitrogen plant overview).
          </p>
          <p>
            Crucially, an honest engineering explainer must retain visible losses, boundaries, and uncertainties rather than presenting an idealized perpetual-motion machine:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-[#E2E8F0]">
            <li>
              <strong>Frictional Pressure Drop (<code className="text-[#9D4EDD]">ΔP_bed</code>):</strong> Pushing compressed air through packed pellets and particulate filters incurs a permanent mechanical pressure loss that the Main Air Compressor must overcome.
            </li>
            <li>
              <strong>Regeneration Parasitic Energy (<code className="text-[#FFD166]">Q̇_regen</code>):</strong> Heating the waste purge gas and venting pressurized gas during vessel depressurization consume both thermal and mechanical energy.
            </li>
            <li>
              <strong>Adsorbent Selectivity Limits:</strong> Adsorbents and cycles vary across TSA (Temperature Swing Adsorption) and PSA (Pressure Swing Adsorption) designs. Molecular sieves do <em>not</em> guarantee total removal of all trace contaminants—light species such as hydrogen (<code className="text-[#CBD5E1]">H₂</code>), carbon monoxide (<code className="text-[#CBD5E1]">CO</code>), and methane (<code className="text-[#CBD5E1]">CH₄</code>) have low adsorption affinity at ambient temperature and require supplemental catalytic oxidation if ultra-high-purity electronic-grade nitrogen is specified.
            </li>
          </ul>
        </section>

        {/* Cross-Vertical Repurposing Section */}
        <section className="rounded-xl border border-[#344257] bg-[#111827]/75 p-6 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#FFD166]">
            <Layers className="h-4 w-4" />
            Architectural Repurposing Across Industrial Verticals
          </div>
          <p className="text-sm text-[#E2E8F0]">
            The deterministic frame-indexed motion engine (<code className="text-[#00E5FF]">0–1019 frames @ 30 fps</code>) and 4-layer semantic palette (<code className="text-[#94A3B8]">#344257</code> structural vessel, <code className="text-[#00E5FF]">#00E5FF</code> primary transport, <code className="text-[#FFD166]">#FFD166</code> energy actuation, <code className="text-[#D8B4FE]">#9D4EDD</code> control state) built in this repository are decoupled in <code className="text-[#00E5FF]">src/data/explainerSpec.ts</code>. The same engine repurposes directly to:
          </p>
          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-[#344257] bg-[#0B1019] p-3">
              <div className="font-mono font-semibold text-[#00E5FF]">1. LNG PretreatmentTrains</div>
              <p className="mt-1 text-[#94A3B8]">
                Acid gas (<code className="text-[#CBD5E1]">CO₂/H₂S</code>) amine scrubbing + molecular sieve dehydration upstream of mixed-refrigerant cryogenic liquefaction (<code className="text-[#CBD5E1]">-162 °C</code>).
              </p>
            </div>
            <div className="rounded-lg border border-[#344257] bg-[#0B1019] p-3">
              <div className="font-mono font-semibold text-[#FFD166]">2. Green Hydrogen PSA / TSA Deoxo-Dryers</div>
              <p className="mt-1 text-[#94A3B8]">
                Catalytic deoxygenation + dual-vessel desiccant drying upstream of <code className="text-[#CBD5E1]">20 K</code> liquid hydrogenortho-para conversion cold boxes.
              </p>
            </div>
            <div className="rounded-lg border border-[#344257] bg-[#0B1019] p-3">
              <div className="font-mono font-semibold text-[#D8B4FE]">3. Semiconductor Ultra-Pure Gas Point-of-Use Purifiers</div>
              <p className="mt-1 text-[#94A3B8]">
                Sub-ppb getter/adsorber manifolds protecting EUV lithography and epitaxial deposition chambers with automated switchover telemetry.
              </p>
            </div>
          </div>
        </section>

        {/* Reference Scope & Safety Notice */}
        <footer className="rounded-xl border border-[#344257] bg-[#0B1019] p-5 text-xs font-mono text-[#94A3B8] space-y-2">
          <div className="flex items-center gap-2 text-[#F1F5F9] font-semibold">
            <ShieldAlert className="h-4 w-4 text-[#FFD166]" />
            REFERENCE SCOPE, EVIDENCE GRADING &amp; NON-OPERATIONAL NOTICE
          </div>
          <p>
            <strong>Mechanism Reference:</strong> Air Products — Cryogenic Air Separation (
            <a
              href={ARTICLE_META.mechanismReferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00E5FF] underline"
            >
              {ARTICLE_META.mechanismReferenceUrl}
            </a>
            ).
          </p>
          <p>
            <strong>Scope &amp; Boundaries:</strong> The reference supports the underlying process architecture (compression, cooling, contaminant removal of water vapor, CO₂, and hydrocarbons upstream of the vacuum can and distillation column, plus standard purity/flow ranges). Camera moves, palette (#0B1019, #344257, #00E5FF, #FFD166, #9D4EDD), cutaways, and 1,020-frame timing are original illustrative directions, not experimentally validated observations. This explainer and article are not a certified engineering design, simulation result, operational manual for hazardous equipment, or claim about a specific commercial vendor&apos;s internal vessel geometry.
          </p>
        </footer>
      </div>
    </article>
  )
}
