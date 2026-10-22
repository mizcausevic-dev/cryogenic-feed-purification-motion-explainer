export interface StageSpec {
  id: number
  code: string
  title: string
  subtitle: string
  startFrame: number
  endFrame: number
  startSec: number
  endSec: number
  cameraTarget: {
    x: number
    y: number
    scale: number
    rotateX: number
    rotateZ: number
  }
  activeMechanisms: string[]
  visibleComponents: string[]
  scaleLabel: string
  timeScaleLabel: string
  evidenceGrade: 'Verified Architecture' | 'Qualitative Mathematical Diagram' | 'Illustrative Conceptual Schematic'
  causalSummary: string
  accountingNote: string
  uncertaintyAndLimits: string
}

export const TOTAL_FRAMES = 1020
export const FPS = 30
export const TOTAL_SECONDS = 34

export const COLOR_PALETTE = {
  stage: '#0B1019',
  neutralMaterial: '#344257',
  neutralHighlight: '#4B5E78',
  primaryTransport: '#00E5FF',
  energyActuation: '#FFD166',
  controlState: '#9D4EDD',
} as const

export const STAGES: StageSpec[] = [
  {
    id: 1,
    code: 'STAGE 01 // FRAMES 000–149',
    title: 'Upstream Adsorbent Assembly Reveal',
    subtitle: 'Reveal abstract adsorbent vessels upstream of cold box; measured three-quarter push toward active region.',
    startFrame: 0,
    endFrame: 149,
    startSec: 0,
    endSec: 5,
    cameraTarget: {
      x: 0,
      y: 0,
      scale: 1.08,
      rotateX: 11,
      rotateZ: -3.5,
    },
    activeMechanisms: [
      'Atmospheric air compression & aftercooling upstream of adsorption',
      'Dual-vessel front-end purification topology (Vessel A online, Vessel B standby/regen)',
      'Downstream vacuum-insulated cold box housing brazed aluminum heat exchangers & distillation column',
    ],
    visibleComponents: [
      'Main Air Compressor (MAC) & Aftercooler Knock-Out',
      'Dual Adsorbent Vessels (A & B)',
      'Transfer Switching Valve Manifold',
      'Cryogenic Cold Box Enclosure',
    ],
    scaleLabel: 'MACRO SYSTEM SCHEMATIC (NOT TO GEOMETRIC SCALE)',
    timeScaleLabel: '1.0x NARRATIVE TIME (30 FPS)',
    evidenceGrade: 'Verified Architecture',
    causalSummary:
      'Before atmospheric air can be separated into high-purity nitrogen and oxygen-enriched waste inside the cryogenic cold box, compressed and cooled feed air must pass through upstream adsorbent vessels.',
    accountingNote:
      'Mass balance: Raw compressed air feed = Bulk N₂ + O₂ + Ar + trace H₂O vapor + trace CO₂ + trace hydrocarbons.',
    uncertaintyAndLimits:
      'Vessel aspect ratios, valve layouts, and piping lengths are conceptual schematics. Adsorbents and cycle durations vary by plant capacity and ambient humidity.',
  },
  {
    id: 2,
    code: 'STAGE 02 // FRAMES 150–299',
    title: 'Selective H₂O & CO₂ Adsorption Cutaway',
    subtitle: 'Sectional close-up of active adsorbent bed removing water vapor and carbon dioxide.',
    startFrame: 150,
    endFrame: 299,
    startSec: 5,
    endSec: 10,
    cameraTarget: {
      x: 115,
      y: 35,
      scale: 1.62,
      rotateX: 4,
      rotateZ: 0,
    },
    activeMechanisms: [
      'Upflow/packed-bed selective physical adsorption across layered adsorbent media',
      'Basal moisture capture followed by downstream CO₂ and trace hydrocarbon retention',
      'Advancing Mass Transfer Zone (MTZ) front contained well upstream of bed outlet',
    ],
    visibleComponents: [
      'Vessel A Sectional Shell (#344257)',
      'Inlet Flow Distributor & Basal Moisture Zone',
      'Primary Molecular Sieve Adsorption Zone',
      'Qualitative Concentration Profile (C/C₀)',
    ],
    scaleLabel: 'SECTIONAL CLOSE-UP + PORE-SCALE CALLOUT (ILLUSTRATIVE)',
    timeScaleLabel: 'SLOW-MOTION PARTICLE KINEMATICS + COMPRESSED BED LOADING',
    evidenceGrade: 'Qualitative Mathematical Diagram',
    causalSummary:
      'Inside the active vessel, polar water molecules and quadrupolar CO₂ molecules are selectively trapped within the microporous adsorbent matrix, while non-polar nitrogen and oxygen pass through.',
    accountingNote:
      'Conservation of mass: ṁ_in(H₂O, CO₂) = dm_bed/dt + ṁ_slip. During active service prior to breakthrough, ṁ_slip approaches zero while bed loading dm_bed/dt increases.',
    uncertaintyAndLimits:
      'Layered bed composition (e.g., activated alumina + 13X zeolite vs. single-compound sieve) varies by design. No total contaminant-removal guarantee exists if feed conditions exceed design envelope.',
  },
  {
    id: 3,
    code: 'STAGE 03 // FRAMES 300–509',
    title: 'Purified Feed Causal Pathway & Control State',
    subtitle: 'Track primary dry/CO₂-free transport pathway while keeping inputs, outputs, and control overlays distinct.',
    startFrame: 300,
    endFrame: 509,
    startSec: 10,
    endSec: 17,
    cameraTarget: {
      x: -20,
      y: 25,
      scale: 1.32,
      rotateX: 6,
      rotateZ: -1,
    },
    activeMechanisms: [
      'Primary purified gas transport (#00E5FF) routed through outlet check/isolation valve',
      'Particulate after-filtration preventing adsorbent dust carryover into micro-passages',
      'Continuous control telemetry (#9D4EDD) monitoring differential pressure (ΔP) and outlet dewpoint/CO₂ slip',
    ],
    visibleComponents: [
      'Vessel A Outlet Header',
      'Automated Sequencing Valves (KV-101 / KV-102)',
      'Particulate After-Filter & Analyzer Loop (AT-201)',
      'Cold Box Warm-End Feed Header',
    ],
    scaleLabel: 'PROCESS & CONTROL PATHWAY SCHEMATIC',
    timeScaleLabel: '1.0x SIGNAL & FLOW TRACKING',
    evidenceGrade: 'Illustrative Conceptual Schematic',
    causalSummary:
      'Dry, CO₂-depleted feed air exits the active bed (#00E5FF), passes through particulate filtration and analyzer verification (#9D4EDD), and enters the cold box warm end.',
    accountingNote:
      'Momentum & pressure accounting: P_outlet = P_inlet - ΔP_bed - ΔP_filter. Frictional pressure drop across packed media is an unavoidable mechanical energy loss.',
    uncertaintyAndLimits:
      'Control loop topology and valve actuation logic are conceptual representations. Actual interlocks and analyzer thresholds depend on plant-specific safety and purity specifications.',
  },
  {
    id: 4,
    code: 'STAGE 04 // FRAMES 510–749',
    title: 'Parallel Thermal Regeneration State',
    subtitle: 'Show separate regeneration state conceptually with readable labels and a qualitative thermal/loading inset.',
    startFrame: 510,
    endFrame: 749,
    startSec: 17,
    endSec: 25,
    cameraTarget: {
      x: 85,
      y: -45,
      scale: 1.38,
      rotateX: 8,
      rotateZ: 1.5,
    },
    activeMechanisms: [
      'Offline Vessel B depressurization and counter-current purge using dry oxygen-enriched waste gas',
      'Thermal actuation (#FFD166) supplying desorption enthalpy to release bound H₂O and CO₂',
      'Cooling and repressurization sequence restoring bed capacity before valve switchover',
    ],
    visibleComponents: [
      'Offline Vessel B (Regeneration Mode)',
      'Regeneration Heater & Thermal Input (#FFD166)',
      'Counter-Current Dry Waste Gas Purge Stream',
      'Qualitative Bed Temperature & Desorption Inset',
    ],
    scaleLabel: 'CONCEPTUAL DUAL-VESSEL STATE + QUALITATIVE CYCLE INSET',
    timeScaleLabel: 'TIME-COMPRESSED CYCLE (HOURS COMPRESSED TO 8 SECONDS)',
    evidenceGrade: 'Qualitative Mathematical Diagram',
    causalSummary:
      'Because adsorption capacity is finite, the standby vessel undergoes periodic regeneration using dry waste gas from the cold box and thermal energy (#FFD166) to desorb accumulated H₂O and CO₂ to vent.',
    accountingNote:
      'Energy & mass accounting: Q̇_regen = ṁ_purge·c_p·ΔT + ΔH_desorption + Q̇_ambient_loss. Desorbed H₂O and CO₂ exit with the purge exhaust.',
    uncertaintyAndLimits:
      'No regeneration recipe (exact temperatures, ramp rates, or hold times) is prescribed. Thermal Swing Adsorption (TSA) vs. Pressure Swing Adsorption (PSA) selection depends on plant architecture.',
  },
  {
    id: 5,
    code: 'STAGE 05 // FRAMES 750–1019',
    title: 'Downstream Cold Box Protection & System Overview',
    subtitle: 'Pull back to a stable system overview; retain visible losses, limits, and uncertainty.',
    startFrame: 750,
    endFrame: 1019,
    startSec: 25,
    endSec: 34,
    cameraTarget: {
      x: 0,
      y: 0,
      scale: 1.0,
      rotateX: 0,
      rotateZ: 0,
    },
    activeMechanisms: [
      'Sub-ambient heat exchange inside the vacuum can / cold box without ice or dry-ice plugging',
      'Cryogenic distillation column separating purified air into high-purity N₂ product and O₂-enriched waste',
      'System-wide accounting of purge gas consumption, pressure drop, and thermal parasitic load',
    ],
    visibleComponents: [
      'Complete Front-End Purification + Cold Box System',
      'Main Heat Exchanger (BAHX Schematic)',
      'Cryogenic Distillation Column & Vacuum Can',
      'High-Purity Gaseous N₂ Supply Line & Waste Return',
    ],
    scaleLabel: 'FULL SYSTEM OVERVIEW (CONCEPTUAL SCHEMATIC)',
    timeScaleLabel: 'STEADY-STATE OVERVIEW',
    evidenceGrade: 'Verified Architecture',
    causalSummary:
      'Upstream contaminant removal prevents solid ice and dry ice deposition inside cryogenic heat exchangers and distillation trays, enabling continuous high-purity nitrogen supply (e.g., <25,000 to >2,000,000 scfh, ~5 ppm O₂ standard purity per Air Products reference).',
    accountingNote:
      'Global plant balance: Feed Air = High-Purity N₂ Product + O₂-Enriched Regeneration Purge/Vent + Condensate Drain. Parasitic losses (ΔP, Q̇_regen, switchover gas loss) remain visible.',
    uncertaintyAndLimits:
      'Adsorbents and cycles vary. No total contaminant-removal guarantee. Trace light hydrocarbons (H₂, CO, CH₄) may require additional catalytic oxidation depending on specification.',
  },
]

export interface AnatomyComponentCallout {
  id: string
  name: string
  category: 'vessel' | 'transport' | 'energy' | 'control'
  stageIds: number[]
  coordinates: { x: number; y: number }
  role: string
  physicalPrinciple: string
  failureModeIfOmitted: string
}

export const ANATOMY_CALLOUTS: AnatomyComponentCallout[] = [
  {
    id: 'feed-cooler',
    name: 'Aftercooler & Moisture Separator',
    category: 'vessel',
    stageIds: [1, 5],
    coordinates: { x: 110, y: 270 },
    role: 'Condenses and separates bulk liquid water from compressed atmospheric air before the gas enters the adsorbent beds.',
    physicalPrinciple: 'Vapor-liquid phase equilibrium upon cooling compressed gas.',
    failureModeIfOmitted: 'Liquid water slugs rapidly saturate the molecular sieve bed and cause hydrothermal degradation of the adsorbent pellets.',
  },
  {
    id: 'vessel-a',
    name: 'Adsorbent Vessel A (Active Service)',
    category: 'vessel',
    stageIds: [1, 2, 3, 4, 5],
    coordinates: { x: 310, y: 245 },
    role: 'Removes residual water vapor, carbon dioxide, and heavy hydrocarbons from the compressed air stream via physical adsorption.',
    physicalPrinciple: 'Selective physisorption driven by electrostatic ion-dipole and quadrupole interactions within microporous aluminosilicate/alumina media.',
    failureModeIfOmitted: 'H₂O freezes at 273.15 K and CO₂ deposits as dry ice at ~194.7 K (1 atm), plugging downstream cryogenic heat exchanger micro-channels.',
  },
  {
    id: 'vessel-b',
    name: 'Adsorbent Vessel B (Regeneration / Standby)',
    category: 'energy',
    stageIds: [1, 4, 5],
    coordinates: { x: 310, y: 425 },
    role: 'Undergoes depressurization, thermal desorption heating, and cooling using dry oxygen-enriched waste gas while Vessel A stays online.',
    physicalPrinciple: 'Endothermic desorption: elevating temperature and lowering partial pressure shifts adsorption equilibrium to release trapped H₂O and CO₂.',
    failureModeIfOmitted: 'Single-bed systems cannot maintain continuous 24/7 cryogenic plant operation once the mass transfer zone reaches breakthrough.',
  },
  {
    id: 'regen-heater',
    name: 'Regeneration Thermal Actuation Unit',
    category: 'energy',
    stageIds: [4, 5],
    coordinates: { x: 485, y: 465 },
    role: 'Supplies thermal energy (#FFD166) to the dry waste-gas purge stream to overcome the heat of adsorption inside the offline bed.',
    physicalPrinciple: 'Convective heat transfer from heated waste gas to the packed adsorbent bed.',
    failureModeIfOmitted: 'Incomplete desorption leaves residual H₂O/CO₂ at the bed outlet, causing premature contaminant slip upon switchover.',
  },
  {
    id: 'control-manifold',
    name: 'Sequence Valve & Analyzer Telemetry Loop',
    category: 'control',
    stageIds: [1, 3, 4, 5],
    coordinates: { x: 495, y: 205 },
    role: 'Executes automated switchover sequencing and monitors bed differential pressure (ΔP) and outlet trace CO₂/moisture levels (#9D4EDD).',
    physicalPrinciple: 'Closed-loop state machine interlocking valve position feedback, pressure equalization, and infrared/hygrometric trace gas analysis.',
    failureModeIfOmitted: 'Unmonitored bed breakthrough or rapid depressurization causes bed fluidization (attrition) or cryogenic cold box freeze-up.',
  },
  {
    id: 'cold-box',
    name: 'Cryogenic Cold Box (Vacuum Can & Column)',
    category: 'transport',
    stageIds: [1, 3, 5],
    coordinates: { x: 760, y: 265 },
    role: 'Cools purified air to cryogenic temperatures in a main heat exchanger and separates it in a distillation column into high-purity N₂ and O₂-enriched waste.',
    physicalPrinciple: 'Counter-current cryogenic heat exchange and fractional distillation based on relative volatility difference between N₂ (77.4 K) and O₂ (90.2 K).',
    failureModeIfOmitted: 'Core separation stage; requires ultra-dry, CO₂-free feed to prevent solid blockage and pressure drop escalation.',
  },
]

export function getStageForFrame(frame: number): StageSpec {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.floor(frame)))
  return (
    STAGES.find((s) => clamped >= s.startFrame && clamped <= s.endFrame) ??
    STAGES[0]
  )
}

export function interpolateCamera(frame: number) {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, frame))
  const currentStage = getStageForFrame(clamped)
  const stageDuration = currentStage.endFrame - currentStage.startFrame + 1
  const stageProgress = (clamped - currentStage.startFrame) / stageDuration

  // Smooth ease-in-out within the first 28% of each stage transition
  const transitionWindow = 0.28
  const prevStageIndex = Math.max(0, currentStage.id - 2)
  const prevStage = STAGES[prevStageIndex]

  const smoothstep = (t: number) => t * t * (3 - 2 * t)
  const blend =
    currentStage.id === 1
      ? smoothstep(Math.min(1, stageProgress / 0.65))
      : smoothstep(Math.min(1, stageProgress / transitionWindow))

  const fromCam =
    currentStage.id === 1
      ? { x: 0, y: 0, scale: 0.94, rotateX: 0, rotateZ: 0 }
      : prevStage.cameraTarget
  const toCam = currentStage.cameraTarget

  return {
    x: fromCam.x + (toCam.x - fromCam.x) * blend,
    y: fromCam.y + (toCam.y - fromCam.y) * blend,
    scale: fromCam.scale + (toCam.scale - fromCam.scale) * blend,
    rotateX: fromCam.rotateX + (toCam.rotateX - fromCam.rotateX) * blend,
    rotateZ: fromCam.rotateZ + (toCam.rotateZ - fromCam.rotateZ) * blend,
    stageProgress,
  }
}
