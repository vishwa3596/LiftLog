import { jsxs as I, jsx as t } from "react/jsx-runtime";
import { useMemo as Ht, useRef as r, useEffect as Tt } from "react";
const _t = {
  25: "#dc2626",
  // Deep Red
  20: "#2563eb",
  // Blue
  15: "#eab308",
  // Yellow
  10: "#16a34a",
  // Deep Green
  5: "#f8fafc",
  // White
  2.5: "#18181b",
  // Matte Black
  1.25: "#f97316",
  // Orange
  1: "#86efac",
  // Light Green (lighter than 10 kg)
  0.5: "#f87171"
  // Soft / Muted Red (lighter than 25 kg)
}, me = {
  ipf_40: {
    id: "ipf_40",
    name: "IPF 40 kg (1×10G)",
    barbellTotalLabel: "40 kg",
    plates: [{ kg: 10, color: _t[10] }]
  },
  ipf_60: {
    id: "ipf_60",
    name: "IPF 60 kg (1×20B)",
    barbellTotalLabel: "60 kg",
    plates: [{ kg: 20, color: _t[20] }]
  },
  ipf_100: {
    id: "ipf_100",
    name: "IPF 100 kg (25R + 15Y)",
    barbellTotalLabel: "100 kg",
    plates: [
      { kg: 25, color: _t[25] },
      { kg: 15, color: _t[15] }
    ]
  },
  ipf_108_5: {
    id: "ipf_108_5",
    name: "IPF 108.5 kg (+2.5, 1.25, 0.5)",
    barbellTotalLabel: "108.5 kg",
    plates: [
      { kg: 25, color: _t[25] },
      { kg: 15, color: _t[15] },
      { kg: 2.5, color: _t[2.5] },
      { kg: 1.25, color: _t[1.25] },
      { kg: 0.5, color: _t[0.5] }
    ]
  },
  ipf_140: {
    id: "ipf_140",
    name: "IPF 140 kg (25R + 20B + 15Y)",
    barbellTotalLabel: "140 kg",
    plates: [
      { kg: 25, color: _t[25] },
      { kg: 20, color: _t[20] },
      { kg: 15, color: _t[15] }
    ]
  },
  ipf_200: {
    id: "ipf_200",
    name: "IPF 200 kg (2×25R + 20B + 2×10G)",
    barbellTotalLabel: "200 kg",
    plates: [
      { kg: 25, color: _t[25] },
      { kg: 25, color: _t[25] },
      { kg: 20, color: _t[20] },
      { kg: 10, color: _t[10] },
      { kg: 10, color: _t[10] }
    ]
  },
  custom_emerald: {
    id: "custom_emerald",
    name: "Custom — LiftLog Accent",
    barbellTotalLabel: "115 kg",
    plates: [
      { kg: 25, color: "#10b981" },
      { kg: 15, color: "#06b6d4" },
      { kg: 10, color: "#8b5cf6" }
    ]
  }
}, Te = {
  pectorals: "Pectorals",
  upper_pectorals: "Upper Pecs",
  anterior_delts: "Anterior Delts",
  triceps: "Triceps",
  quads: "Quads",
  glutes: "Glutes",
  hamstrings: "Hamstrings",
  lower_back: "Erectors",
  lats: "Lats",
  upper_back: "Upper Back",
  biceps: "Biceps",
  forearms: "Forearms",
  core: "Core"
}, Zt = {
  barbell_bench_press: {
    id: "barbell_bench_press",
    name: "Barbell Bench Press",
    shortName: "Bench Press",
    category: "Push",
    primaryMuscles: ["pectorals"],
    secondaryMuscles: ["anterior_delts", "triceps"],
    platePreset: "ipf_200",
    colorOverrides: { primary: "#ef4444", secondary: "#f59e0b", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Chest Touch", top: "Lockout" },
    formCues: {
      bottom: "Controlled touch at lower sternum; scapulae pinned & retracted, forearms vertical.",
      top: "Drive up-and-back over shoulder joint; full lockout with zero forward shoulder roll."
    },
    barPathSummary: "Classic J-curve from lower sternum to directly over the shoulder joint."
  },
  incline_bench_press: {
    id: "incline_bench_press",
    name: "Incline Barbell Bench Press",
    shortName: "Incline Bench",
    category: "Push",
    primaryMuscles: ["upper_pectorals"],
    secondaryMuscles: ["anterior_delts", "triceps"],
    platePreset: "ipf_100",
    colorOverrides: { primary: "#f43f5e", secondary: "#fb923c", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Upper Chest", top: "Lockout" },
    formCues: {
      bottom: "30° torso incline; lower to upper sternum with elbows tucked ~45° and shoulders back.",
      top: "Press slightly back to stack directly above the retracted shoulder joint."
    },
    barPathSummary: "Short diagonal arc from upper chest to stacked overhead-shoulder lockout."
  },
  close_grip_bench: {
    id: "close_grip_bench",
    name: "Close-Grip Bench Press",
    shortName: "Close-Grip Bench",
    category: "Push",
    primaryMuscles: ["triceps"],
    secondaryMuscles: ["pectorals", "anterior_delts"],
    platePreset: "ipf_60",
    colorOverrides: { primary: "#f97316", secondary: "#38bdf8", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Lower Sternum", top: "Lockout" },
    formCues: {
      bottom: "Elbows tucked tight to ribs; bar touches slightly lower on sternum with stacked wrists.",
      top: "Extend cleanly through triceps while keeping scapulae depressed and retracted."
    },
    barPathSummary: "Deeper lower-sternum touch with tight elbow tuck and steeper drive."
  },
  overhead_press: {
    id: "overhead_press",
    name: "Barbell Overhead Press",
    shortName: "Overhead Press",
    category: "Push",
    primaryMuscles: ["anterior_delts"],
    secondaryMuscles: ["triceps", "upper_back"],
    platePreset: "ipf_60",
    colorOverrides: { primary: "#eab308", secondary: "#38bdf8", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Front Rack", top: "Overhead Lockout" },
    formCues: {
      bottom: "Bar rests at clavicle over stacked forearms; glutes & core braced, neutral ribs.",
      top: "Press vertically as head clears slightly forward into stacked ear-to-midfoot lockout."
    },
    barPathSummary: "Near-vertical press clearing the chin and stacking directly over mid-foot."
  },
  barbell_back_squat: {
    id: "barbell_back_squat",
    name: "Barbell Back Squat",
    shortName: "Back Squat",
    category: "Legs",
    primaryMuscles: ["quads", "glutes"],
    secondaryMuscles: ["hamstrings", "core"],
    platePreset: "ipf_140",
    colorOverrides: { primary: "#10b981", secondary: "#06b6d4", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Deep ATG", top: "Standing Lockout" },
    formCues: {
      bottom: "Full ass-to-grass depth (hamstrings meeting calves); neutral braced spine with bar over mid-foot.",
      top: "Drive knees and hips together to tall standing lockout without lumbar hyperextension."
    },
    barPathSummary: "Strict vertical bar path tracking straight over mid-foot from top to hole."
  },
  barbell_deadlift: {
    id: "barbell_deadlift",
    name: "Conventional Barbell Deadlift",
    shortName: "Deadlift",
    category: "Pull",
    primaryMuscles: ["hamstrings", "glutes"],
    secondaryMuscles: ["lower_back", "upper_back"],
    platePreset: "ipf_200",
    colorOverrides: { primary: "#8b5cf6", secondary: "#ec4899", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Floor Setup", top: "Hip Lockout" },
    formCues: {
      bottom: "Bar over mid-foot, lats packed, flat neutral spine, shoulders slightly ahead of bar.",
      top: "Hips drive through to tall standing lockout with retracted chest and zero back lean."
    },
    barPathSummary: "Straight vertical pull brushing the shins and thighs over mid-foot."
  },
  barbell_row: {
    id: "barbell_row",
    name: "Barbell Bent-Over Row",
    shortName: "Bent-Over Row",
    category: "Pull",
    primaryMuscles: ["lats", "upper_back"],
    secondaryMuscles: ["biceps", "lower_back"],
    platePreset: "ipf_100",
    colorOverrides: { primary: "#06b6d4", secondary: "#a855f7", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Full Stretch", top: "Torso Pull" },
    formCues: {
      bottom: "Hinged ~45° flat back; arms extended vertically under shoulders with braced core.",
      top: "Drive elbows back toward hips, pulling bar to lower sternum with scapular squeeze."
    },
    barPathSummary: "Slight diagonal pull from below shoulders back into the lower ribcage."
  },
  barbell_curl: {
    id: "barbell_curl",
    name: "Barbell Bicep Curl",
    shortName: "Barbell Curl",
    category: "Arms",
    primaryMuscles: ["biceps"],
    secondaryMuscles: ["forearms"],
    platePreset: "ipf_40",
    colorOverrides: { primary: "#ec4899", secondary: "#f59e0b", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Full Extension", top: "Peak Contraction" },
    formCues: {
      bottom: "Tall posture, upper arms pinned vertically at ribs with full controlled elbow extension.",
      top: "Curl smoothly in a clean arc to upper chest with zero elbow swing or torso lean."
    },
    barPathSummary: "Strict semicircular forearm arc around a pinned elbow pivot."
  }
}, ge = [25, 20, 15, 10, 5, 2.5, 1.25, 1, 0.5];
function Gt(e, s = 20) {
  const n = Number.isFinite(e) ? e : s, W = (Math.max(s, n) - s) / 2 * 4, v = Math.max(0, Math.round(W)), u = ge.map((m) => ({
    kg: m,
    q: Math.round(m * 4)
  })), i = Math.min(2e3, v + 4), x = 1e9, d = new Int32Array(i + 1).fill(x), f = new Int32Array(i + 1).fill(-1);
  d[0] = 0;
  for (let m = 1; m <= i; m++)
    for (let p = 0; p < u.length; p++) {
      const F = u[p].q;
      m >= F && d[m - F] + 1 < d[m] && (d[m] = d[m - F] + 1, f[m] = p);
    }
  let _ = Math.min(v, i);
  if (d[_] >= x) {
    let m = 0, p = x;
    for (let F = 0; F <= i; F++)
      if (d[F] < x) {
        const R = Math.abs(F - v);
        R < p && (p = R, m = F);
      }
    _ = m;
  }
  const E = [];
  let M = _;
  for (; M > 0 && f[M] !== -1; ) {
    const m = f[M], { kg: p, q: F } = u[m];
    E.push({ kg: p, color: _t[p] ?? "#94a3b8" }), M -= F;
  }
  E.sort((m, p) => p.kg - m.kg);
  const k = _ / 4, P = Number((s + k * 2).toFixed(2)), B = Math.abs(P - n) < 1e-3;
  return { plates: E, actualTotalKg: P, perSideKg: k, isExact: B, requestedTotalKg: n };
}
const Be = Object.values(Zt), Ne = Object.values(me), He = [
  "All",
  "Push",
  "Pull",
  "Legs",
  "Arms"
], Fe = [
  { kg: 25, color: "#ef4444", label: "25 kg Heavy", thickness: 4.4 },
  { kg: 15, color: "#eab308", label: "15 kg Med", thickness: 3.4 },
  { kg: 10, color: "#22c55e", label: "10 kg Light", thickness: 2.7 },
  { kg: 5, color: "#38bdf8", label: "5 kg Micro", thickness: 2 }
], we = Object.fromEntries(
  Fe.map((e) => [e.kg, e])
), Jt = {
  bodyweight_pullup: {
    id: "bodyweight_pullup",
    name: "Bodyweight Pull-Up",
    shortName: "Pull-Up",
    category: "Pull-Up",
    loadMode: "bodyweight",
    primaryMuscles: ["lats"],
    secondaryMuscles: ["upper_back", "biceps"],
    defaultAddedPlates: [],
    defaultAssistanceBands: [],
    colorOverrides: { primary: "#06b6d4", secondary: "#a855f7", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Active Dead Hang", top: "Chin Over Bar" },
    formCues: {
      bottom: "Full shoulder stretch with engaged scapulae; legs controlled without kipping.",
      top: "Drive elbows down toward ribs until chest/chin rises cleanly above the bar."
    },
    pathSummary: "Strict vertical bodyweight pull (backside view)."
  },
  assisted_pullup: {
    id: "assisted_pullup",
    name: "Band-Assisted Pull-Up",
    shortName: "Assisted Pull-Up",
    category: "Pull-Up",
    loadMode: "assisted",
    primaryMuscles: ["lats"],
    secondaryMuscles: ["upper_back", "biceps"],
    defaultAddedPlates: [],
    defaultAssistanceBands: [25, 10],
    // 35 kg total band assistance
    colorOverrides: { primary: "#22d3ee", secondary: "#c084fc", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Max Band Tension", top: "Chin Over Bar" },
    formCues: {
      bottom: "Knees tucked into resistance bands; bands stretch taut to assist out of the dead hang.",
      top: "Pull vertically with controlled tempo as band tension eases at the top."
    },
    pathSummary: "Vertical pull-up with stacked resistance bands under the knees pulling upward."
  },
  weighted_pullup: {
    id: "weighted_pullup",
    name: "Weighted Pull-Up",
    shortName: "Weighted Pull-Up",
    category: "Pull-Up",
    loadMode: "weighted",
    primaryMuscles: ["lats", "upper_back"],
    secondaryMuscles: ["biceps"],
    defaultAddedPlates: [
      { kg: 20, color: "#2563eb" },
      { kg: 5, color: "#f8fafc" }
    ],
    defaultAssistanceBands: [],
    colorOverrides: { primary: "#0ea5e9", secondary: "#f43f5e", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Loaded Dead Hang", top: "Chin Over Bar" },
    formCues: {
      bottom: "Dip-belt plates hang steadily between legs; lats engaged before initiating the pull.",
      top: "Drive elbows strongly down to ribs keeping torso vertical and plate sway minimal."
    },
    pathSummary: "Vertical loaded pull-up with dip-belt plates hanging below the hips."
  },
  bodyweight_dip: {
    id: "bodyweight_dip",
    name: "Bodyweight Parallel Dip",
    shortName: "Parallel Dip",
    category: "Dip",
    loadMode: "bodyweight",
    primaryMuscles: ["triceps", "pectorals"],
    secondaryMuscles: ["anterior_delts"],
    defaultAddedPlates: [],
    defaultAssistanceBands: [],
    colorOverrides: { primary: "#f97316", secondary: "#ef4444", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "90° Deep Dip", top: "Full Lockout" },
    formCues: {
      bottom: "Lower cleanly with elbows tracking back until shoulders sit just below elbow height.",
      top: "Press straight up to full elbow lockout with depressed shoulders (zero shrug)."
    },
    pathSummary: "Strict vertical bodyweight dip between parallel bars (side view, 90° elbow drive)."
  },
  assisted_dip: {
    id: "assisted_dip",
    name: "Band-Assisted Dip",
    shortName: "Assisted Dip",
    category: "Dip",
    loadMode: "assisted",
    primaryMuscles: ["triceps", "pectorals"],
    secondaryMuscles: ["anterior_delts"],
    defaultAddedPlates: [],
    defaultAssistanceBands: [25, 10],
    // 35 kg band assistance
    colorOverrides: { primary: "#fb923c", secondary: "#f43f5e", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Max Band Stretch", top: "Full Lockout" },
    formCues: {
      bottom: "Knees rest on stacked bands slung across the bars; bands stretch taut at the bottom.",
      top: "Drive smoothly to full tricep lockout with shoulders depressed and controlled."
    },
    pathSummary: "Side-view parallel dip with stacked resistance bands under the bent knees pulling upward."
  },
  weighted_dip: {
    id: "weighted_dip",
    name: "Weighted Parallel Dip",
    shortName: "Weighted Dip",
    category: "Dip",
    loadMode: "weighted",
    primaryMuscles: ["triceps", "pectorals"],
    secondaryMuscles: ["anterior_delts"],
    defaultAddedPlates: [
      { kg: 25, color: "#dc2626" },
      { kg: 10, color: "#16a34a" }
    ],
    defaultAssistanceBands: [],
    colorOverrides: { primary: "#ea580c", secondary: "#ec4899", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Loaded Deep Dip", top: "Full Lockout" },
    formCues: {
      bottom: "Dip-belt plates hang cleanly below hips; control eccentric into 90° shoulder-elbow depth.",
      top: "Extend forcefully through triceps to crisp stacked lockout without shrugging."
    },
    pathSummary: "Side-view loaded parallel dip with vertical edge-on dip-belt plates hanging below hips."
  }
}, Ie = Object.values(Jt), Ye = [
  "All",
  "Pull-Up",
  "Dip"
], Nt = 15, xe = 100, Ue = xe / Nt;
function re(e) {
  return e <= 5 ? "green" : e <= 10 ? "yellow" : "red";
}
function pe(e) {
  const s = Math.max(0.5, Number.isFinite(e) ? e : 5), n = Math.min(1, s / xe);
  return Math.max(1, Math.min(Nt, Math.round(n * Nt)));
}
const oe = {
  green: { stroke: "#22c55e", label: "Light (Green)", range: "5–35 kg" },
  yellow: { stroke: "#eab308", label: "Moderate (Yellow)", range: "36–70 kg" },
  red: { stroke: "#ef4444", label: "Heavy (Red)", range: "71–100+ kg" }
}, qe = {
  pectorals: "Pectorals",
  upper_pectorals: "Upper Pecs",
  anterior_delts: "Anterior Delts",
  rear_delts: "Rear Delts",
  triceps: "Triceps",
  quads: "Quads",
  glutes: "Glutes",
  hamstrings: "Hamstrings",
  lower_back: "Erectors",
  lats: "Lats",
  upper_back: "Upper Back",
  biceps: "Biceps",
  forearms: "Forearms",
  core: "Core"
}, te = {
  cable_chest_fly: {
    id: "cable_chest_fly",
    name: "Standing Cable Chest Fly",
    shortName: "Cable Fly",
    category: "Chest",
    primaryMuscles: ["pectorals"],
    secondaryMuscles: ["anterior_delts"],
    defaultStackPlates: 5,
    // 25 kg (Yellow)
    pulleyHeight: "mid",
    colorOverrides: { primary: "#ef4444", secondary: "#f59e0b", stroke: "#e2e8f0" },
    phaseLabels: { stretch: "Chest Stretch", peak: "Midline Squeeze" },
    formCues: {
      stretch: "Soft locked elbow, scapulae retracted; arms open wide with constant cable tension.",
      peak: "Sweep handles forward in a hugging arc to mid-sternum without rounding shoulders."
    },
    pullPathSummary: "Horizontal sweeping arc from mid-pulley across the chest midline."
  },
  cable_low_to_high_fly: {
    id: "cable_low_to_high_fly",
    name: "Low-to-High Cable Fly",
    shortName: "Low-to-High Fly",
    category: "Chest",
    primaryMuscles: ["upper_pectorals"],
    secondaryMuscles: ["anterior_delts"],
    defaultStackPlates: 4,
    // 20 kg (Green)
    pulleyHeight: "low",
    colorOverrides: { primary: "#f43f5e", secondary: "#fb923c", stroke: "#e2e8f0" },
    phaseLabels: { stretch: "Low Stretch", peak: "Upper Chest Squeeze" },
    formCues: {
      stretch: "Tall staggered stance; arms start low and slightly behind hips with open chest.",
      peak: "Scoop upward along the clavicular fibers to upper-chest height with palms angled up."
    },
    pullPathSummary: "Upward diagonal sweeping arc from low pulley to upper chest."
  },
  cable_tricep_pushdown: {
    id: "cable_tricep_pushdown",
    name: "Cable Tricep Pushdown",
    shortName: "Tricep Pushdown",
    category: "Triceps",
    primaryMuscles: ["triceps"],
    secondaryMuscles: ["forearms"],
    defaultStackPlates: 6,
    // 30 kg (Yellow)
    pulleyHeight: "high",
    colorOverrides: { primary: "#f97316", secondary: "#38bdf8", stroke: "#e2e8f0" },
    phaseLabels: { stretch: "90° Flexion", peak: "Full Lockout" },
    formCues: {
      stretch: "Upper arms pinned tightly to ribs; forearms rise to ~90° without elbows drifting forward.",
      peak: "Drive handles straight down to full elbow lockout while keeping shoulders depressed."
    },
    pullPathSummary: "Strict downward semicircular arc around pinned elbows from high pulley."
  },
  cable_overhead_tricep_ext: {
    id: "cable_overhead_tricep_ext",
    name: "Overhead Cable Tricep Extension",
    shortName: "Overhead Tricep Ext",
    category: "Triceps",
    primaryMuscles: ["triceps"],
    secondaryMuscles: ["anterior_delts"],
    defaultStackPlates: 5,
    // 25 kg (Yellow)
    pulleyHeight: "mid",
    colorOverrides: { primary: "#fb923c", secondary: "#a855f7", stroke: "#e2e8f0" },
    phaseLabels: { stretch: "Long-Head Stretch", peak: "Overhead Lockout" },
    formCues: {
      stretch: "Slight forward lean facing away; elbows fixed high to load the tricep long head.",
      peak: "Extend forearms forward and up to crisp lockout without dropping the elbows."
    },
    pullPathSummary: "Forward-and-upward extension arc from mid-pulley behind the head."
  },
  cable_bicep_curl: {
    id: "cable_bicep_curl",
    name: "Standing Cable Bicep Curl",
    shortName: "Cable Curl",
    category: "Biceps",
    primaryMuscles: ["biceps"],
    secondaryMuscles: ["forearms"],
    defaultStackPlates: 4,
    // 20 kg (Green)
    pulleyHeight: "low",
    colorOverrides: { primary: "#ec4899", secondary: "#f59e0b", stroke: "#e2e8f0" },
    phaseLabels: { stretch: "Full Extension", peak: "Peak Curl" },
    formCues: {
      stretch: "Tall braced stance facing low pulley; elbows pinned at sides with constant tension.",
      peak: "Curl cleanly toward front delts without swinging elbows forward or leaning back."
    },
    pullPathSummary: "Strict upward forearm arc against continuous low-pulley tension."
  },
  cable_bayesian_curl: {
    id: "cable_bayesian_curl",
    name: "Bayesian Behind-Back Cable Curl",
    shortName: "Bayesian Curl",
    category: "Biceps",
    primaryMuscles: ["biceps"],
    secondaryMuscles: ["forearms", "anterior_delts"],
    defaultStackPlates: 3,
    // 15 kg (Green)
    pulleyHeight: "low",
    colorOverrides: { primary: "#e879f9", secondary: "#38bdf8", stroke: "#e2e8f0" },
    phaseLabels: { stretch: "Behind-Hip Stretch", peak: "Peak Squeeze" },
    formCues: {
      stretch: "Step forward facing away from low pulley; upper arm sits slightly behind torso.",
      peak: "Keep elbow anchored behind midline while curling forearm smoothly upward."
    },
    pullPathSummary: "Stretched-position curl arc with shoulder extended behind the torso."
  },
  cable_face_pull: {
    id: "cable_face_pull",
    name: "Cable Face Pull",
    shortName: "Face Pull",
    category: "Rear Delts",
    primaryMuscles: ["rear_delts"],
    secondaryMuscles: ["upper_back", "biceps"],
    defaultStackPlates: 4,
    // 20 kg (Green)
    pulleyHeight: "high",
    colorOverrides: { primary: "#06b6d4", secondary: "#a855f7", stroke: "#e2e8f0" },
    phaseLabels: { stretch: "Forward Reach", peak: "External Rotation" },
    formCues: {
      stretch: "Tall stance facing high pulley; arms extended forward with controlled protraction.",
      peak: "Pull toward forehead with elbows high and hands externally rotated back past ears."
    },
    pullPathSummary: "Horizontal high pull toward face with high-elbow external rotation."
  },
  cable_rear_delt_fly: {
    id: "cable_rear_delt_fly",
    name: "Bent-Over Cable Rear Delt Fly",
    shortName: "Rear Delt Fly",
    category: "Rear Delts",
    primaryMuscles: ["rear_delts"],
    secondaryMuscles: ["upper_back", "triceps"],
    defaultStackPlates: 3,
    // 15 kg (Green)
    pulleyHeight: "low",
    colorOverrides: { primary: "#22d3ee", secondary: "#818cf8", stroke: "#e2e8f0" },
    phaseLabels: { stretch: "Cross-Body Reach", peak: "Rear Sweep" },
    formCues: {
      stretch: "Hinged ~45° flat back; arm hangs forward toward low pulley with soft elbow.",
      peak: "Sweep arm out and back in line with rear delts without shrugging traps."
    },
    pullPathSummary: "Wide sweeping rear arc from low pulley in a hinged flat-back posture."
  }
}, ze = Object.values(te), Ge = [
  "All",
  "Chest",
  "Triceps",
  "Biceps",
  "Rear Delts"
], je = [
  2.5,
  5,
  7.5,
  10,
  12.5,
  15,
  17.5,
  20,
  22.5,
  25,
  27.5,
  30,
  32.5,
  35,
  37.5,
  40
], ee = {
  seated_dumbbell_shoulder_press: {
    id: "seated_dumbbell_shoulder_press",
    name: "Seated Dumbbell Shoulder Press",
    shortName: "Seated DB Press",
    category: "Shoulders",
    primaryMuscles: ["anterior_delts"],
    secondaryMuscles: ["triceps", "upper_back"],
    defaultDumbbellKg: 20,
    colorOverrides: { primary: "#eab308", secondary: "#38bdf8", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Ear-Level Start", top: "Stacked Lockout" },
    formCues: {
      bottom: "Elbows ~30° forward in the scapular plane with strictly vertical forearms under the dumbbells.",
      top: "Press smoothly to vertical lockout stacked directly over the ear and retracted shoulder."
    },
    pathSummary: "Vertical scapular-plane press arc stacking directly over the ear."
  },
  incline_dumbbell_press: {
    id: "incline_dumbbell_press",
    name: "Incline Dumbbell Press",
    shortName: "Incline DB Press",
    category: "Chest",
    primaryMuscles: ["upper_pectorals"],
    secondaryMuscles: ["anterior_delts", "triceps"],
    defaultDumbbellKg: 22.5,
    colorOverrides: { primary: "#f43f5e", secondary: "#fb923c", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Upper-Chest Stretch", top: "Stacked Lockout" },
    formCues: {
      bottom: "30° torso incline, scapulae pinned; lower dumbbells deeply with vertical forearms and ~30° elbow tuck.",
      top: "Press straight up over the retracted shoulder joint without rolling shoulders forward."
    },
    pathSummary: "Vertical scapular-plane press from deep upper-chest stretch to shoulder stack."
  },
  flat_dumbbell_press: {
    id: "flat_dumbbell_press",
    name: "Flat Dumbbell Bench Press",
    shortName: "Flat DB Press",
    category: "Chest",
    primaryMuscles: ["pectorals"],
    secondaryMuscles: ["anterior_delts", "triceps"],
    defaultDumbbellKg: 25,
    colorOverrides: { primary: "#ef4444", secondary: "#f59e0b", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Deep Chest Stretch", top: "Shoulder Stack" },
    formCues: {
      bottom: "Supine with retracted scapulae; deeper pectoral stretch than barbell with strictly vertical forearms.",
      top: "Drive dumbbells up over the shoulder joint without clanking or protracting the shoulders."
    },
    pathSummary: "Deep scapular-plane press from lower-chest stretch to stacked lockout."
  },
  dumbbell_lateral_raise: {
    id: "dumbbell_lateral_raise",
    name: "Dumbbell Side Lateral Raise",
    shortName: "Lateral Raise",
    category: "Shoulders",
    primaryMuscles: ["anterior_delts"],
    secondaryMuscles: ["upper_back"],
    defaultDumbbellKg: 10,
    colorOverrides: { primary: "#eab308", secondary: "#a855f7", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Relaxed Hang", top: "90° Shoulder Height" },
    formCues: {
      bottom: "Tall stance, soft locked ~12° elbow bend; dumbbells start cleanly at sides without swinging.",
      top: "Abduct arms purely from the shoulders to 90° horizontal without shrugging the traps."
    },
    pathSummary: "Pure bilateral shoulder abduction arc with locked soft elbows (front view)."
  },
  dumbbell_bicep_curl: {
    id: "dumbbell_bicep_curl",
    name: "Standing Dumbbell Bicep Curl",
    shortName: "DB Bicep Curl",
    category: "Biceps",
    primaryMuscles: ["biceps"],
    secondaryMuscles: ["forearms"],
    defaultDumbbellKg: 12.5,
    colorOverrides: { primary: "#ec4899", secondary: "#f59e0b", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Full Extension", top: "Supinated Peak" },
    formCues: {
      bottom: "Tall posture, upper arms pinned vertically at ribs; full controlled elbow extension.",
      top: "Flex strictly at the fixed elbow with supinated grip — zero elbow swing or torso lean."
    },
    pathSummary: "Strict semicircular forearm arc around a pinned elbow (supinated grip)."
  },
  dumbbell_hammer_curl: {
    id: "dumbbell_hammer_curl",
    name: "Dumbbell Hammer Curl",
    shortName: "Hammer Curl",
    category: "Biceps",
    primaryMuscles: ["biceps", "forearms"],
    secondaryMuscles: ["anterior_delts"],
    defaultDumbbellKg: 15,
    colorOverrides: { primary: "#f97316", secondary: "#38bdf8", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Neutral Hang", top: "Hammer Peak" },
    formCues: {
      bottom: "Neutral thumbs-up grip with upper arm pinned vertically to the ribs.",
      top: "Curl strictly around the fixed elbow keeping neutral wrist alignment to target brachioradialis & brachialis."
    },
    pathSummary: "Strict semicircular neutral-grip arc around a pinned elbow."
  },
  incline_dumbbell_curl: {
    id: "incline_dumbbell_curl",
    name: "Seated Incline Dumbbell Curl",
    shortName: "Incline DB Curl",
    category: "Biceps",
    primaryMuscles: ["biceps"],
    secondaryMuscles: ["forearms"],
    defaultDumbbellKg: 10,
    colorOverrides: { primary: "#e879f9", secondary: "#38bdf8", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Long-Head Stretch", top: "Peak Contraction" },
    formCues: {
      bottom: "45° reclined torso; upper arm hangs vertically behind torso for deep bicep long-head stretch.",
      top: "Keep elbow anchored straight beneath shoulder while curling cleanly upward."
    },
    pathSummary: "Stretched-position semicircular curl with humerus extended behind torso."
  },
  overhead_db_tricep_ext: {
    id: "overhead_db_tricep_ext",
    name: "Seated Overhead DB Tricep Ext",
    shortName: "Overhead DB Tricep",
    category: "Triceps",
    primaryMuscles: ["triceps"],
    secondaryMuscles: ["anterior_delts"],
    defaultDumbbellKg: 17.5,
    colorOverrides: { primary: "#fb923c", secondary: "#a855f7", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Behind-Head Stretch", top: "Overhead Lockout" },
    formCues: {
      bottom: "Upper arm fixed vertically overhead; lower dumbbell deep behind head to stretch the long head.",
      top: "Extend purely at the fixed elbow to crisp overhead lockout without flaring elbows."
    },
    pathSummary: "Pure elbow extension arc behind the head with upper arm pinned overhead."
  },
  dumbbell_tricep_kickback: {
    id: "dumbbell_tricep_kickback",
    name: "Bent-Over DB Tricep Kickback",
    shortName: "DB Kickback",
    category: "Triceps",
    primaryMuscles: ["triceps"],
    secondaryMuscles: ["rear_delts"],
    defaultDumbbellKg: 7.5,
    colorOverrides: { primary: "#f97316", secondary: "#06b6d4", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "90° Vertical Hang", top: "Horizontal Lockout" },
    formCues: {
      bottom: "Hinged flat back; upper arm locked parallel to torso with forearm hanging vertically at 90°.",
      top: "Extend strictly at the fixed elbow until forearm aligns horizontally for peak lockout torque."
    },
    pathSummary: "Strict 90° rear elbow-extension arc with upper arm locked parallel to torso."
  },
  single_arm_db_row: {
    id: "single_arm_db_row",
    name: "Single-Arm Dumbbell Row",
    shortName: "DB Row",
    category: "Back",
    primaryMuscles: ["lats", "upper_back"],
    secondaryMuscles: ["biceps", "rear_delts"],
    defaultDumbbellKg: 25,
    colorOverrides: { primary: "#06b6d4", secondary: "#a855f7", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Full Lat Stretch", top: "Hip-Pocket Pull" },
    formCues: {
      bottom: "Flat hinged torso (~45°); arm hangs straight below shoulder with controlled protraction.",
      top: "Sweep dumbbell back toward the hip pocket driving the elbow past the ribs without twisting."
    },
    pathSummary: "Slight curved sweep from beneath shoulder back toward the hip."
  }
}, Xe = Object.values(ee), Qe = [
  "All",
  "Shoulders",
  "Chest",
  "Biceps",
  "Triceps",
  "Back"
], qt = {
  plate_loaded_chest_press: {
    id: "plate_loaded_chest_press",
    name: "Plate-Loaded Chest Press",
    shortName: "Chest Press",
    category: "Plate-Loaded",
    loadType: "plate_loaded",
    primaryMuscles: ["pectorals"],
    secondaryMuscles: ["anterior_delts", "triceps"],
    defaultPlatePreset: "ipf_140",
    defaultStackPlates: 6,
    colorOverrides: { primary: "#ef4444", secondary: "#f59e0b", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Deep Stretch", top: "Converging Lockout" },
    formCues: {
      bottom: "Upper back pinned flat; deep pectoral stretch with elbows tucked and shoulders retracted.",
      top: "Press along the fixed lever arc to lockout without rolling shoulders forward."
    },
    pathSummary: "Fixed converging lever-arm arc driven by a rear plate-loaded weight horn."
  },
  plate_loaded_row: {
    id: "plate_loaded_row",
    name: "Plate-Loaded Iso-Lateral Row",
    shortName: "Iso-Lateral Row",
    category: "Plate-Loaded",
    loadType: "plate_loaded",
    primaryMuscles: ["lats", "upper_back"],
    secondaryMuscles: ["biceps", "rear_delts"],
    defaultPlatePreset: "ipf_100",
    defaultStackPlates: 6,
    colorOverrides: { primary: "#06b6d4", secondary: "#a855f7", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Full Reach", top: "Scapular Squeeze" },
    formCues: {
      bottom: "Chest stays anchored against pad; allow controlled forward reach without torso lean.",
      top: "Drive elbow back toward hip along the lever arc with crisp upper-back contraction."
    },
    pathSummary: "Horizontal lever-arm pull pivoting from front frame with plate-loaded horn."
  },
  plate_loaded_shoulder_press: {
    id: "plate_loaded_shoulder_press",
    name: "Plate-Loaded Shoulder Press",
    shortName: "Shoulder Press",
    category: "Plate-Loaded",
    loadType: "plate_loaded",
    primaryMuscles: ["anterior_delts"],
    secondaryMuscles: ["triceps", "upper_back"],
    defaultPlatePreset: "ipf_60",
    defaultStackPlates: 5,
    colorOverrides: { primary: "#eab308", secondary: "#38bdf8", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Ear-Level Start", top: "Overhead Lockout" },
    formCues: {
      bottom: "Torso upright and braced; forearms stacked under handles at ear/clavicle height.",
      top: "Drive handles up the fixed arc to full overhead lockout without rib flare."
    },
    pathSummary: "Fixed overhead lever-arm press with plate horn mounted behind the pivot."
  },
  lat_pulldown: {
    id: "lat_pulldown",
    name: "Cable Lat Pulldown",
    shortName: "Lat Pulldown",
    category: "Cable Stack",
    loadType: "iron_stack",
    primaryMuscles: ["lats"],
    secondaryMuscles: ["upper_back", "biceps"],
    defaultPlatePreset: "ipf_60",
    defaultStackPlates: 7,
    // 35 kg (Yellow)
    colorOverrides: { primary: "#06b6d4", secondary: "#ec4899", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Overhead Stretch", top: "Chest Pull" },
    formCues: {
      bottom: "Tall seated posture with slight 10° lean; full lat stretch overhead with controlled shoulders.",
      top: "Drive elbows straight down toward hips, pulling bar cleanly to upper sternum."
    },
    pathSummary: "Near-vertical overhead cable pull lifting the color-coded iron stack."
  },
  leg_extension: {
    id: "leg_extension",
    name: "Seated Leg Extension",
    shortName: "Leg Extension",
    category: "Cable Stack",
    loadType: "iron_stack",
    primaryMuscles: ["quads"],
    secondaryMuscles: ["core"],
    defaultPlatePreset: "ipf_60",
    defaultStackPlates: 6,
    // 30 kg (Yellow)
    colorOverrides: { primary: "#10b981", secondary: "#38bdf8", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "90° Flexion", top: "Full Extension" },
    formCues: {
      bottom: "Hips and knees strictly anchored; shins start vertical at 90° under the ankle roller.",
      top: "Extend purely at the knee joint to full horizontal quad contraction with zero hip lift."
    },
    pathSummary: "Strict 90° circular shin arc pivoting around a fixed knee axis."
  },
  leg_curl: {
    id: "leg_curl",
    name: "Lying Leg Curl",
    shortName: "Leg Curl",
    category: "Cable Stack",
    loadType: "iron_stack",
    primaryMuscles: ["hamstrings"],
    secondaryMuscles: ["glutes"],
    defaultPlatePreset: "ipf_60",
    defaultStackPlates: 5,
    // 25 kg (Yellow)
    colorOverrides: { primary: "#8b5cf6", secondary: "#ec4899", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Full Extension", top: "Peak Curl" },
    formCues: {
      bottom: "Hips pressed flat; knees strictly pinned just off the edge with legs extended.",
      top: "Curl roller smoothly toward glutes around the fixed knee joint without lifting hips."
    },
    pathSummary: "Strict semicircular hamstring curl pivoting around a fixed knee axis."
  },
  barbell_hip_thrust: {
    id: "barbell_hip_thrust",
    name: "Barbell Hip Thrust",
    shortName: "Barbell Hip Thrust",
    category: "Glutes",
    loadType: "barbell",
    primaryMuscles: ["glutes"],
    secondaryMuscles: ["hamstrings", "quads"],
    defaultPlatePreset: "ipf_140",
    defaultStackPlates: 8,
    colorOverrides: { primary: "#ec4899", secondary: "#10b981", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Hip Hinge Bottom", top: "Tabletop Lockout" },
    formCues: {
      bottom: "Upper back anchored at scapula pivot; hinge hips down with neutral chin and planted feet.",
      top: "Drive hips to flat tabletop lockout with vertical shins (90° knees) and posterior pelvic tilt."
    },
    pathSummary: "Vertical-arc hip drive with barbell loaded directly over the hip crease."
  },
  plate_loaded_hip_thrust: {
    id: "plate_loaded_hip_thrust",
    name: "Plate-Loaded Hip Thrust",
    shortName: "Plate-Loaded Thrust",
    category: "Glutes",
    loadType: "plate_loaded",
    primaryMuscles: ["glutes"],
    secondaryMuscles: ["hamstrings", "quads"],
    defaultPlatePreset: "ipf_200",
    defaultStackPlates: 8,
    colorOverrides: { primary: "#f43f5e", secondary: "#06b6d4", stroke: "#e2e8f0" },
    phaseLabels: { bottom: "Bottom Stretch", top: "Full Glute Lockout" },
    formCues: {
      bottom: "Upper back braced on pivot; hips drop cleanly under the lever belt with planted feet.",
      top: "Drive through heels to full horizontal lockout as the rear plate horn sweeps upward."
    },
    pathSummary: "Guided hip-belt lever arc pivoting from the front footplate with rear plate horn."
  }
}, Ve = Object.values(qt), Ke = [
  "All",
  "Plate-Loaded",
  "Cable Stack",
  "Glutes"
];
function yt(e, s, n) {
  return e + (s - e) * n;
}
function Ct(e, s, n) {
  return { x: yt(e.x, s.x, n), y: yt(e.y, s.y, n) };
}
function jt(e, s, n, y) {
  const O = 1 - y;
  return {
    x: O * O * e.x + 2 * O * y * s.x + y * y * n.x,
    y: O * O * e.y + 2 * O * y * s.y + y * y * n.y
  };
}
function fe(e, s, n, y) {
  const O = (u) => ((1 - 3 * n + 3 * e) * u + (3 * n - 6 * e)) * u * u + 3 * e * u, W = (u) => ((1 - 3 * y + 3 * s) * u + (3 * y - 6 * s)) * u * u + 3 * s * u, v = (u) => 3 * (1 - 3 * n + 3 * e) * u * u + 2 * (3 * n - 6 * e) * u + 3 * e;
  return (u) => {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    let i = u;
    for (let x = 0; x < 6; x++) {
      const d = O(i) - u, f = v(i);
      if (Math.abs(f) < 1e-6) break;
      i -= d / f, i = Math.max(0, Math.min(1, i));
    }
    return W(i);
  };
}
const $e = fe(0.42, 0, 0.58, 1), Me = fe(0.35, 0, 0.4, 1);
function It(e) {
  const s = (e % 1 + 1) % 1;
  return s < 0.13 ? 0 : s < 0.52 ? $e((s - 0.13) / 0.39) : s < 0.64 ? 1 : 1 - Me((s - 0.64) / 0.36);
}
function Ot(e, s, n, y, O = 1) {
  const W = s.x - e.x, v = s.y - e.y, u = Math.hypot(W, v), i = n + y - 0.5, x = Math.abs(n - y) + 0.5, d = Math.max(x, Math.min(i, u)), f = Math.atan2(v, W), _ = (n * n + d * d - y * y) / (2 * n * d), E = Math.max(-1, Math.min(1, _)), M = Math.acos(E), k = f + O * M, P = {
    x: e.x + Math.cos(k) * n,
    y: e.y + Math.sin(k) * n
  }, B = u > i ? {
    x: e.x + Math.cos(f) * i,
    y: e.y + Math.sin(f) * i
  } : s;
  return { mid: P, end: B };
}
function dt(e, s, n, y, O = 0.18, W = 0.84, v = 3) {
  const u = s.x - e.x, i = s.y - e.y, x = Math.hypot(u, i) || 1, d = -i / x * n, f = u / x * n, _ = (O + W) * 0.5, E = {
    x: e.x + u * O + d * v,
    y: e.y + i * O + f * v
  }, M = {
    x: e.x + u * W + d * v,
    y: e.y + i * W + f * v
  }, k = {
    x: e.x + u * _ + d * (v + y),
    y: e.y + i * _ + f * (v + y)
  }, P = {
    x: e.x + u * _ + d * (v * 0.65),
    y: e.y + i * _ + f * (v * 0.65)
  };
  return `M ${E.x.toFixed(1)} ${E.y.toFixed(1)} Q ${k.x.toFixed(1)} ${k.y.toFixed(1)} ${M.x.toFixed(1)} ${M.y.toFixed(1)} Q ${P.x.toFixed(1)} ${P.y.toFixed(1)} ${E.x.toFixed(1)} ${E.y.toFixed(1)} Z`;
}
function V(e, s, n, y, O = 0) {
  const W = Math.cos(O), v = Math.sin(O), u = (R, z) => ({
    x: e + R * W - z * v,
    y: s + R * v + z * W
  }), i = 0.5523, x = u(n, 0), d = u(0, y), f = u(-n, 0), _ = u(0, -y), E = u(n, y * i), M = u(n * i, y), k = u(-n * i, y), P = u(-n, y * i), B = u(-n, -y * i), m = u(-n * i, -y), p = u(n * i, -y), F = u(n, -y * i);
  return [
    `M ${x.x.toFixed(1)} ${x.y.toFixed(1)}`,
    `C ${E.x.toFixed(1)} ${E.y.toFixed(1)}, ${M.x.toFixed(1)} ${M.y.toFixed(1)}, ${d.x.toFixed(1)} ${d.y.toFixed(1)}`,
    `C ${k.x.toFixed(1)} ${k.y.toFixed(1)}, ${P.x.toFixed(1)} ${P.y.toFixed(1)}, ${f.x.toFixed(1)} ${f.y.toFixed(1)}`,
    `C ${B.x.toFixed(1)} ${B.y.toFixed(1)}, ${m.x.toFixed(1)} ${m.y.toFixed(1)}, ${_.x.toFixed(1)} ${_.y.toFixed(1)}`,
    `C ${p.x.toFixed(1)} ${p.y.toFixed(1)}, ${F.x.toFixed(1)} ${F.y.toFixed(1)}, ${x.x.toFixed(1)} ${x.y.toFixed(1)} Z`
  ].join(" ");
}
function Ae(e) {
  return e >= 25 ? 36 : e >= 20 ? 33 : e >= 15 ? 28 : e >= 10 ? 23.5 : e >= 5 ? 19 : e >= 2.5 ? 15.5 : e >= 1.25 ? 13 : e >= 1 ? 11.5 : 10;
}
const zt = ({
  plates: e,
  scale: s = 1
}) => {
  const n = Ht(() => [...e].sort((x, d) => d.kg - x.kg), [e]), y = n.length, O = 28 * s, W = 7.5 * s, v = y > 1 ? Math.min(4.8 * s, O / y) : 4.8 * s, u = y > 1 ? Math.min(1.3 * s, W / y) : 1.3 * s, i = y > 7 ? 0.82 : y > 5 ? 0.9 : 1;
  return /* @__PURE__ */ I("g", { children: [
    n.map((x, d) => {
      const f = Ae(x.kg) * s, _ = d * v, E = d * u, M = x.color.toLowerCase(), k = M === "#f8fafc" || M === "#ffffff", P = M === "#18181b" || M === "#000000" || M === "#111827", B = x.kg <= 2.5, m = (B ? 2.4 : 3.4) * s * i, p = m + 2.2 * s * i, F = Math.max(4.8, f - (B ? 3.4 : 5.8) * s);
      return /* @__PURE__ */ I(
        "g",
        {
          transform: `translate(${_.toFixed(1)}, ${E.toFixed(1)})`,
          children: [
            /* @__PURE__ */ t(
              "circle",
              {
                cx: "0",
                cy: "0",
                r: f,
                fill: "none",
                stroke: P ? "#52525b" : "#020617",
                strokeOpacity: P ? 0.85 : 1,
                strokeWidth: P ? m + 1.4 * s : p
              }
            ),
            /* @__PURE__ */ t(
              "circle",
              {
                cx: "0",
                cy: "0",
                r: f,
                fill: "none",
                stroke: x.color,
                strokeWidth: m
              }
            ),
            /* @__PURE__ */ t(
              "circle",
              {
                cx: "0",
                cy: "0",
                r: F,
                fill: "none",
                stroke: P ? "#3f3f46" : k ? "#cbd5e1" : x.color,
                strokeOpacity: P ? 0.75 : 0.42,
                strokeWidth: (B ? 0.85 : 1.05) * s
              }
            )
          ]
        },
        `${x.kg}-${d}`
      );
    }),
    /* @__PURE__ */ I(
      "g",
      {
        transform: `translate(${(y * v).toFixed(1)}, ${(y * u).toFixed(1)})`,
        children: [
          /* @__PURE__ */ t(
            "circle",
            {
              cx: "0",
              cy: "0",
              r: 5.8 * s,
              fill: "#020617",
              stroke: "var(--stroke)",
              strokeWidth: 2.1 * s
            }
          ),
          /* @__PURE__ */ t(
            "circle",
            {
              cx: "0",
              cy: "0",
              r: 2.2 * s,
              fill: "var(--stroke)",
              fillOpacity: "0.88"
            }
          )
        ]
      }
    )
  ] });
};
function ne(e, s) {
  if (e === "barbell_bench_press" || e === "close_grip_bench") {
    const k = e === "close_grip_bench", P = { x: 158, y: 213 }, B = k ? { x: 162, y: 110 } : { x: 160, y: 108 }, m = k ? { x: 186, y: 152 } : { x: 184, y: 150 }, p = k ? { x: 205, y: 184 } : { x: 196, y: 180 }, F = jt(B, m, p, s), R = Ot(P, F, k ? 56 : 57, k ? 54 : 55, 1), z = s * 3.2, ut = `M 164 204 C 166 188, 184 ${(180 - z * 0.4).toFixed(1)}, 206 ${(184 - z * 0.2).toFixed(1)} C 216 190, 214 205, 198 210 C 184 213, 171 211, 164 204 Z`, tt = V(P.x + 3, P.y - 6, 11, 7.5, -0.22), J = dt(P, R.mid, 1, 9.5 - s * 1.2, 0.2, 0.82, 3.2);
    return {
      head: { cx: 110, cy: 206, rx: 16, ry: 13.5, rotDeg: 0 },
      neckD: "M 125 211 Q 134 214 142 215",
      torsoBackD: "M 142 215 C 154 222, 168 223, 184 219 C 206 214, 228 214, 250 221 C 266 225, 282 224, 296 217",
      torsoFrontD: "M 144 201 C 158 189, 182 181, 206 183 C 228 185, 248 195, 272 196 C 284 196, 294 201, 304 207",
      datum1: { x1: 142, y1: 224, x2: 176, y2: 224 },
      datum2: { x1: 252, y1: 224, x2: 296, y2: 224 },
      barPathD: `M ${B.x} ${B.y} Q ${m.x} ${m.y} ${p.x} ${p.y}`,
      barTopAnchor: B,
      barBottomAnchor: p,
      barPos: R.end,
      plateScale: 0.96,
      shoulder: P,
      elbow: R.mid,
      wrist: R.end,
      hip: { x: 300, y: 212 },
      knee: { x: 346, y: 218 },
      ankle: { x: 358, y: 256 },
      footToe: { x: 374, y: 256 },
      muscles: { pectorals: ut, anterior_delts: tt, triceps: J },
      cueTag: k ? "ELBOWS TUCKED · RETRACTED" : "SCAPULAE RETRACTED"
    };
  }
  if (e === "incline_bench_press") {
    const k = { x: 166, y: 168 }, P = { x: 170, y: 74 }, B = { x: 186, y: 112 }, m = { x: 196, y: 146 }, p = jt(P, B, m, s), F = Ot(k, p, 54, 52, 1), R = V(186, 165 - s * 1.2, 20, 10, 0.52), z = V(k.x + 2, k.y - 7, 11, 7.5, 0.25), ut = dt(k, F.mid, 1, 9 - s * 1.2, 0.2, 0.82, 3);
    return {
      head: { cx: 136, cy: 135, rx: 14.5, ry: 13.5, rotDeg: 28 },
      neckD: "M 146 146 Q 152 155 156 162",
      torsoBackD: "M 156 162 C 166 178, 184 192, 208 206 C 228 218, 246 226, 266 226",
      torsoFrontD: "M 164 152 C 184 156, 204 170, 224 186 C 242 200, 256 206, 272 212",
      datum1: { x1: 152, y1: 168, x2: 184, y2: 192 },
      datum2: { x1: 244, y1: 232, x2: 284, y2: 232 },
      barPathD: `M ${P.x} ${P.y} Q ${B.x} ${B.y} ${m.x} ${m.y}`,
      barTopAnchor: P,
      barBottomAnchor: m,
      barPos: F.end,
      plateScale: 0.9,
      shoulder: k,
      elbow: F.mid,
      wrist: F.end,
      hip: { x: 268, y: 219 },
      knee: { x: 318, y: 222 },
      ankle: { x: 332, y: 264 },
      footToe: { x: 348, y: 264 },
      muscles: { upper_pectorals: R, anterior_delts: z, triceps: ut },
      cueTag: "30° INCLINE · UPPER PECS"
    };
  }
  if (e === "overhead_press") {
    const k = { x: 202, y: 170 }, P = { x: 206, y: 220 }, B = { x: 202, y: 268 }, m = { x: 224, y: 268 }, p = { x: 202, y: 112 }, F = yt(208, 202, s), R = { x: 204, y: 42 }, z = { x: 220, y: 80 }, ut = { x: 218, y: 114 }, tt = jt(R, z, ut, s), J = Ot(p, tt, 39, 37, 1), K = V(p.x + 2, p.y - 2, 11.5, 9, -0.15), nt = dt(p, J.mid, 1, 7.5, 0.2, 0.82, 2.5), U = V(p.x - 8, p.y + 8, 8, 13, 0.2);
    return {
      head: { cx: F, cy: 84, rx: 12.5, ry: 13.5, rotDeg: 0 },
      neckD: `M ${(F - 3).toFixed(1)} 97 L 200 108`,
      torsoBackD: "M 196 110 C 191 128, 192 150, 196 170",
      torsoFrontD: "M 209 112 C 216 128, 214 148, 209 170",
      datum1: { x1: 150, y1: 270, x2: 270, y2: 270 },
      datum2: { x1: 204, y1: 36, x2: 204, y2: 270 },
      barPathD: `M ${R.x} ${R.y} Q ${z.x} ${z.y} ${ut.x} ${ut.y}`,
      barTopAnchor: R,
      barBottomAnchor: ut,
      barPos: J.end,
      plateScale: 0.78,
      shoulder: p,
      elbow: J.mid,
      wrist: J.end,
      hip: k,
      knee: P,
      ankle: B,
      footToe: m,
      muscles: { anterior_delts: K, triceps: nt, upper_back: U },
      cueTag: "STACKED OVER MID-FOOT"
    };
  }
  if (e === "barbell_back_squat") {
    const k = { x: 200, y: 268 }, P = { x: 224, y: 268 }, B = 54, m = 54, p = 64, F = { x: 198, y: 163 }, R = { x: 175, y: 241 }, z = Ct(F, R, s), tt = Ot(k, z, B, m, 1).mid, J = 202, K = J - z.x, nt = -Math.sqrt(Math.max(100, p * p - K * K)), U = { x: J, y: z.y + nt }, et = K / p, Q = nt / p, w = -Q, L = et, G = {
      x: U.x + et * 23 + 3,
      y: U.y + Q * 23
    }, T = F.y - Math.sqrt(p * p - (J - F.x) ** 2), H = R.y - Math.sqrt(p * p - (J - R.x) ** 2), D = { x: 199, y: T - 2 }, Y = { x: 199, y: H - 2 }, X = { x: 199, y: U.y - 2 }, st = {
      x: U.x - 14,
      y: U.y + 24
    }, lt = dt(z, tt, -1, 11, 0.16, 0.84, 2.8), A = dt(z, tt, 1, 9, 0.18, 0.82, 2.8), rt = V(z.x - 6, z.y + 3, 12.5, 10, 0.3), j = Ct(U, z, 0.56), C = Math.atan2(z.y - U.y, z.x - U.x) - Math.PI / 2, xt = V(j.x - w * 6, j.y - L * 6, 8, 15, C), it = { x: U.x + w * 8, y: U.y + L * 8 }, at = { x: z.x + w * 8, y: z.y + L * 8 }, pt = { x: U.x - w * 9, y: U.y - L * 9 }, mt = { x: z.x - w * 7, y: z.y - L * 7 };
    return {
      head: { cx: G.x, cy: G.y, rx: 12, ry: 13, rotDeg: s * 14 },
      neckD: `M ${(G.x - et * 11).toFixed(1)} ${(G.y - Q * 11).toFixed(1)} L ${U.x.toFixed(1)} ${U.y.toFixed(1)}`,
      torsoBackD: `M ${it.x.toFixed(1)} ${it.y.toFixed(1)} L ${at.x.toFixed(1)} ${at.y.toFixed(1)}`,
      torsoFrontD: `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)} L ${mt.x.toFixed(1)} ${mt.y.toFixed(1)}`,
      datum1: { x1: 140, y1: 270, x2: 275, y2: 270 },
      datum2: { x1: 199, y1: 88, x2: 199, y2: 270 },
      barPathD: `M ${D.x} ${D.y.toFixed(1)} L ${Y.x} ${Y.y.toFixed(1)}`,
      barTopAnchor: D,
      barBottomAnchor: Y,
      barPos: X,
      plateScale: 0.84,
      shoulder: U,
      elbow: st,
      wrist: X,
      hip: z,
      knee: tt,
      ankle: k,
      footToe: P,
      muscles: { quads: lt, glutes: rt, hamstrings: A, core: xt },
      cueTag: "DEEP ATG · RIGID FEMUR · MID-FOOT"
    };
  }
  if (e === "barbell_deadlift") {
    const k = { x: 204, y: 268 }, P = { x: 228, y: 268 }, B = 54, m = 54, p = 62, F = Ct({ x: 202, y: 163 }, { x: 162, y: 198 }, s), z = Ot(k, F, B, m, 1).mid, ut = yt(204, 216, s), tt = ut - F.x, J = -Math.sqrt(Math.max(100, p * p - tt * tt)), K = { x: ut, y: F.y + J }, nt = tt / p, U = J / p, et = -U, Q = nt, w = {
      x: K.x + nt * 22 + 2,
      y: K.y + U * 22
    }, L = 77, G = 216, T = (At) => At.y + Math.sqrt(Math.max(400, L * L - (G - At.x) ** 2)), H = { x: 202, y: 163 }, D = 204, Y = {
      x: D,
      y: H.y - Math.sqrt(p * p - (D - H.x) ** 2)
    }, X = { x: 162, y: 198 }, st = 216, lt = {
      x: st,
      y: X.y - Math.sqrt(p * p - (st - X.x) ** 2)
    }, A = { x: G, y: T(Y) }, rt = { x: G, y: T(lt) }, j = { x: G, y: T(K) }, C = Ct(K, j, 0.5), xt = dt(F, z, 1, 10, 0.16, 0.84, 2.8), it = V(F.x - 6, F.y + 4, 13, 10, 0.35), at = Math.atan2(K.y - F.y, K.x - F.x), pt = Ct(F, K, 0.36), mt = Ct(F, K, 0.74), gt = V(pt.x + et * 4, pt.y + Q * 4, 15, 6.5, at), Ft = V(mt.x + et * 5, mt.y + Q * 5, 15, 7.5, at), vt = { x: K.x + et * 8, y: K.y + Q * 8 }, Mt = { x: F.x + et * 8, y: F.y + Q * 8 }, ft = { x: K.x - et * 8, y: K.y - Q * 8 }, kt = { x: F.x - et * 7, y: F.y - Q * 7 };
    return {
      head: { cx: w.x, cy: w.y, rx: 12, ry: 13, rotDeg: s * 32 },
      neckD: `M ${(w.x - nt * 10).toFixed(1)} ${(w.y - U * 10).toFixed(1)} L ${K.x.toFixed(1)} ${K.y.toFixed(1)}`,
      torsoBackD: `M ${vt.x.toFixed(1)} ${vt.y.toFixed(1)} L ${Mt.x.toFixed(1)} ${Mt.y.toFixed(1)}`,
      torsoFrontD: `M ${ft.x.toFixed(1)} ${ft.y.toFixed(1)} L ${kt.x.toFixed(1)} ${kt.y.toFixed(1)}`,
      datum1: { x1: 140, y1: 270, x2: 280, y2: 270 },
      datum2: { x1: 220, y1: 170, x2: 220, y2: 270 },
      barPathD: `M ${A.x} ${A.y} L ${rt.x} ${rt.y}`,
      barTopAnchor: A,
      barBottomAnchor: rt,
      barPos: j,
      plateScale: 0.86,
      shoulder: K,
      elbow: C,
      wrist: j,
      hip: F,
      knee: z,
      ankle: k,
      footToe: P,
      muscles: {
        hamstrings: xt,
        glutes: it,
        lower_back: gt,
        upper_back: Ft
      },
      cueTag: "NEUTRAL SPINE · VERTICAL PULL"
    };
  }
  if (e === "barbell_row") {
    const k = { x: 192, y: 268 }, P = { x: 216, y: 268 }, B = { x: 202, y: 222 }, m = { x: 162, y: 184 }, p = { x: 224, y: 136 }, F = { x: 245, y: 120 }, R = { x: 206, y: 168 }, z = { x: 228, y: 218 }, ut = Ct(R, z, s), tt = Ot(p, ut, 43, 41, 1), J = Math.atan2(p.y - m.y, p.x - m.x), K = Ct(m, p, 0.56), nt = Ct(m, p, 0.8), U = Ct(m, p, 0.28), et = V(K.x + 2, K.y + 4, 21, 9.5, J), Q = V(nt.x - 5, nt.y - 6, 15, 8, J), w = V(U.x - 4, U.y - 5, 14, 6, J), L = dt(p, tt.mid, -1, 8, 0.2, 0.82, 2.5), G = p.x - m.x, T = p.y - m.y, H = Math.hypot(G, T) || 1, D = -T / H, Y = G / H, X = { x: p.x + D * 8, y: p.y + Y * 8 }, st = { x: m.x + D * 8, y: m.y + Y * 8 }, lt = { x: p.x - D * 8, y: p.y - Y * 8 }, A = { x: m.x - D * 7, y: m.y - Y * 7 };
    return {
      head: { cx: F.x, cy: F.y, rx: 12.5, ry: 13, rotDeg: 36 },
      neckD: `M ${(F.x - 9).toFixed(1)} ${(F.y + 7).toFixed(1)} L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`,
      torsoBackD: `M ${X.x.toFixed(1)} ${X.y.toFixed(1)} L ${st.x.toFixed(1)} ${st.y.toFixed(1)}`,
      torsoFrontD: `M ${lt.x.toFixed(1)} ${lt.y.toFixed(1)} L ${A.x.toFixed(1)} ${A.y.toFixed(1)}`,
      datum1: { x1: 140, y1: 270, x2: 275, y2: 270 },
      datum2: { x1: 162, y1: 184, x2: 224, y2: 136 },
      barPathD: `M ${R.x} ${R.y} L ${z.x} ${z.y}`,
      barTopAnchor: R,
      barBottomAnchor: z,
      barPos: tt.end,
      plateScale: 0.82,
      shoulder: p,
      elbow: tt.mid,
      wrist: tt.end,
      hip: m,
      knee: B,
      ankle: k,
      footToe: P,
      muscles: {
        lats: et,
        upper_back: Q,
        biceps: L,
        lower_back: w
      },
      cueTag: "45° HINGE · ELBOW DRIVE"
    };
  }
  const n = { x: 198, y: 268 }, y = { x: 222, y: 268 }, O = { x: 201, y: 218 }, W = { x: 198, y: 168 }, v = { x: 198, y: 108 }, u = { x: 201, y: 154 }, i = 46, x = yt(-0.98, 1.36, s), d = {
    x: u.x + Math.cos(x) * i,
    y: u.y + Math.sin(x) * i
  }, f = {
    x: u.x + Math.cos(-0.98) * i,
    y: u.y + Math.sin(-0.98) * i
  }, _ = {
    x: u.x + Math.cos(1.36) * i,
    y: u.y + Math.sin(1.36) * i
  }, E = dt(v, u, -1, 10 + (1 - s) * 2.5, 0.16, 0.82, 2.5), M = dt(u, d, -1, 7.5, 0.12, 0.72, 2.2);
  return {
    head: { cx: 204, cy: 82, rx: 12.5, ry: 13.5, rotDeg: 0 },
    neckD: "M 200 95 L 198 108",
    torsoBackD: "M 192 108 C 188 128, 189 148, 192 168",
    torsoFrontD: "M 206 110 C 213 128, 211 148, 206 168",
    datum1: { x1: 145, y1: 270, x2: 270, y2: 270 },
    datum2: { x1: 198, y1: 108, x2: 198, y2: 168 },
    barPathD: `M ${f.x.toFixed(1)} ${f.y.toFixed(1)} A ${i} ${i} 0 0 1 ${_.x.toFixed(1)} ${_.y.toFixed(1)}`,
    barTopAnchor: f,
    barBottomAnchor: _,
    barPos: d,
    plateScale: 0.76,
    shoulder: v,
    elbow: u,
    wrist: d,
    hip: W,
    knee: O,
    ankle: n,
    footToe: y,
    muscles: { biceps: E, forearms: M },
    cueTag: "ELBOWS PINNED · STRICT ARC"
  };
}
const De = ({
  exercise: e,
  plates: s,
  primaryColor: n,
  secondaryColor: y,
  strokeColor: O = "#e2e8f0",
  showPrimaryMuscle: W,
  showSecondaryMuscle: v,
  pulsePrimary: u,
  pulseSecondary: i,
  showBarPath: x = !0,
  isPlaying: d,
  phase: f,
  className: _ = ""
}) => {
  const E = r(null), M = r(null), k = r(null), P = r(null), B = r(null), m = r(null), p = r(null), F = r(null), R = r(null), z = r(null), ut = r(null), tt = r(null), J = r(null), K = r(null), nt = r(null), U = r(null), et = r(null), Q = r(null), w = r(null), L = r(null), G = r(null), T = r(null), H = r({}), D = r(f === "bottom" ? 1 : 0), Y = r(0), X = r(null), st = r(null), lt = (j) => {
    const C = ne(e.id, j);
    E.current && (E.current.setAttribute("cx", C.head.cx.toFixed(1)), E.current.setAttribute("cy", C.head.cy.toFixed(1)), E.current.setAttribute("rx", C.head.rx.toFixed(1)), E.current.setAttribute("ry", C.head.ry.toFixed(1)), E.current.setAttribute(
      "transform",
      C.head.rotDeg ? `rotate(${C.head.rotDeg.toFixed(1)} ${C.head.cx.toFixed(1)} ${C.head.cy.toFixed(1)})` : ""
    )), M.current && M.current.setAttribute("d", C.neckD), k.current && k.current.setAttribute("d", C.torsoBackD), P.current && P.current.setAttribute("d", C.torsoFrontD), B.current && (B.current.setAttribute("x1", String(C.datum1.x1)), B.current.setAttribute("y1", String(C.datum1.y1)), B.current.setAttribute("x2", String(C.datum1.x2)), B.current.setAttribute("y2", String(C.datum1.y2))), m.current && (m.current.setAttribute("x1", String(C.datum2.x1)), m.current.setAttribute("y1", String(C.datum2.y1)), m.current.setAttribute("x2", String(C.datum2.x2)), m.current.setAttribute("y2", String(C.datum2.y2)));
    const xt = (it, at, pt) => {
      it && (it.setAttribute("x1", at.x.toFixed(1)), it.setAttribute("y1", at.y.toFixed(1)), it.setAttribute("x2", pt.x.toFixed(1)), it.setAttribute("y2", pt.y.toFixed(1)));
    };
    xt(p.current, C.hip, C.knee), xt(F.current, C.knee, C.ankle), xt(R.current, C.ankle, C.footToe), z.current && (z.current.setAttribute("cx", C.knee.x.toFixed(1)), z.current.setAttribute("cy", C.knee.y.toFixed(1))), xt(ut.current, C.shoulder, C.elbow), xt(tt.current, C.shoulder, C.elbow), xt(J.current, C.elbow, C.wrist), xt(K.current, C.elbow, C.wrist), nt.current && (nt.current.setAttribute("cx", C.shoulder.x.toFixed(1)), nt.current.setAttribute("cy", C.shoulder.y.toFixed(1))), U.current && (U.current.setAttribute("cx", C.elbow.x.toFixed(1)), U.current.setAttribute("cy", C.elbow.y.toFixed(1))), et.current && (et.current.setAttribute("cx", C.wrist.x.toFixed(1)), et.current.setAttribute("cy", C.wrist.y.toFixed(1))), Q.current && Q.current.setAttribute("d", C.barPathD), w.current && (w.current.setAttribute("cx", C.barTopAnchor.x.toFixed(1)), w.current.setAttribute("cy", C.barTopAnchor.y.toFixed(1)), w.current.setAttribute("fill", j < 0.2 ? "var(--primary-muscle)" : "var(--stroke)"), w.current.setAttribute("fill-opacity", j < 0.2 ? "0.95" : "0.35")), L.current && (L.current.setAttribute("cx", C.barBottomAnchor.x.toFixed(1)), L.current.setAttribute("cy", C.barBottomAnchor.y.toFixed(1)), L.current.setAttribute("fill", j > 0.8 ? "var(--primary-muscle)" : "var(--stroke)"), L.current.setAttribute("fill-opacity", j > 0.8 ? "0.95" : "0.35")), G.current && G.current.setAttribute(
      "transform",
      `translate(${C.barPos.x.toFixed(2)}, ${C.barPos.y.toFixed(2)})`
    );
    for (const [it, at] of Object.entries(C.muscles)) {
      const pt = H.current[it];
      pt && at && pt.setAttribute("d", at);
    }
    T.current && (T.current.textContent = j > 0.82 ? `BOTTOM · ${e.phaseLabels.bottom.toUpperCase()}` : j < 0.18 ? `TOP · ${e.phaseLabels.top.toUpperCase()}` : "MID-RANGE · TEMPO");
  };
  Tt(() => {
    Y.current = 0, D.current = f === "bottom" ? 1 : 0, lt(D.current);
  }, [e.id]), Tt(() => {
    lt(D.current);
    const j = 3e3, C = (xt) => {
      const it = X.current !== null ? Math.min(50, xt - X.current) : 16;
      if (X.current = xt, f === "auto") {
        if (d) {
          Y.current += it;
          const mt = It(Y.current / j);
          D.current += (mt - D.current) * Math.min(1, it * 0.025), lt(D.current), st.current = requestAnimationFrame(C);
        }
        return;
      }
      const at = f === "bottom" ? 1 : 0, pt = at - D.current;
      Math.abs(pt) > 15e-4 ? (D.current += pt * Math.min(1, it * 0.015), lt(D.current), st.current = requestAnimationFrame(C)) : (D.current = at, lt(at));
    };
    return X.current = null, (f !== "auto" || d) && (st.current = requestAnimationFrame(C)), () => {
      st.current !== null && cancelAnimationFrame(st.current), X.current = null;
    };
  }, [e.id, d, f]);
  const A = ne(e.id, D.current), rt = {
    "--primary-muscle": n,
    "--secondary-muscle": y,
    "--stroke": O
  };
  return /* @__PURE__ */ t("div", { className: `relative w-full ${_}`, children: /* @__PURE__ */ I(
    "svg",
    {
      viewBox: "0 0 420 300",
      className: "w-full h-auto select-none",
      style: rt,
      role: "img",
      "aria-label": `${e.name} minimalist barbell form animation`,
      children: [
        /* @__PURE__ */ t("defs", { children: /* @__PURE__ */ t("filter", { id: "plateShadow", x: "-25%", y: "-25%", width: "150%", height: "150%", children: /* @__PURE__ */ t(
          "feDropShadow",
          {
            dx: "0",
            dy: "3",
            stdDeviation: "3",
            floodColor: "#000000",
            floodOpacity: "0.55"
          }
        ) }) }),
        /* @__PURE__ */ I("g", { opacity: "0.72", children: [
          /* @__PURE__ */ I(
            "text",
            {
              ref: T,
              x: "16",
              y: "22",
              fill: "var(--stroke)",
              fontSize: "10",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              letterSpacing: "0.06em",
              children: [
                "TOP · ",
                e.phaseLabels.top.toUpperCase()
              ]
            }
          ),
          /* @__PURE__ */ t(
            "text",
            {
              x: "404",
              y: "22",
              textAnchor: "end",
              fill: "var(--stroke)",
              opacity: "0.55",
              fontSize: "9.5",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              children: A.cueTag
            }
          )
        ] }),
        /* @__PURE__ */ I(
          "g",
          {
            id: "layer-bar-path",
            "data-layer": "bar-path",
            opacity: x ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: [
              /* @__PURE__ */ t(
                "path",
                {
                  ref: Q,
                  d: A.barPathD,
                  fill: "none",
                  stroke: "var(--stroke)",
                  strokeOpacity: "0.28",
                  strokeWidth: "1.5",
                  strokeDasharray: "4 4"
                }
              ),
              /* @__PURE__ */ t(
                "circle",
                {
                  ref: w,
                  cx: A.barTopAnchor.x,
                  cy: A.barTopAnchor.y,
                  r: "3.2",
                  fill: "var(--stroke)",
                  fillOpacity: "0.35"
                }
              ),
              /* @__PURE__ */ t(
                "circle",
                {
                  ref: L,
                  cx: A.barBottomAnchor.x,
                  cy: A.barBottomAnchor.y,
                  r: "3.2",
                  fill: "var(--stroke)",
                  fillOpacity: "0.35"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ I(
          "g",
          {
            id: "layer-outline",
            "data-layer": "outline",
            fill: "none",
            stroke: "var(--stroke)",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
              /* @__PURE__ */ t(
                "line",
                {
                  ref: B,
                  x1: A.datum1.x1,
                  y1: A.datum1.y1,
                  x2: A.datum1.x2,
                  y2: A.datum1.y2,
                  strokeOpacity: "0.2",
                  strokeWidth: "1.5"
                }
              ),
              /* @__PURE__ */ t(
                "line",
                {
                  ref: m,
                  x1: A.datum2.x1,
                  y1: A.datum2.y1,
                  x2: A.datum2.x2,
                  y2: A.datum2.y2,
                  strokeOpacity: "0.1",
                  strokeWidth: "1",
                  strokeDasharray: "3 4"
                }
              ),
              /* @__PURE__ */ t(
                "ellipse",
                {
                  ref: E,
                  cx: A.head.cx,
                  cy: A.head.cy,
                  rx: A.head.rx,
                  ry: A.head.ry,
                  strokeWidth: "2.2"
                }
              ),
              /* @__PURE__ */ t("path", { ref: M, d: A.neckD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("path", { ref: k, d: A.torsoBackD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("path", { ref: P, d: A.torsoFrontD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t(
                "line",
                {
                  ref: p,
                  x1: A.hip.x,
                  y1: A.hip.y,
                  x2: A.knee.x,
                  y2: A.knee.y,
                  strokeWidth: "2.4",
                  strokeOpacity: "0.88"
                }
              ),
              /* @__PURE__ */ t(
                "line",
                {
                  ref: F,
                  x1: A.knee.x,
                  y1: A.knee.y,
                  x2: A.ankle.x,
                  y2: A.ankle.y,
                  strokeWidth: "2.2",
                  strokeOpacity: "0.84"
                }
              ),
              /* @__PURE__ */ t(
                "line",
                {
                  ref: R,
                  x1: A.ankle.x,
                  y1: A.ankle.y,
                  x2: A.footToe.x,
                  y2: A.footToe.y,
                  strokeWidth: "2.2",
                  strokeOpacity: "0.72"
                }
              ),
              /* @__PURE__ */ t(
                "circle",
                {
                  ref: z,
                  cx: A.knee.x,
                  cy: A.knee.y,
                  r: "2.6",
                  fill: "#020617",
                  strokeWidth: "1.8"
                }
              ),
              /* @__PURE__ */ t(
                "line",
                {
                  ref: ut,
                  x1: A.shoulder.x,
                  y1: A.shoulder.y,
                  x2: A.elbow.x,
                  y2: A.elbow.y,
                  strokeWidth: "7",
                  strokeOpacity: "0.14"
                }
              ),
              /* @__PURE__ */ t(
                "line",
                {
                  ref: tt,
                  x1: A.shoulder.x,
                  y1: A.shoulder.y,
                  x2: A.elbow.x,
                  y2: A.elbow.y,
                  strokeWidth: "2.4"
                }
              ),
              /* @__PURE__ */ t(
                "line",
                {
                  ref: J,
                  x1: A.elbow.x,
                  y1: A.elbow.y,
                  x2: A.wrist.x,
                  y2: A.wrist.y,
                  strokeWidth: "6",
                  strokeOpacity: "0.14"
                }
              ),
              /* @__PURE__ */ t(
                "line",
                {
                  ref: K,
                  x1: A.elbow.x,
                  y1: A.elbow.y,
                  x2: A.wrist.x,
                  y2: A.wrist.y,
                  strokeWidth: "2.3"
                }
              ),
              /* @__PURE__ */ t(
                "circle",
                {
                  ref: nt,
                  cx: A.shoulder.x,
                  cy: A.shoulder.y,
                  r: "3",
                  fill: "var(--stroke)",
                  fillOpacity: "0.38",
                  strokeWidth: "1.2"
                }
              ),
              /* @__PURE__ */ t(
                "circle",
                {
                  ref: U,
                  cx: A.elbow.x,
                  cy: A.elbow.y,
                  r: "3.2",
                  fill: "#020617",
                  strokeWidth: "2"
                }
              ),
              /* @__PURE__ */ t(
                "circle",
                {
                  ref: et,
                  cx: A.wrist.x,
                  cy: A.wrist.y,
                  r: "4.8",
                  fill: "#020617",
                  strokeWidth: "2.1"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ t(
          "g",
          {
            id: "layer-secondary-muscle",
            "data-layer": "secondary-muscle",
            opacity: v ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: e.secondaryMuscles.map((j) => /* @__PURE__ */ t(
              "path",
              {
                ref: (C) => {
                  H.current[j] = C;
                },
                d: A.muscles[j] || "",
                fill: "var(--secondary-muscle)",
                fillOpacity: i ? void 0 : 0.6,
                stroke: "var(--secondary-muscle)",
                strokeWidth: "1.35",
                strokeOpacity: "0.95",
                className: i ? "muscle-pulse-secondary" : void 0
              },
              `${e.id}-sec-${j}`
            ))
          }
        ),
        /* @__PURE__ */ t(
          "g",
          {
            id: "layer-primary-muscle",
            "data-layer": "primary-muscle",
            opacity: W ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: e.primaryMuscles.map((j) => /* @__PURE__ */ t(
              "path",
              {
                ref: (C) => {
                  H.current[j] = C;
                },
                d: A.muscles[j] || "",
                fill: "var(--primary-muscle)",
                fillOpacity: u ? void 0 : 0.8,
                stroke: "var(--primary-muscle)",
                strokeWidth: "1.6",
                strokeOpacity: "1",
                className: u ? "muscle-pulse-primary" : void 0
              },
              `${e.id}-pri-${j}`
            ))
          }
        ),
        /* @__PURE__ */ t("g", { id: "layer-equipment", "data-layer": "equipment", children: /* @__PURE__ */ t(
          "g",
          {
            ref: G,
            transform: `translate(${A.barPos.x.toFixed(1)}, ${A.barPos.y.toFixed(1)})`,
            children: /* @__PURE__ */ t(zt, { plates: s, scale: A.plateScale })
          }
        ) })
      ]
    }
  ) });
};
function ve(e) {
  return e >= 25 ? 44 : e >= 20 ? 40 : e >= 15 ? 34 : e >= 10 ? 28 : e >= 5 ? 22 : e >= 2.5 ? 18 : e >= 1.25 ? 15 : 13;
}
function Le(e) {
  return e >= 20 ? 5.5 : e >= 10 ? 4.6 : e >= 5 ? 3.8 : 3;
}
const _e = ({ plates: e }) => {
  const s = Ht(() => [...e].sort((v, u) => u.kg - v.kg), [e]);
  if (s.length === 0) return null;
  const n = s.length > 6 ? 1.4 : 2.2, y = s.map((v) => Le(v.kg)), O = y.reduce((v, u) => v + u, 0) + n * (s.length - 1);
  let W = -O / 2;
  return /* @__PURE__ */ I("g", { children: [
    /* @__PURE__ */ t(
      "line",
      {
        x1: -O / 2 - 4,
        y1: "0",
        x2: O / 2 + 4,
        y2: "0",
        stroke: "#94a3b8",
        strokeWidth: "2",
        strokeLinecap: "round"
      }
    ),
    s.map((v, u) => {
      const i = y[u], x = ve(v.kg), d = W;
      W += i + n;
      const f = v.color.toLowerCase(), _ = f === "#18181b" || f === "#000000" || f === "#111827";
      return /* @__PURE__ */ I("g", { children: [
        /* @__PURE__ */ t(
          "rect",
          {
            x: d - 0.8,
            y: -x / 2 - 0.8,
            width: i + 1.6,
            height: x + 1.6,
            rx: "1.6",
            fill: "#020617"
          }
        ),
        /* @__PURE__ */ t(
          "rect",
          {
            x: d,
            y: -x / 2,
            width: i,
            height: x,
            rx: "1.2",
            fill: v.color,
            fillOpacity: _ ? 0.95 : 0.85,
            stroke: _ ? "#52525b" : v.color,
            strokeWidth: "1"
          }
        )
      ] }, `${v.kg}-${u}`);
    })
  ] });
};
function ae(e, s) {
  const n = 1 - s, y = 52, O = { x: 166, y }, W = { x: 254, y }, v = yt(86, 134, s), u = { x: 178, y: v }, i = { x: 242, y: v }, x = {
    x: yt(161, 171, s),
    y: yt(v + 26, (v + y) * 0.5 + 4, s)
  }, d = {
    x: yt(259, 249, s),
    y: yt(v + 26, (v + y) * 0.5 + 4, s)
  }, f = v - 26, _ = v + 62, E = e.loadMode === "assisted", M = _ + (E ? 38 : 46), k = M + (E ? 22 : 34), P = [
    `M 180 ${(v + 8).toFixed(1)} C 172 ${(v + 26).toFixed(1)}, 178 ${(v + 46).toFixed(1)}, 193 ${(_ - 4).toFixed(1)} C 195 ${(v + 34).toFixed(1)}, 197 ${(v + 18).toFixed(1)}, 180 ${(v + 8).toFixed(1)} Z`,
    `M 240 ${(v + 8).toFixed(1)} C 248 ${(v + 26).toFixed(1)}, 242 ${(v + 46).toFixed(1)}, 227 ${(_ - 4).toFixed(1)} C 225 ${(v + 34).toFixed(1)}, 223 ${(v + 18).toFixed(1)}, 240 ${(v + 8).toFixed(1)} Z`
  ].join(" "), B = V(210, v + 13, 23 + n * 2, 12, 0), m = [
    dt(u, x, -1, 7 + n * 1.4, 0.16, 0.84, 2),
    dt(i, d, 1, 7 + n * 1.4, 0.16, 0.84, 2)
  ].join(" ");
  return {
    shY: v,
    headCy: f,
    leftShoulder: u,
    rightShoulder: i,
    leftElbow: x,
    rightElbow: d,
    leftHand: O,
    rightHand: W,
    hipY: _,
    kneeY: M,
    ankleY: k,
    bandCradleY: M + 4,
    plateHangPos: { x: 210, y: _ + 42 },
    muscles: { lats: P, upper_back: B, biceps: m }
  };
}
function ce(e) {
  const s = 1 - e, n = { x: 216, y: 166 }, y = 42, O = 40, W = {
    x: yt(218, 224, e),
    y: yt(88, 134, e)
  }, u = Ot(W, n, y, O, 1).mid, i = {
    x: W.x - 14,
    y: W.y + 62
  }, x = {
    x: W.x + 8,
    y: W.y - 24
  }, d = {
    x: i.x + 6,
    y: i.y + 38
  }, f = {
    x: d.x - 28,
    y: d.y + 18
  }, _ = dt(W, u, -1, 9 + s * 2, 0.14, 0.86, 2.5), E = V(W.x + 7, W.y + 16, 12.5 + s * 1.5, 16, 0.2), M = V(W.x + 2, W.y - 1, 10.5, 8.5, 0.1);
  return {
    head: x,
    shoulder: W,
    elbow: u,
    hand: n,
    hip: i,
    knee: d,
    ankle: f,
    bandCradle: { x: d.x - 2, y: d.y + 5 },
    plateHangPos: { x: i.x + 4, y: i.y + 42 },
    neckD: `M ${(x.x - 3).toFixed(1)} ${(x.y + 12).toFixed(1)} L ${W.x.toFixed(1)} ${(W.y - 2).toFixed(1)}`,
    torsoBackD: `M ${(W.x - 8).toFixed(1)} ${W.y.toFixed(1)} C ${(W.x - 14).toFixed(1)} ${(W.y + 22).toFixed(1)}, ${(i.x - 10).toFixed(1)} ${(i.y - 18).toFixed(1)}, ${(i.x - 7).toFixed(1)} ${i.y.toFixed(1)}`,
    torsoFrontD: `M ${(W.x + 9).toFixed(1)} ${(W.y + 2).toFixed(1)} C ${(W.x + 12).toFixed(1)} ${(W.y + 24).toFixed(1)}, ${(i.x + 12).toFixed(1)} ${(i.y - 16).toFixed(1)}, ${(i.x + 8).toFixed(1)} ${i.y.toFixed(1)}`,
    muscles: { triceps: _, pectorals: E, anterior_delts: M }
  };
}
const Se = ({
  exercise: e,
  addedPlates: s,
  assistanceBands: n,
  primaryColor: y,
  secondaryColor: O,
  strokeColor: W = "#e2e8f0",
  showPrimaryMuscle: v,
  showSecondaryMuscle: u,
  pulsePrimary: i,
  pulseSecondary: x,
  showPath: d = !0,
  isPlaying: f,
  phase: _,
  className: E = ""
}) => {
  const M = e.category === "Pull-Up", k = r(null), P = r(null), B = r(null), m = r(null), p = r(null), F = r(null), R = r(null), z = r(null), ut = r(null), tt = r(null), J = r(null), K = r(null), nt = r(null), U = r(null), et = r(null), Q = r(null), w = r(null), L = r(null), G = r(null), T = r(null), H = r(null), D = r(null), Y = r(null), X = r(null), st = r(null), lt = r(null), A = r(null), rt = r(null), j = r(null), C = r(null), xt = r([]), it = r(null), at = r(null), pt = r(null), mt = r(null), gt = r({}), Ft = r(_ === "bottom" ? 1 : 0), vt = r(0), Mt = r(null), ft = r(null), kt = Ht(
    () => [...n].sort((a, l) => l - a).map((a) => we[a] ?? { kg: a, color: "#22c55e", label: `${a} kg`, thickness: 3 }),
    [n]
  ), At = Ht(
    () => n.reduce((a, l) => a + l, 0),
    [n]
  ), Et = Ht(
    () => Number(s.reduce((a, l) => a + l.kg, 0).toFixed(2)),
    [s]
  ), $t = (a, l, ot) => {
    a && (a.setAttribute("x1", l.x.toFixed(1)), a.setAttribute("y1", l.y.toFixed(1)), a.setAttribute("x2", ot.x.toFixed(1)), a.setAttribute("y2", ot.y.toFixed(1)));
  }, q = (a, l, ot) => {
    const bt = (l - (ot - 1) / 2) * 7.5, ht = a.bandCradleY + l * 3.5, Z = 210 + bt * 0.7, b = 186 + bt * 0.4, wt = 234 + bt * 0.4;
    return `M ${(Z - 5).toFixed(1)} 52 C ${(Z - 18).toFixed(1)} ${((52 + ht) * 0.5).toFixed(1)}, ${(b - 10).toFixed(1)} ${(ht - 4).toFixed(1)}, ${b.toFixed(1)} ${ht.toFixed(1)} Q 210 ${(ht + 9).toFixed(1)} ${wt.toFixed(1)} ${ht.toFixed(1)} C ${(wt + 10).toFixed(1)} ${(ht - 4).toFixed(1)}, ${(Z + 18).toFixed(1)} ${((52 + ht) * 0.5).toFixed(1)}, ${(Z + 5).toFixed(1)} 52`;
  }, o = (a, l, ot) => {
    const bt = (l - (ot - 1) / 2) * 5, ht = l * 3.5, Z = 216 + bt, b = a.bandCradle.x + bt * 0.5, wt = a.bandCradle.y + ht;
    return `M ${(Z - 3).toFixed(1)} 166 Q ${(b - 14).toFixed(1)} ${((166 + wt) * 0.55).toFixed(1)}, ${b.toFixed(1)} ${(wt + 4).toFixed(1)} Q ${(b + 12).toFixed(1)} ${((166 + wt) * 0.55).toFixed(1)}, ${(Z + 3).toFixed(1)} 166`;
  }, h = (a) => {
    if (M) {
      const l = ae(e, a), ot = l.shY;
      k.current && k.current.setAttribute("cy", l.headCy.toFixed(1)), P.current && (P.current.setAttribute("y1", (l.headCy + 12).toFixed(1)), P.current.setAttribute("y2", (ot - 2).toFixed(1))), B.current && (B.current.setAttribute("y1", (l.headCy + 12).toFixed(1)), B.current.setAttribute("y2", (ot - 2).toFixed(1))), m.current && m.current.setAttribute(
        "d",
        `M 178 ${ot.toFixed(1)} Q 210 ${(ot - 8).toFixed(1)} 242 ${ot.toFixed(1)} C 240 ${(ot + 24).toFixed(1)}, 234 ${(ot + 44).toFixed(1)}, 230 ${l.hipY.toFixed(1)} L 190 ${l.hipY.toFixed(1)} C 186 ${(ot + 44).toFixed(1)}, 180 ${(ot + 24).toFixed(1)}, 178 ${ot.toFixed(1)} Z`
      ), p.current && (p.current.setAttribute("y1", (ot + 4).toFixed(1)), p.current.setAttribute("y2", (l.hipY - 4).toFixed(1)));
      const bt = e.loadMode === "assisted";
      F.current && F.current.setAttribute(
        "d",
        bt ? `M 194 ${l.hipY.toFixed(1)} L 188 ${l.kneeY.toFixed(1)} L 204 ${l.ankleY.toFixed(1)}` : `M 194 ${l.hipY.toFixed(1)} L 191 ${l.kneeY.toFixed(1)} L 196 ${l.ankleY.toFixed(1)}`
      ), R.current && R.current.setAttribute(
        "d",
        bt ? `M 226 ${l.hipY.toFixed(1)} L 232 ${l.kneeY.toFixed(1)} L 216 ${l.ankleY.toFixed(1)}` : `M 226 ${l.hipY.toFixed(1)} L 229 ${l.kneeY.toFixed(1)} L 224 ${l.ankleY.toFixed(1)}`
      ), $t(z.current, l.leftShoulder, l.leftElbow), $t(ut.current, l.leftElbow, l.leftHand), $t(tt.current, l.rightShoulder, l.rightElbow), $t(J.current, l.rightElbow, l.rightHand), K.current && K.current.setAttribute("cy", l.leftShoulder.y.toFixed(1)), nt.current && nt.current.setAttribute("cy", l.rightShoulder.y.toFixed(1)), U.current && (U.current.setAttribute("cx", l.leftElbow.x.toFixed(1)), U.current.setAttribute("cy", l.leftElbow.y.toFixed(1))), et.current && (et.current.setAttribute("cx", l.rightElbow.x.toFixed(1)), et.current.setAttribute("cy", l.rightElbow.y.toFixed(1))), e.loadMode === "weighted" && (rt.current && rt.current.setAttribute(
        "d",
        `M 188 ${(l.hipY - 2).toFixed(1)} Q 210 ${(l.hipY + 8).toFixed(1)} 232 ${(l.hipY - 2).toFixed(1)}`
      ), j.current && (j.current.setAttribute("x1", "210"), j.current.setAttribute("x2", "210"), j.current.setAttribute("y1", (l.hipY + 4).toFixed(1)), j.current.setAttribute("y2", l.plateHangPos.y.toFixed(1))), C.current && C.current.setAttribute(
        "transform",
        `translate(${l.plateHangPos.x.toFixed(1)}, ${l.plateHangPos.y.toFixed(1)})`
      )), e.loadMode === "assisted" && (kt.forEach((ht, Z) => {
        const b = xt.current[Z];
        b && b.setAttribute("d", q(l, Z, kt.length));
      }), it.current && (it.current.setAttribute(
        "transform",
        `translate(210, ${(l.bandCradleY + 18 + kt.length * 3).toFixed(1)})`
      ), it.current.setAttribute("opacity", (0.35 + a * 0.65).toFixed(2))));
      for (const [ht, Z] of Object.entries(l.muscles)) {
        const b = gt.current[ht];
        b && Z && b.setAttribute("d", Z);
      }
    } else {
      const l = ce(a);
      k.current && (k.current.setAttribute("cx", l.head.x.toFixed(1)), k.current.setAttribute("cy", l.head.y.toFixed(1))), Q.current && Q.current.setAttribute("d", l.neckD), w.current && w.current.setAttribute("d", l.torsoBackD), L.current && L.current.setAttribute("d", l.torsoFrontD), $t(G.current, l.hip, l.knee), $t(T.current, l.knee, l.ankle), H.current && (H.current.setAttribute("cx", l.knee.x.toFixed(1)), H.current.setAttribute("cy", l.knee.y.toFixed(1))), $t(D.current, l.shoulder, l.elbow), $t(Y.current, l.shoulder, l.elbow), $t(X.current, l.elbow, l.hand), $t(st.current, l.elbow, l.hand), lt.current && (lt.current.setAttribute("cx", l.shoulder.x.toFixed(1)), lt.current.setAttribute("cy", l.shoulder.y.toFixed(1))), A.current && (A.current.setAttribute("cx", l.elbow.x.toFixed(1)), A.current.setAttribute("cy", l.elbow.y.toFixed(1))), e.loadMode === "weighted" && (rt.current && rt.current.setAttribute(
        "d",
        `M ${(l.hip.x - 9).toFixed(1)} ${(l.hip.y - 2).toFixed(1)} Q ${l.hip.x.toFixed(1)} ${(l.hip.y + 6).toFixed(1)} ${(l.hip.x + 10).toFixed(1)} ${(l.hip.y - 1).toFixed(1)}`
      ), j.current && (j.current.setAttribute("x1", (l.hip.x + 4).toFixed(1)), j.current.setAttribute("y1", (l.hip.y + 3).toFixed(1)), j.current.setAttribute("x2", l.plateHangPos.x.toFixed(1)), j.current.setAttribute("y2", l.plateHangPos.y.toFixed(1))), C.current && C.current.setAttribute(
        "transform",
        `translate(${l.plateHangPos.x.toFixed(1)}, ${l.plateHangPos.y.toFixed(1)})`
      )), e.loadMode === "assisted" && (kt.forEach((ot, bt) => {
        const ht = xt.current[bt];
        ht && ht.setAttribute("d", o(l, bt, kt.length));
      }), it.current && (it.current.setAttribute(
        "transform",
        `translate(${l.bandCradle.x.toFixed(1)}, ${(l.bandCradle.y + 14 + kt.length * 3).toFixed(1)})`
      ), it.current.setAttribute("opacity", (0.35 + a * 0.65).toFixed(2))));
      for (const [ot, bt] of Object.entries(l.muscles)) {
        const ht = gt.current[ot];
        ht && bt && ht.setAttribute("d", bt);
      }
    }
    at.current && (at.current.setAttribute("fill", a < 0.2 ? "var(--primary-muscle)" : "var(--stroke)"), at.current.setAttribute("fill-opacity", a < 0.2 ? "0.95" : "0.35")), pt.current && (pt.current.setAttribute("fill", a > 0.8 ? "var(--primary-muscle)" : "var(--stroke)"), pt.current.setAttribute("fill-opacity", a > 0.8 ? "0.95" : "0.35")), mt.current && (mt.current.textContent = a > 0.82 ? `BOTTOM · ${e.phaseLabels.bottom.toUpperCase()}` : a < 0.18 ? `TOP · ${e.phaseLabels.top.toUpperCase()}` : "VERTICAL · CONTROLLED TEMPO");
  };
  Tt(() => {
    vt.current = 0, Ft.current = _ === "bottom" ? 1 : 0, h(Ft.current);
  }, [e.id]), Tt(() => {
    h(Ft.current);
    const a = 3e3, l = (ot) => {
      const bt = Mt.current !== null ? Math.min(50, ot - Mt.current) : 16;
      if (Mt.current = ot, _ === "auto") {
        if (f) {
          vt.current += bt;
          const b = It(vt.current / a);
          Ft.current += (b - Ft.current) * Math.min(1, bt * 0.025), h(Ft.current), ft.current = requestAnimationFrame(l);
        }
        return;
      }
      const ht = _ === "bottom" ? 1 : 0, Z = ht - Ft.current;
      Math.abs(Z) > 15e-4 ? (Ft.current += Z * Math.min(1, bt * 0.015), h(Ft.current), ft.current = requestAnimationFrame(l)) : (Ft.current = ht, h(ht));
    };
    return Mt.current = null, (_ !== "auto" || f) && (ft.current = requestAnimationFrame(l)), () => {
      ft.current !== null && cancelAnimationFrame(ft.current), Mt.current = null;
    };
  }, [e.id, f, _, kt]);
  const c = {
    "--primary-muscle": y,
    "--secondary-muscle": O,
    "--stroke": W
  }, ct = e.loadMode === "assisted" ? `-${At} KG BAND ASSIST` : e.loadMode === "weighted" ? `+${Et} KG PLATES` : "BODYWEIGHT";
  if (!M) {
    const a = ce(Ft.current);
    return /* @__PURE__ */ t("div", { className: `relative w-full ${E}`, children: /* @__PURE__ */ I(
      "svg",
      {
        viewBox: "0 0 420 300",
        className: "w-full h-auto select-none",
        style: c,
        role: "img",
        "aria-label": `${e.name} side view animation`,
        children: [
          /* @__PURE__ */ I("g", { opacity: "0.72", children: [
            /* @__PURE__ */ I(
              "text",
              {
                ref: mt,
                x: "16",
                y: "22",
                fill: "var(--stroke)",
                fontSize: "10",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                letterSpacing: "0.06em",
                children: [
                  "TOP · ",
                  e.phaseLabels.top.toUpperCase()
                ]
              }
            ),
            /* @__PURE__ */ I(
              "text",
              {
                x: "404",
                y: "22",
                textAnchor: "end",
                fill: "var(--stroke)",
                opacity: "0.55",
                fontSize: "9.5",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                children: [
                  "SIDE VIEW · ",
                  ct,
                  " · 90° ELBOW DRIVE"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ I(
            "g",
            {
              id: "layer-bar-path",
              "data-layer": "path",
              opacity: d ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: [
                /* @__PURE__ */ t(
                  "line",
                  {
                    x1: "218",
                    y1: "88",
                    x2: "224",
                    y2: "134",
                    stroke: "var(--stroke)",
                    strokeOpacity: "0.28",
                    strokeWidth: "1.5",
                    strokeDasharray: "4 4"
                  }
                ),
                /* @__PURE__ */ t("circle", { ref: at, cx: "218", cy: "88", r: "3", fill: "var(--stroke)", fillOpacity: "0.38" }),
                /* @__PURE__ */ t("circle", { ref: pt, cx: "224", cy: "134", r: "3", fill: "var(--stroke)", fillOpacity: "0.38" })
              ]
            }
          ),
          /* @__PURE__ */ I("g", { id: "layer-bars", "data-layer": "bars", stroke: "var(--stroke)", strokeLinecap: "round", children: [
            /* @__PURE__ */ t("line", { x1: "162", y1: "166", x2: "262", y2: "166", strokeWidth: "3.8", strokeOpacity: "0.86" }),
            /* @__PURE__ */ t("line", { x1: "168", y1: "166", x2: "168", y2: "270", strokeWidth: "1.6", strokeOpacity: "0.2" }),
            /* @__PURE__ */ t("line", { x1: "256", y1: "166", x2: "256", y2: "270", strokeWidth: "1.6", strokeOpacity: "0.2" })
          ] }),
          e.loadMode === "assisted" && /* @__PURE__ */ I("g", { id: "layer-bands", "data-layer": "assistance-bands", fill: "none", strokeLinecap: "round", children: [
            kt.map((l, ot) => /* @__PURE__ */ t(
              "path",
              {
                ref: (bt) => {
                  xt.current[ot] = bt;
                },
                d: o(a, ot, kt.length),
                stroke: l.color,
                strokeWidth: l.thickness,
                strokeOpacity: "0.88"
              },
              `${l.kg}-${ot}`
            )),
            kt.length > 0 && /* @__PURE__ */ I(
              "g",
              {
                ref: it,
                transform: `translate(${a.bandCradle.x.toFixed(1)}, ${(a.bandCradle.y + 14 + kt.length * 3).toFixed(1)})`,
                stroke: kt[0].color,
                strokeWidth: "1.8",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                opacity: "0.7",
                children: [
                  /* @__PURE__ */ t("path", { d: "M -7 4 L 0 -2 L 7 4" }),
                  /* @__PURE__ */ t("path", { d: "M -5 10 L 0 5 L 5 10", strokeOpacity: "0.6" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ I(
            "g",
            {
              id: "layer-outline",
              "data-layer": "outline",
              fill: "none",
              stroke: "var(--stroke)",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                /* @__PURE__ */ t("ellipse", { ref: k, cx: a.head.x, cy: a.head.y, rx: "12", ry: "13.5", strokeWidth: "2.2" }),
                /* @__PURE__ */ t("path", { ref: Q, d: a.neckD, strokeWidth: "2.2" }),
                /* @__PURE__ */ t("path", { ref: w, d: a.torsoBackD, strokeWidth: "2.2" }),
                /* @__PURE__ */ t("path", { ref: L, d: a.torsoFrontD, strokeWidth: "2.2" }),
                /* @__PURE__ */ t("line", { ref: G, x1: a.hip.x, y1: a.hip.y, x2: a.knee.x, y2: a.knee.y, strokeWidth: "2.4", strokeOpacity: "0.88" }),
                /* @__PURE__ */ t("line", { ref: T, x1: a.knee.x, y1: a.knee.y, x2: a.ankle.x, y2: a.ankle.y, strokeWidth: "2.3", strokeOpacity: "0.84" }),
                /* @__PURE__ */ t("circle", { ref: H, cx: a.knee.x, cy: a.knee.y, r: "2.7", fill: "#020617", strokeWidth: "1.9" }),
                /* @__PURE__ */ t("line", { ref: D, x1: a.shoulder.x, y1: a.shoulder.y, x2: a.elbow.x, y2: a.elbow.y, strokeWidth: "7", strokeOpacity: "0.14" }),
                /* @__PURE__ */ t("line", { ref: Y, x1: a.shoulder.x, y1: a.shoulder.y, x2: a.elbow.x, y2: a.elbow.y, strokeWidth: "2.5" }),
                /* @__PURE__ */ t("line", { ref: X, x1: a.elbow.x, y1: a.elbow.y, x2: a.hand.x, y2: a.hand.y, strokeWidth: "6", strokeOpacity: "0.14" }),
                /* @__PURE__ */ t("line", { ref: st, x1: a.elbow.x, y1: a.elbow.y, x2: a.hand.x, y2: a.hand.y, strokeWidth: "2.4" }),
                /* @__PURE__ */ t("circle", { ref: lt, cx: a.shoulder.x, cy: a.shoulder.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.4", strokeWidth: "1.2" }),
                /* @__PURE__ */ t("circle", { ref: A, cx: a.elbow.x, cy: a.elbow.y, r: "3.2", fill: "#020617", strokeWidth: "2" }),
                /* @__PURE__ */ t("circle", { cx: a.hand.x, cy: a.hand.y, r: "4.8", fill: "#020617", strokeWidth: "2.2" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            "g",
            {
              id: "layer-secondary-muscle",
              "data-layer": "secondary-muscle",
              opacity: u ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: e.secondaryMuscles.map((l) => /* @__PURE__ */ t(
                "path",
                {
                  ref: (ot) => {
                    gt.current[l] = ot;
                  },
                  d: a.muscles[l] || "",
                  fill: "var(--secondary-muscle)",
                  fillOpacity: x ? void 0 : 0.6,
                  stroke: "var(--secondary-muscle)",
                  strokeWidth: "1.35",
                  strokeOpacity: "0.95",
                  className: x ? "muscle-pulse-secondary" : void 0
                },
                `${e.id}-sec-${l}`
              ))
            }
          ),
          /* @__PURE__ */ t(
            "g",
            {
              id: "layer-primary-muscle",
              "data-layer": "primary-muscle",
              opacity: v ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: e.primaryMuscles.map((l) => /* @__PURE__ */ t(
                "path",
                {
                  ref: (ot) => {
                    gt.current[l] = ot;
                  },
                  d: a.muscles[l] || "",
                  fill: "var(--primary-muscle)",
                  fillOpacity: i ? void 0 : 0.8,
                  stroke: "var(--primary-muscle)",
                  strokeWidth: "1.6",
                  strokeOpacity: "1",
                  className: i ? "muscle-pulse-primary" : void 0
                },
                `${e.id}-pri-${l}`
              ))
            }
          ),
          e.loadMode === "weighted" && /* @__PURE__ */ I("g", { id: "layer-equipment", "data-layer": "dip-belt", children: [
            /* @__PURE__ */ t(
              "path",
              {
                ref: rt,
                d: `M ${a.hip.x - 9} ${a.hip.y - 2} Q ${a.hip.x} ${a.hip.y + 6} ${a.hip.x + 10} ${a.hip.y - 1}`,
                fill: "none",
                stroke: "#94a3b8",
                strokeWidth: "3.2",
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ t(
              "line",
              {
                ref: j,
                x1: a.hip.x + 4,
                y1: a.hip.y + 3,
                x2: a.plateHangPos.x,
                y2: a.plateHangPos.y,
                stroke: "#94a3b8",
                strokeWidth: "2",
                strokeDasharray: "3 2.5"
              }
            ),
            /* @__PURE__ */ t(
              "g",
              {
                ref: C,
                transform: `translate(${a.plateHangPos.x.toFixed(1)}, ${a.plateHangPos.y.toFixed(1)})`,
                children: /* @__PURE__ */ t(zt, { plates: s, scale: 0.72 })
              }
            )
          ] })
        ]
      }
    ) });
  }
  const g = ae(e, Ft.current);
  return /* @__PURE__ */ t("div", { className: `relative w-full ${E}`, children: /* @__PURE__ */ I(
    "svg",
    {
      viewBox: "0 0 420 300",
      className: "w-full h-auto select-none",
      style: c,
      role: "img",
      "aria-label": `${e.name} backside view animation`,
      children: [
        /* @__PURE__ */ I("g", { opacity: "0.72", children: [
          /* @__PURE__ */ I(
            "text",
            {
              ref: mt,
              x: "16",
              y: "22",
              fill: "var(--stroke)",
              fontSize: "10",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              letterSpacing: "0.06em",
              children: [
                "TOP · ",
                e.phaseLabels.top.toUpperCase()
              ]
            }
          ),
          /* @__PURE__ */ I(
            "text",
            {
              x: "404",
              y: "22",
              textAnchor: "end",
              fill: "var(--stroke)",
              opacity: "0.55",
              fontSize: "9.5",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              children: [
                "BACK VIEW · ",
                ct,
                " · SHOULDER-WIDTH+ GRIP"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ I(
          "g",
          {
            id: "layer-bar-path",
            "data-layer": "path",
            opacity: d ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: [
              /* @__PURE__ */ t(
                "line",
                {
                  x1: "210",
                  y1: "86",
                  x2: "210",
                  y2: "134",
                  stroke: "var(--stroke)",
                  strokeOpacity: "0.28",
                  strokeWidth: "1.5",
                  strokeDasharray: "4 4"
                }
              ),
              /* @__PURE__ */ t("circle", { ref: at, cx: "210", cy: "86", r: "3", fill: "var(--stroke)", fillOpacity: "0.38" }),
              /* @__PURE__ */ t("circle", { ref: pt, cx: "210", cy: "134", r: "3", fill: "var(--stroke)", fillOpacity: "0.38" })
            ]
          }
        ),
        /* @__PURE__ */ I("g", { id: "layer-bars", "data-layer": "bars", stroke: "var(--stroke)", strokeLinecap: "round", children: [
          /* @__PURE__ */ t("line", { x1: "126", y1: "52", x2: "294", y2: "52", strokeWidth: "3.6", strokeOpacity: "0.85" }),
          /* @__PURE__ */ t("line", { x1: "126", y1: "45", x2: "126", y2: "59", strokeWidth: "2", strokeOpacity: "0.35" }),
          /* @__PURE__ */ t("line", { x1: "294", y1: "45", x2: "294", y2: "59", strokeWidth: "2", strokeOpacity: "0.35" })
        ] }),
        e.loadMode === "assisted" && /* @__PURE__ */ I("g", { id: "layer-bands", "data-layer": "assistance-bands", fill: "none", strokeLinecap: "round", children: [
          kt.map((a, l) => /* @__PURE__ */ t(
            "path",
            {
              ref: (ot) => {
                xt.current[l] = ot;
              },
              d: q(g, l, kt.length),
              stroke: a.color,
              strokeWidth: a.thickness,
              strokeOpacity: "0.88"
            },
            `${a.kg}-${l}`
          )),
          kt.length > 0 && /* @__PURE__ */ I(
            "g",
            {
              ref: it,
              transform: `translate(210, ${(g.bandCradleY + 18 + kt.length * 3).toFixed(1)})`,
              stroke: kt[0].color,
              strokeWidth: "1.8",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              opacity: "0.7",
              children: [
                /* @__PURE__ */ t("path", { d: "M -7 4 L 0 -2 L 7 4" }),
                /* @__PURE__ */ t("path", { d: "M -5 10 L 0 5 L 5 10", strokeOpacity: "0.6" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ I(
          "g",
          {
            id: "layer-outline",
            "data-layer": "outline",
            fill: "none",
            stroke: "var(--stroke)",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
              /* @__PURE__ */ t("ellipse", { ref: k, cx: "210", cy: g.headCy, rx: "12.5", ry: "13.5", fill: "#020617", strokeWidth: "2.2" }),
              /* @__PURE__ */ t("line", { ref: P, x1: "204", y1: g.headCy + 12, x2: "202", y2: g.shY - 2, strokeWidth: "2" }),
              /* @__PURE__ */ t("line", { ref: B, x1: "216", y1: g.headCy + 12, x2: "218", y2: g.shY - 2, strokeWidth: "2" }),
              /* @__PURE__ */ t(
                "path",
                {
                  ref: m,
                  d: `M 178 ${g.shY} Q 210 ${g.shY - 8} 242 ${g.shY} C 240 ${g.shY + 24}, 234 ${g.shY + 44}, 230 ${g.hipY} L 190 ${g.hipY} C 186 ${g.shY + 44}, 180 ${g.shY + 24}, 178 ${g.shY} Z`,
                  fill: "#020617",
                  fillOpacity: "0.9",
                  strokeWidth: "2.2"
                }
              ),
              /* @__PURE__ */ t(
                "line",
                {
                  ref: p,
                  x1: "210",
                  y1: g.shY + 4,
                  x2: "210",
                  y2: g.hipY - 4,
                  strokeOpacity: "0.18",
                  strokeWidth: "1.2",
                  strokeDasharray: "3 4"
                }
              ),
              /* @__PURE__ */ t("path", { ref: F, d: `M 194 ${g.hipY} L 191 ${g.kneeY} L 196 ${g.ankleY}`, strokeWidth: "2.3", strokeOpacity: "0.86" }),
              /* @__PURE__ */ t("path", { ref: R, d: `M 226 ${g.hipY} L 229 ${g.kneeY} L 224 ${g.ankleY}`, strokeWidth: "2.3", strokeOpacity: "0.86" }),
              /* @__PURE__ */ t("line", { ref: z, x1: g.leftShoulder.x, y1: g.leftShoulder.y, x2: g.leftElbow.x, y2: g.leftElbow.y, strokeWidth: "2.5" }),
              /* @__PURE__ */ t("line", { ref: ut, x1: g.leftElbow.x, y1: g.leftElbow.y, x2: g.leftHand.x, y2: g.leftHand.y, strokeWidth: "2.4" }),
              /* @__PURE__ */ t("line", { ref: tt, x1: g.rightShoulder.x, y1: g.rightShoulder.y, x2: g.rightElbow.x, y2: g.rightElbow.y, strokeWidth: "2.5" }),
              /* @__PURE__ */ t("line", { ref: J, x1: g.rightElbow.x, y1: g.rightElbow.y, x2: g.rightHand.x, y2: g.rightHand.y, strokeWidth: "2.4" }),
              /* @__PURE__ */ t("circle", { ref: K, cx: g.leftShoulder.x, cy: g.leftShoulder.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.4", strokeWidth: "1.2" }),
              /* @__PURE__ */ t("circle", { ref: nt, cx: g.rightShoulder.x, cy: g.rightShoulder.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.4", strokeWidth: "1.2" }),
              /* @__PURE__ */ t("circle", { ref: U, cx: g.leftElbow.x, cy: g.leftElbow.y, r: "3.1", fill: "#020617", strokeWidth: "2" }),
              /* @__PURE__ */ t("circle", { ref: et, cx: g.rightElbow.x, cy: g.rightElbow.y, r: "3.1", fill: "#020617", strokeWidth: "2" }),
              /* @__PURE__ */ t("circle", { cx: g.leftHand.x, cy: g.leftHand.y, r: "4.8", fill: "#020617", strokeWidth: "2.2" }),
              /* @__PURE__ */ t("circle", { cx: g.rightHand.x, cy: g.rightHand.y, r: "4.8", fill: "#020617", strokeWidth: "2.2" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "g",
          {
            id: "layer-secondary-muscle",
            "data-layer": "secondary-muscle",
            opacity: u ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: e.secondaryMuscles.map((a) => /* @__PURE__ */ t(
              "path",
              {
                ref: (l) => {
                  gt.current[a] = l;
                },
                d: g.muscles[a] || "",
                fill: "var(--secondary-muscle)",
                fillOpacity: x ? void 0 : 0.6,
                stroke: "var(--secondary-muscle)",
                strokeWidth: "1.35",
                strokeOpacity: "0.95",
                className: x ? "muscle-pulse-secondary" : void 0
              },
              `${e.id}-sec-${a}`
            ))
          }
        ),
        /* @__PURE__ */ t(
          "g",
          {
            id: "layer-primary-muscle",
            "data-layer": "primary-muscle",
            opacity: v ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: e.primaryMuscles.map((a) => /* @__PURE__ */ t(
              "path",
              {
                ref: (l) => {
                  gt.current[a] = l;
                },
                d: g.muscles[a] || "",
                fill: "var(--primary-muscle)",
                fillOpacity: i ? void 0 : 0.8,
                stroke: "var(--primary-muscle)",
                strokeWidth: "1.6",
                strokeOpacity: "1",
                className: i ? "muscle-pulse-primary" : void 0
              },
              `${e.id}-pri-${a}`
            ))
          }
        ),
        e.loadMode === "weighted" && /* @__PURE__ */ I("g", { id: "layer-equipment", "data-layer": "dip-belt", children: [
          /* @__PURE__ */ t(
            "path",
            {
              ref: rt,
              d: `M 188 ${g.hipY - 2} Q 210 ${g.hipY + 8} 232 ${g.hipY - 2}`,
              fill: "none",
              stroke: "#94a3b8",
              strokeWidth: "3.2",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ t(
            "line",
            {
              ref: j,
              x1: "210",
              y1: g.hipY + 4,
              x2: "210",
              y2: g.plateHangPos.y,
              stroke: "#94a3b8",
              strokeWidth: "2",
              strokeDasharray: "3 2.5"
            }
          ),
          /* @__PURE__ */ t(
            "g",
            {
              ref: C,
              transform: `translate(${g.plateHangPos.x.toFixed(1)}, ${g.plateHangPos.y.toFixed(1)})`,
              children: /* @__PURE__ */ t(_e, { plates: s })
            }
          )
        ] })
      ]
    }
  ) });
};
function Ee(e) {
  return e === "cable_chest_fly" || e === "cable_low_to_high_fly";
}
function ie(e, s) {
  const n = 1 - s, y = { x: 176, y: 112 }, O = { x: 244, y: 112 }, W = 38, v = 36, u = 0.52, i = (tt, J, K) => {
    const nt = tt === -1 ? y : O, U = yt(1.62, 0.08, J), et = K ? yt(-0.18, 0.88, J) : yt(0.14, 0.06, J), Q = Math.cos(et), w = Math.sin(et), L = nt.x + tt * W * Q * Math.cos(U), G = W * Q * Math.sin(U), T = nt.y + W * w + G * 0.2, H = U + u, D = L + tt * v * Q * Math.cos(H), Y = G + v * Q * Math.sin(H), X = T + v * w + (Y - G) * 0.2;
    return { elbow: { x: L, y: T }, wrist: { x: D, y: X } };
  }, x = e === "cable_low_to_high_fly", d = x ? { x: 70, y: 244 } : { x: 70, y: 124 }, f = x ? { x: 350, y: 244 } : { x: 350, y: 124 }, _ = i(-1, s, x), E = i(1, s, x), M = i(-1, 0, x).wrist, k = i(-1, 0.5, x).wrist, P = i(-1, 1, x).wrist, B = {
    x: 2 * k.x - 0.5 * (M.x + P.x),
    y: 2 * k.y - 0.5 * (M.y + P.y)
  }, m = i(1, 0, x).wrist, p = i(1, 0.5, x).wrist, F = i(1, 1, x).wrist, R = {
    x: 2 * p.x - 0.5 * (m.x + F.x),
    y: 2 * p.y - 0.5 * (m.y + F.y)
  }, z = [
    V(172, 113, 9.5, 8.5, -0.18),
    V(248, 113, 9.5, 8.5, 0.18)
  ].join(" ");
  if (x) {
    const tt = [
      V(192, 121, 15 + n * 1.5, 9.5, -0.22),
      V(228, 121, 15 + n * 1.5, 9.5, 0.22)
    ].join(" ");
    return {
      leftShoulder: y,
      rightShoulder: O,
      leftElbow: _.elbow,
      rightElbow: E.elbow,
      leftWrist: _.wrist,
      rightWrist: E.wrist,
      leftPulley: d,
      rightPulley: f,
      leftPathD: `M ${P.x.toFixed(1)} ${P.y.toFixed(1)} Q ${B.x.toFixed(1)} ${B.y.toFixed(1)} ${M.x.toFixed(1)} ${M.y.toFixed(1)}`,
      rightPathD: `M ${F.x.toFixed(1)} ${F.y.toFixed(1)} Q ${R.x.toFixed(1)} ${R.y.toFixed(1)} ${m.x.toFixed(1)} ${m.y.toFixed(1)}`,
      leftStretch: P,
      leftPeak: M,
      rightStretch: F,
      rightPeak: m,
      stackLift: n,
      muscles: { upper_pectorals: tt, anterior_delts: z },
      cueTag: "FRONT VIEW · LOCKED ELBOW · UPPER PECS"
    };
  }
  const ut = [
    V(192, 128, 16 + n * 1.8, 13.5, 0.08),
    V(228, 128, 16 + n * 1.8, 13.5, -0.08)
  ].join(" ");
  return {
    leftShoulder: y,
    rightShoulder: O,
    leftElbow: _.elbow,
    rightElbow: E.elbow,
    leftWrist: _.wrist,
    rightWrist: E.wrist,
    leftPulley: d,
    rightPulley: f,
    leftPathD: `M ${P.x.toFixed(1)} ${P.y.toFixed(1)} Q ${B.x.toFixed(1)} ${B.y.toFixed(1)} ${M.x.toFixed(1)} ${M.y.toFixed(1)}`,
    rightPathD: `M ${F.x.toFixed(1)} ${F.y.toFixed(1)} Q ${R.x.toFixed(1)} ${R.y.toFixed(1)} ${m.x.toFixed(1)} ${m.y.toFixed(1)}`,
    leftStretch: P,
    leftPeak: M,
    rightStretch: F,
    rightPeak: m,
    stackLift: n,
    muscles: { pectorals: ut, anterior_delts: z },
    cueTag: "FRONT VIEW · LOCKED ELBOW · MIDLINE SQUEEZE"
  };
}
function de(e, s) {
  const n = 1 - s;
  if (e === "cable_tricep_pushdown") {
    const tt = { x: 272, y: 268 }, J = { x: 248, y: 268 }, K = { x: 268, y: 218 }, nt = { x: 272, y: 170 }, U = { x: 266, y: 112 }, et = { x: 258, y: 86 }, Q = { x: 116, y: 56 }, w = { x: 258, y: 156 }, L = 44, G = yt(1.76, 3.32, s), T = {
      x: w.x + Math.cos(G) * L,
      y: w.y + Math.sin(G) * L
    }, H = {
      x: w.x + Math.cos(1.76) * L,
      y: w.y + Math.sin(1.76) * L
    }, D = {
      x: w.x + Math.cos(3.32) * L,
      y: w.y + Math.sin(3.32) * L
    }, Y = dt(U, w, -1, 10 + n * 2, 0.16, 0.84, 2.6), X = dt(w, T, 1, 7, 0.12, 0.72, 2.2);
    return {
      head: { cx: et.x, cy: et.y, rx: 12, ry: 13, rotDeg: -6 },
      neckD: "M 262 98 L 266 110",
      torsoBackD: "M 274 112 C 280 132, 280 152, 278 170",
      torsoFrontD: "M 258 112 C 254 132, 258 152, 265 170",
      hip: nt,
      knee: K,
      ankle: tt,
      footToe: J,
      shoulder: U,
      elbow: w,
      wrist: T,
      pulley: Q,
      pullPathD: `M ${D.x.toFixed(1)} ${D.y.toFixed(1)} A ${L} ${L} 0 0 0 ${H.x.toFixed(1)} ${H.y.toFixed(1)}`,
      stretchAnchor: D,
      peakAnchor: H,
      stackLift: n,
      muscles: { triceps: Y, forearms: X },
      cueTag: "ELBOWS PINNED · FULL LOCKOUT"
    };
  }
  if (e === "cable_overhead_tricep_ext") {
    const tt = { x: 252, y: 268 }, J = { x: 276, y: 268 }, K = { x: 262, y: 220 }, nt = { x: 254, y: 172 }, U = { x: 276, y: 118 }, et = { x: 288, y: 94 }, Q = { x: 116, y: 138 }, w = { x: 298, y: 80 }, L = 44, G = yt(-0.48, -3.45, s), T = {
      x: w.x + Math.cos(G) * L,
      y: w.y + Math.sin(G) * L
    }, H = {
      x: w.x + Math.cos(-0.48) * L,
      y: w.y + Math.sin(-0.48) * L
    }, D = {
      x: w.x + Math.cos(-3.45) * L,
      y: w.y + Math.sin(-3.45) * L
    }, Y = dt(U, w, 1, 10 + n * 2, 0.14, 0.86, 2.5), X = V(U.x, U.y - 3, 10, 8, -0.3);
    return {
      head: { cx: et.x, cy: et.y, rx: 12, ry: 13, rotDeg: 18 },
      neckD: "M 282 105 L 276 116",
      torsoBackD: "M 268 116 C 258 136, 250 154, 248 172",
      torsoFrontD: "M 284 120 C 280 140, 270 156, 262 172",
      hip: nt,
      knee: K,
      ankle: tt,
      footToe: J,
      shoulder: U,
      elbow: w,
      wrist: T,
      pulley: Q,
      pullPathD: `M ${D.x.toFixed(1)} ${D.y.toFixed(1)} A ${L} ${L} 0 0 1 ${H.x.toFixed(1)} ${H.y.toFixed(1)}`,
      stretchAnchor: D,
      peakAnchor: H,
      stackLift: n,
      muscles: { triceps: Y, anterior_delts: X },
      cueTag: "ELBOWS HIGH · LONG-HEAD STRETCH"
    };
  }
  if (e === "cable_bicep_curl") {
    const tt = { x: 274, y: 268 }, J = { x: 250, y: 268 }, K = { x: 271, y: 218 }, nt = { x: 274, y: 170 }, U = { x: 274, y: 110 }, et = { x: 268, y: 84 }, Q = { x: 116, y: 244 }, w = { x: 270, y: 156 }, L = 45, G = yt(4.15, 1.82, s), T = {
      x: w.x + Math.cos(G) * L,
      y: w.y + Math.sin(G) * L
    }, H = {
      x: w.x + Math.cos(4.15) * L,
      y: w.y + Math.sin(4.15) * L
    }, D = {
      x: w.x + Math.cos(1.82) * L,
      y: w.y + Math.sin(1.82) * L
    }, Y = dt(U, w, 1, 10 + n * 2.5, 0.16, 0.84, 2.5), X = dt(w, T, 1, 7.5, 0.12, 0.72, 2.2);
    return {
      head: { cx: et.x, cy: et.y, rx: 12, ry: 13, rotDeg: 0 },
      neckD: "M 271 97 L 274 110",
      torsoBackD: "M 281 110 C 285 130, 284 150, 280 170",
      torsoFrontD: "M 267 112 C 260 130, 262 150, 267 170",
      hip: nt,
      knee: K,
      ankle: tt,
      footToe: J,
      shoulder: U,
      elbow: w,
      wrist: T,
      pulley: Q,
      pullPathD: `M ${D.x.toFixed(1)} ${D.y.toFixed(1)} A ${L} ${L} 0 0 1 ${H.x.toFixed(1)} ${H.y.toFixed(1)}`,
      stretchAnchor: D,
      peakAnchor: H,
      stackLift: n,
      muscles: { biceps: Y, forearms: X },
      cueTag: "ELBOWS PINNED · CONSTANT TENSION"
    };
  }
  if (e === "cable_bayesian_curl") {
    const tt = { x: 262, y: 268 }, J = { x: 286, y: 268 }, K = { x: 268, y: 218 }, nt = { x: 264, y: 170 }, U = { x: 268, y: 112 }, et = { x: 274, y: 86 }, Q = { x: 116, y: 244 }, w = { x: 248, y: 154 }, L = 45, G = yt(-0.74, 1.92, s), T = {
      x: w.x + Math.cos(G) * L,
      y: w.y + Math.sin(G) * L
    }, H = {
      x: w.x + Math.cos(-0.74) * L,
      y: w.y + Math.sin(-0.74) * L
    }, D = {
      x: w.x + Math.cos(1.92) * L,
      y: w.y + Math.sin(1.92) * L
    }, Y = dt(U, w, -1, 10 + n * 2.5, 0.16, 0.84, 2.5), X = dt(w, T, -1, 7, 0.12, 0.72, 2.2), st = V(U.x + 2, U.y, 9.5, 8, 0.15);
    return {
      head: { cx: et.x, cy: et.y, rx: 12, ry: 13, rotDeg: 4 },
      neckD: "M 271 98 L 268 110",
      torsoBackD: "M 260 112 C 254 132, 255 152, 258 170",
      torsoFrontD: "M 275 112 C 282 132, 280 152, 272 170",
      hip: nt,
      knee: K,
      ankle: tt,
      footToe: J,
      shoulder: U,
      elbow: w,
      wrist: T,
      pulley: Q,
      pullPathD: `M ${D.x.toFixed(1)} ${D.y.toFixed(1)} A ${L} ${L} 0 0 0 ${H.x.toFixed(1)} ${H.y.toFixed(1)}`,
      stretchAnchor: D,
      peakAnchor: H,
      stackLift: n,
      muscles: { biceps: Y, forearms: X, anterior_delts: st },
      cueTag: "SHOULDER EXTENDED · STRETCHED BICEP"
    };
  }
  if (e === "cable_face_pull") {
    const tt = { x: 274, y: 268 }, J = { x: 250, y: 268 }, K = { x: 270, y: 218 }, nt = { x: 274, y: 170 }, U = { x: 276, y: 112 }, et = { x: 270, y: 86 }, Q = { x: 116, y: 84 }, w = { x: 196, y: 102 }, L = { x: 262, y: 86 }, G = Ct(L, w, s), T = Ot(U, G, 42, 40, 1), H = T.mid, D = T.end, Y = V(U.x + 6, U.y + 1, 10.5 + n * 1.5, 9, -0.2), X = V(U.x + 7, U.y + 16, 8.5, 14, 0.1), st = dt(U, H, -1, 7, 0.2, 0.8, 2);
    return {
      head: { cx: et.x, cy: et.y, rx: 12, ry: 13, rotDeg: 0 },
      neckD: "M 273 98 L 276 110",
      torsoBackD: "M 284 112 C 288 132, 286 152, 281 170",
      torsoFrontD: "M 268 112 C 263 132, 265 152, 268 170",
      hip: nt,
      knee: K,
      ankle: tt,
      footToe: J,
      shoulder: U,
      elbow: H,
      wrist: D,
      pulley: Q,
      pullPathD: `M ${w.x} ${w.y} L ${L.x} ${L.y}`,
      stretchAnchor: w,
      peakAnchor: L,
      stackLift: n,
      muscles: { rear_delts: Y, upper_back: X, biceps: st },
      cueTag: "HIGH ELBOWS · EXTERNAL ROTATION"
    };
  }
  const y = { x: 282, y: 268 }, O = { x: 258, y: 268 }, W = { x: 274, y: 222 }, v = { x: 306, y: 184 }, u = { x: 248, y: 138 }, i = { x: 228, y: 124 }, x = { x: 116, y: 244 }, d = 40, f = 38, _ = 0.24, E = yt(-0.35, 1.98, s), M = {
    x: u.x + Math.cos(E) * d,
    y: u.y + Math.sin(E) * d
  }, k = {
    x: M.x + Math.cos(E + _) * f,
    y: M.y + Math.sin(E + _) * f
  }, P = (tt) => {
    const J = yt(-0.35, 1.98, tt), K = { x: u.x + Math.cos(J) * d, y: u.y + Math.sin(J) * d };
    return {
      x: K.x + Math.cos(J + _) * f,
      y: K.y + Math.sin(J + _) * f
    };
  }, B = P(0), m = P(0.5), p = P(1), F = {
    x: 2 * m.x - 0.5 * (B.x + p.x),
    y: 2 * m.y - 0.5 * (B.y + p.y)
  }, R = V(u.x + 6, u.y - 4, 11 + n * 1.5, 8.5, -0.5), z = V(268, 146, 15, 8, 0.62), ut = dt(u, M, 1, 7, 0.2, 0.8, 2.2);
  return {
    head: { cx: i.x, cy: i.y, rx: 12, ry: 12.5, rotDeg: -34 },
    neckD: "M 237 131 L 248 138",
    torsoBackD: "M 254 132 L 311 178",
    torsoFrontD: "M 244 146 L 300 190",
    hip: v,
    knee: W,
    ankle: y,
    footToe: O,
    shoulder: u,
    elbow: M,
    wrist: k,
    pulley: x,
    pullPathD: `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} Q ${F.x.toFixed(1)} ${F.y.toFixed(1)} ${B.x.toFixed(1)} ${B.y.toFixed(1)}`,
    stretchAnchor: p,
    peakAnchor: B,
    stackLift: n,
    muscles: { rear_delts: R, upper_back: z, triceps: ut },
    cueTag: "LOCKED ELBOW · REAR DELT SWEEP"
  };
}
const Xt = ({
  x: e,
  width: s,
  baseY: n,
  plateH: y,
  plateGap: O,
  clampedPlates: W,
  totalDisplayKg: v,
  addonPlateKg: u,
  pinSide: i,
  activeGroupRef: x,
  showWeightLabel: d = !0
}) => {
  const f = y + O, _ = n - Nt * f, E = e + s / 2, M = re(W), k = oe[M].stroke, P = u === 2.5 ? "#52525b" : "#f97316", B = (m, p) => {
    const F = m - 1, R = _ + F * f;
    return /* @__PURE__ */ I("g", { children: [
      /* @__PURE__ */ t(
        "rect",
        {
          x: e,
          y: R,
          width: s,
          height: y,
          rx: "1",
          fill: p ? "#111827" : "#090e1a",
          stroke: p ? "#64748b" : "#334155",
          strokeOpacity: p ? 0.85 : 0.45,
          strokeWidth: p ? 1.1 : 0.8
        }
      ),
      m === W && /* @__PURE__ */ I("g", { children: [
        /* @__PURE__ */ t(
          "line",
          {
            x1: i === "left" ? e - 9 : e + s - 3,
            y1: R + y / 2,
            x2: i === "left" ? e + 3 : e + s + 9,
            y2: R + y / 2,
            stroke: k,
            strokeWidth: "2.4",
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ t(
          "circle",
          {
            cx: i === "left" ? e - 10 : e + s + 10,
            cy: R + y / 2,
            r: "3",
            fill: k
          }
        ),
        /* @__PURE__ */ t(
          "circle",
          {
            cx: E,
            cy: R + y / 2,
            r: "1.6",
            fill: k
          }
        )
      ] })
    ] }, m);
  };
  return /* @__PURE__ */ I("g", { children: [
    /* @__PURE__ */ t(
      "line",
      {
        x1: e - 5,
        y1: n + 4,
        x2: e + s + 5,
        y2: n + 4,
        stroke: "var(--stroke)",
        strokeOpacity: "0.22",
        strokeWidth: "1.5",
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ t("g", { children: Array.from(
      { length: Nt - W },
      (m, p) => B(W + 1 + p, !1)
    ) }),
    /* @__PURE__ */ I("g", { ref: x, children: [
      u > 0 && /* @__PURE__ */ t(
        "rect",
        {
          x: e + s * 0.16,
          y: _ - 5.5,
          width: s * 0.68,
          height: 3.6,
          rx: "1",
          fill: u === 2.5 ? "#18181b" : P,
          fillOpacity: u === 2.5 ? 0.9 : 0.25,
          stroke: P,
          strokeWidth: "1.2"
        }
      ),
      Array.from({ length: W }, (m, p) => B(p + 1, !0))
    ] }),
    d && /* @__PURE__ */ I(
      "text",
      {
        x: E,
        y: n + 18,
        textAnchor: "middle",
        fill: k,
        fontSize: "9.5",
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        fontWeight: "600",
        children: [
          Number(v.toFixed(2)),
          " KG"
        ]
      }
    )
  ] });
}, Pe = ({
  exercise: e,
  stackWeightKg: s,
  addonPlateKg: n = 0,
  primaryColor: y,
  secondaryColor: O,
  strokeColor: W = "#e2e8f0",
  showPrimaryMuscle: v,
  showSecondaryMuscle: u,
  pulsePrimary: i,
  pulseSecondary: x,
  showPullPath: d = !0,
  isPlaying: f,
  phase: _,
  className: E = ""
}) => {
  const M = Ee(e.id), k = r(null), P = r(null), B = r(null), m = r(null), p = r(null), F = r(null), R = r(null), z = r(null), ut = r(null), tt = r(null), J = r(null), K = r(null), nt = r(null), U = r(null), et = r(null), Q = r(null), w = r(null), L = r(null), G = r(null), T = r(null), H = r(null), D = r(null), Y = r(null), X = r(null), st = r(null), lt = r(null), A = r(null), rt = r(null), j = r(null), C = r(null), xt = r(null), it = r(null), at = r(null), pt = r(null), mt = r(null), gt = r(null), Ft = r(null), vt = r(null), Mt = r(null), ft = r(null), kt = r({}), At = r(_ === "bottom" ? 1 : 0), Et = r(0), $t = r(null), q = r(null), o = 3.6, h = 1.4, c = o + h, ct = 266, g = ct - Nt * c, a = 26, l = ($, S, Dt) => {
    $ && ($.setAttribute("x1", S.x.toFixed(1)), $.setAttribute("y1", S.y.toFixed(1)), $.setAttribute("x2", Dt.x.toFixed(1)), $.setAttribute("y2", Dt.y.toFixed(1)));
  }, ot = ($) => {
    if (M) {
      const S = ie(e.id, $), Dt = S.stackLift * a, Rt = g - Dt;
      l(D.current, S.leftShoulder, S.leftElbow), l(Y.current, S.leftElbow, S.leftWrist), l(lt.current, S.rightShoulder, S.rightElbow), l(A.current, S.rightElbow, S.rightWrist), X.current && (X.current.setAttribute("cx", S.leftElbow.x.toFixed(1)), X.current.setAttribute("cy", S.leftElbow.y.toFixed(1))), st.current && (st.current.setAttribute("cx", S.leftWrist.x.toFixed(1)), st.current.setAttribute("cy", S.leftWrist.y.toFixed(1))), rt.current && (rt.current.setAttribute("cx", S.rightElbow.x.toFixed(1)), rt.current.setAttribute("cy", S.rightElbow.y.toFixed(1))), j.current && (j.current.setAttribute("cx", S.rightWrist.x.toFixed(1)), j.current.setAttribute("cy", S.rightWrist.y.toFixed(1))), l(C.current, S.leftPulley, S.leftWrist), l(xt.current, S.rightPulley, S.rightWrist), pt.current && pt.current.setAttribute("transform", `translate(0, ${(-Dt).toFixed(2)})`), mt.current && mt.current.setAttribute("transform", `translate(0, ${(-Dt).toFixed(2)})`), it.current && it.current.setAttribute(
        "d",
        `M ${S.leftPulley.x} ${S.leftPulley.y} L ${S.leftPulley.x} 52 L 38 52 L 38 ${Rt.toFixed(1)}`
      ), at.current && at.current.setAttribute(
        "d",
        `M ${S.rightPulley.x} ${S.rightPulley.y} L ${S.rightPulley.x} 52 L 382 52 L 382 ${Rt.toFixed(1)}`
      );
      const Pt = (St, Wt) => {
        St && (St.setAttribute("fill", Wt ? "var(--primary-muscle)" : "var(--stroke)"), St.setAttribute("fill-opacity", Wt ? "0.95" : "0.35"));
      };
      Pt(gt.current, $ < 0.2), Pt(Ft.current, $ < 0.2), Pt(vt.current, $ > 0.8), Pt(Mt.current, $ > 0.8);
      for (const [St, Wt] of Object.entries(S.muscles)) {
        const Bt = kt.current[St];
        Bt && Wt && Bt.setAttribute("d", Wt);
      }
    } else {
      const S = de(e.id, $), Dt = S.stackLift * a;
      if (k.current && (k.current.setAttribute("cx", S.head.cx.toFixed(1)), k.current.setAttribute("cy", S.head.cy.toFixed(1)), k.current.setAttribute("rx", S.head.rx.toFixed(1)), k.current.setAttribute("ry", S.head.ry.toFixed(1)), k.current.setAttribute(
        "transform",
        S.head.rotDeg ? `rotate(${S.head.rotDeg.toFixed(1)} ${S.head.cx.toFixed(1)} ${S.head.cy.toFixed(1)})` : ""
      )), P.current && P.current.setAttribute("d", S.neckD), B.current && B.current.setAttribute("d", S.torsoBackD), m.current && m.current.setAttribute("d", S.torsoFrontD), l(p.current, S.hip, S.knee), l(F.current, S.knee, S.ankle), l(R.current, S.ankle, S.footToe), z.current && (z.current.setAttribute("cx", S.knee.x.toFixed(1)), z.current.setAttribute("cy", S.knee.y.toFixed(1))), l(ut.current, S.shoulder, S.elbow), l(tt.current, S.shoulder, S.elbow), l(J.current, S.elbow, S.wrist), l(K.current, S.elbow, S.wrist), nt.current && (nt.current.setAttribute("cx", S.shoulder.x.toFixed(1)), nt.current.setAttribute("cy", S.shoulder.y.toFixed(1))), U.current && (U.current.setAttribute("cx", S.elbow.x.toFixed(1)), U.current.setAttribute("cy", S.elbow.y.toFixed(1))), et.current && (et.current.setAttribute("cx", S.wrist.x.toFixed(1)), et.current.setAttribute("cy", S.wrist.y.toFixed(1))), Q.current && Q.current.setAttribute("d", S.pullPathD), L.current && (L.current.setAttribute("cx", S.peakAnchor.x.toFixed(1)), L.current.setAttribute("cy", S.peakAnchor.y.toFixed(1)), L.current.setAttribute("fill", $ < 0.2 ? "var(--primary-muscle)" : "var(--stroke)"), L.current.setAttribute("fill-opacity", $ < 0.2 ? "0.95" : "0.35")), w.current && (w.current.setAttribute("cx", S.stretchAnchor.x.toFixed(1)), w.current.setAttribute("cy", S.stretchAnchor.y.toFixed(1)), w.current.setAttribute("fill", $ > 0.8 ? "var(--primary-muscle)" : "var(--stroke)"), w.current.setAttribute("fill-opacity", $ > 0.8 ? "0.95" : "0.35")), H.current && H.current.setAttribute(
        "transform",
        `translate(0, ${(-Dt).toFixed(2)})`
      ), l(G.current, S.pulley, S.wrist), T.current) {
        const Rt = g - Dt;
        T.current.setAttribute(
          "d",
          `M ${S.pulley.x.toFixed(1)} ${S.pulley.y.toFixed(1)} L ${S.pulley.x.toFixed(1)} 48 L 67 48 L 67 ${Rt.toFixed(1)}`
        );
      }
      for (const [Rt, Pt] of Object.entries(S.muscles)) {
        const St = kt.current[Rt];
        St && Pt && St.setAttribute("d", Pt);
      }
    }
    ft.current && (ft.current.textContent = $ > 0.82 ? `STRETCH · ${e.phaseLabels.stretch.toUpperCase()}` : $ < 0.18 ? `PEAK · ${e.phaseLabels.peak.toUpperCase()}` : "PULL · CONSTANT TENSION");
  };
  Tt(() => {
    Et.current = 0, At.current = _ === "bottom" ? 1 : 0, ot(At.current);
  }, [e.id]), Tt(() => {
    ot(At.current);
    const $ = 2800, S = (Dt) => {
      const Rt = $t.current !== null ? Math.min(50, Dt - $t.current) : 16;
      if ($t.current = Dt, _ === "auto") {
        if (f) {
          Et.current += Rt;
          const Wt = It(Et.current / $);
          At.current += (Wt - At.current) * Math.min(1, Rt * 0.025), ot(At.current), q.current = requestAnimationFrame(S);
        }
        return;
      }
      const Pt = _ === "bottom" ? 1 : 0, St = Pt - At.current;
      Math.abs(St) > 15e-4 ? (At.current += St * Math.min(1, Rt * 0.015), ot(At.current), q.current = requestAnimationFrame(S)) : (At.current = Pt, ot(Pt));
    };
    return $t.current = null, (_ !== "auto" || f) && (q.current = requestAnimationFrame(S)), () => {
      q.current !== null && cancelAnimationFrame(q.current), $t.current = null;
    };
  }, [e.id, f, _, s, n]);
  const bt = Math.max(0.5, s + n), ht = pe(bt), Z = re(ht), b = oe[Z].stroke, wt = {
    "--primary-muscle": y,
    "--secondary-muscle": O,
    "--stroke": W
  };
  if (M) {
    const $ = ie(e.id, At.current);
    return /* @__PURE__ */ t("div", { className: `relative w-full ${E}`, children: /* @__PURE__ */ I(
      "svg",
      {
        viewBox: "0 0 420 300",
        className: "w-full h-auto select-none",
        style: wt,
        role: "img",
        "aria-label": `${e.name} front-view cable animation`,
        children: [
          /* @__PURE__ */ I("g", { opacity: "0.72", children: [
            /* @__PURE__ */ I(
              "text",
              {
                ref: ft,
                x: "16",
                y: "22",
                fill: "var(--stroke)",
                fontSize: "10",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                letterSpacing: "0.06em",
                children: [
                  "PEAK · ",
                  e.phaseLabels.peak.toUpperCase()
                ]
              }
            ),
            /* @__PURE__ */ t(
              "text",
              {
                x: "404",
                y: "22",
                textAnchor: "end",
                fill: "var(--stroke)",
                opacity: "0.55",
                fontSize: "9.5",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                children: $.cueTag
              }
            )
          ] }),
          /* @__PURE__ */ I(
            "g",
            {
              id: "layer-bar-path",
              "data-layer": "pull-path",
              opacity: d ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: [
                /* @__PURE__ */ t(
                  "path",
                  {
                    d: $.leftPathD,
                    fill: "none",
                    stroke: "var(--stroke)",
                    strokeOpacity: "0.3",
                    strokeWidth: "1.5",
                    strokeDasharray: "4 4"
                  }
                ),
                /* @__PURE__ */ t(
                  "path",
                  {
                    d: $.rightPathD,
                    fill: "none",
                    stroke: "var(--stroke)",
                    strokeOpacity: "0.3",
                    strokeWidth: "1.5",
                    strokeDasharray: "4 4"
                  }
                ),
                /* @__PURE__ */ t("circle", { ref: vt, cx: $.leftStretch.x, cy: $.leftStretch.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.35" }),
                /* @__PURE__ */ t("circle", { ref: Mt, cx: $.rightStretch.x, cy: $.rightStretch.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.35" }),
                /* @__PURE__ */ t("circle", { ref: gt, cx: $.leftPeak.x, cy: $.leftPeak.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.35" }),
                /* @__PURE__ */ t("circle", { ref: Ft, cx: $.rightPeak.x, cy: $.rightPeak.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.35" })
              ]
            }
          ),
          /* @__PURE__ */ I("g", { id: "layer-equipment", "data-layer": "equipment", children: [
            /* @__PURE__ */ t(
              Xt,
              {
                x: 20,
                width: 36,
                baseY: ct,
                plateH: o,
                plateGap: h,
                clampedPlates: ht,
                totalDisplayKg: bt,
                addonPlateKg: n,
                pinSide: "left",
                activeGroupRef: pt
              }
            ),
            /* @__PURE__ */ t(
              Xt,
              {
                x: 364,
                width: 36,
                baseY: ct,
                plateH: o,
                plateGap: h,
                clampedPlates: ht,
                totalDisplayKg: bt,
                addonPlateKg: n,
                pinSide: "right",
                activeGroupRef: mt
              }
            ),
            /* @__PURE__ */ t(
              "path",
              {
                ref: it,
                d: `M ${$.leftPulley.x} ${$.leftPulley.y} L ${$.leftPulley.x} 52 L 38 52 L 38 ${g}`,
                fill: "none",
                stroke: "var(--stroke)",
                strokeOpacity: "0.38",
                strokeWidth: "1.4",
                strokeLinejoin: "round"
              }
            ),
            /* @__PURE__ */ t(
              "path",
              {
                ref: at,
                d: `M ${$.rightPulley.x} ${$.rightPulley.y} L ${$.rightPulley.x} 52 L 382 52 L 382 ${g}`,
                fill: "none",
                stroke: "var(--stroke)",
                strokeOpacity: "0.38",
                strokeWidth: "1.4",
                strokeLinejoin: "round"
              }
            ),
            /* @__PURE__ */ t(
              "line",
              {
                ref: C,
                x1: $.leftPulley.x,
                y1: $.leftPulley.y,
                x2: $.leftWrist.x,
                y2: $.leftWrist.y,
                stroke: "var(--stroke)",
                strokeOpacity: "0.65",
                strokeWidth: "1.7",
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ t(
              "line",
              {
                ref: xt,
                x1: $.rightPulley.x,
                y1: $.rightPulley.y,
                x2: $.rightWrist.x,
                y2: $.rightWrist.y,
                stroke: "var(--stroke)",
                strokeOpacity: "0.65",
                strokeWidth: "1.7",
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ t("circle", { cx: $.leftPulley.x, cy: $.leftPulley.y, r: "7", fill: "#020617", stroke: "var(--stroke)", strokeWidth: "2" }),
            /* @__PURE__ */ t("circle", { cx: $.leftPulley.x, cy: $.leftPulley.y, r: "2.1", fill: b }),
            /* @__PURE__ */ t("circle", { cx: $.rightPulley.x, cy: $.rightPulley.y, r: "7", fill: "#020617", stroke: "var(--stroke)", strokeWidth: "2" }),
            /* @__PURE__ */ t("circle", { cx: $.rightPulley.x, cy: $.rightPulley.y, r: "2.1", fill: b })
          ] }),
          /* @__PURE__ */ I(
            "g",
            {
              id: "layer-outline",
              "data-layer": "outline",
              fill: "none",
              stroke: "var(--stroke)",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                /* @__PURE__ */ t("line", { x1: "158", y1: "270", x2: "262", y2: "270", strokeOpacity: "0.2", strokeWidth: "1.5" }),
                /* @__PURE__ */ t("ellipse", { cx: "210", cy: "78", rx: "12", ry: "13.5", strokeWidth: "2.2" }),
                /* @__PURE__ */ t("line", { x1: "204", y1: "91", x2: "202", y2: "104", strokeWidth: "2" }),
                /* @__PURE__ */ t("line", { x1: "216", y1: "91", x2: "218", y2: "104", strokeWidth: "2" }),
                /* @__PURE__ */ t("path", { d: "M 176 112 Q 210 102 244 112", strokeWidth: "2.2" }),
                /* @__PURE__ */ t("path", { d: "M 178 116 C 182 142, 188 158, 190 176 L 230 176 C 232 158, 238 142, 242 116", strokeWidth: "2.2" }),
                /* @__PURE__ */ t("path", { d: "M 193 176 L 188 224 L 185 268 L 176 268", strokeWidth: "2.2", strokeOpacity: "0.82" }),
                /* @__PURE__ */ t("path", { d: "M 227 176 L 232 224 L 235 268 L 244 268", strokeWidth: "2.2", strokeOpacity: "0.82" }),
                /* @__PURE__ */ t("line", { ref: D, x1: $.leftShoulder.x, y1: $.leftShoulder.y, x2: $.leftElbow.x, y2: $.leftElbow.y, strokeWidth: "2.4" }),
                /* @__PURE__ */ t("line", { ref: Y, x1: $.leftElbow.x, y1: $.leftElbow.y, x2: $.leftWrist.x, y2: $.leftWrist.y, strokeWidth: "2.3" }),
                /* @__PURE__ */ t("line", { ref: lt, x1: $.rightShoulder.x, y1: $.rightShoulder.y, x2: $.rightElbow.x, y2: $.rightElbow.y, strokeWidth: "2.4" }),
                /* @__PURE__ */ t("line", { ref: A, x1: $.rightElbow.x, y1: $.rightElbow.y, x2: $.rightWrist.x, y2: $.rightWrist.y, strokeWidth: "2.3" }),
                /* @__PURE__ */ t("circle", { cx: $.leftShoulder.x, cy: $.leftShoulder.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.38", strokeWidth: "1.2" }),
                /* @__PURE__ */ t("circle", { cx: $.rightShoulder.x, cy: $.rightShoulder.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.38", strokeWidth: "1.2" }),
                /* @__PURE__ */ t("circle", { ref: X, cx: $.leftElbow.x, cy: $.leftElbow.y, r: "3", fill: "#020617", strokeWidth: "2" }),
                /* @__PURE__ */ t("circle", { ref: rt, cx: $.rightElbow.x, cy: $.rightElbow.y, r: "3", fill: "#020617", strokeWidth: "2" }),
                /* @__PURE__ */ t("circle", { ref: st, cx: $.leftWrist.x, cy: $.leftWrist.y, r: "4.5", fill: "#020617", stroke: b, strokeWidth: "2.1" }),
                /* @__PURE__ */ t("circle", { ref: j, cx: $.rightWrist.x, cy: $.rightWrist.y, r: "4.5", fill: "#020617", stroke: b, strokeWidth: "2.1" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            "g",
            {
              id: "layer-secondary-muscle",
              "data-layer": "secondary-muscle",
              opacity: u ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: e.secondaryMuscles.map((S) => /* @__PURE__ */ t(
                "path",
                {
                  ref: (Dt) => {
                    kt.current[S] = Dt;
                  },
                  d: $.muscles[S] || "",
                  fill: "var(--secondary-muscle)",
                  fillOpacity: x ? void 0 : 0.6,
                  stroke: "var(--secondary-muscle)",
                  strokeWidth: "1.35",
                  strokeOpacity: "0.95",
                  className: x ? "muscle-pulse-secondary" : void 0
                },
                `${e.id}-sec-${S}`
              ))
            }
          ),
          /* @__PURE__ */ t(
            "g",
            {
              id: "layer-primary-muscle",
              "data-layer": "primary-muscle",
              opacity: v ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: e.primaryMuscles.map((S) => /* @__PURE__ */ t(
                "path",
                {
                  ref: (Dt) => {
                    kt.current[S] = Dt;
                  },
                  d: $.muscles[S] || "",
                  fill: "var(--primary-muscle)",
                  fillOpacity: i ? void 0 : 0.8,
                  stroke: "var(--primary-muscle)",
                  strokeWidth: "1.6",
                  strokeOpacity: "1",
                  className: i ? "muscle-pulse-primary" : void 0
                },
                `${e.id}-pri-${S}`
              ))
            }
          )
        ]
      }
    ) });
  }
  const N = de(e.id, At.current);
  return /* @__PURE__ */ t("div", { className: `relative w-full ${E}`, children: /* @__PURE__ */ I(
    "svg",
    {
      viewBox: "0 0 420 300",
      className: "w-full h-auto select-none",
      style: wt,
      role: "img",
      "aria-label": `${e.name} minimalist cable animation`,
      children: [
        /* @__PURE__ */ I("g", { opacity: "0.72", children: [
          /* @__PURE__ */ I(
            "text",
            {
              ref: ft,
              x: "16",
              y: "22",
              fill: "var(--stroke)",
              fontSize: "10",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              letterSpacing: "0.06em",
              children: [
                "PEAK · ",
                e.phaseLabels.peak.toUpperCase()
              ]
            }
          ),
          /* @__PURE__ */ t(
            "text",
            {
              x: "404",
              y: "22",
              textAnchor: "end",
              fill: "var(--stroke)",
              opacity: "0.55",
              fontSize: "9.5",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              children: N.cueTag
            }
          )
        ] }),
        /* @__PURE__ */ I(
          "g",
          {
            id: "layer-bar-path",
            "data-layer": "pull-path",
            opacity: d ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: [
              /* @__PURE__ */ t(
                "path",
                {
                  ref: Q,
                  d: N.pullPathD,
                  fill: "none",
                  stroke: "var(--stroke)",
                  strokeOpacity: "0.3",
                  strokeWidth: "1.5",
                  strokeDasharray: "4 4"
                }
              ),
              /* @__PURE__ */ t("circle", { ref: L, cx: N.peakAnchor.x, cy: N.peakAnchor.y, r: "3.2", fill: "var(--stroke)", fillOpacity: "0.35" }),
              /* @__PURE__ */ t("circle", { ref: w, cx: N.stretchAnchor.x, cy: N.stretchAnchor.y, r: "3.2", fill: "var(--stroke)", fillOpacity: "0.35" })
            ]
          }
        ),
        /* @__PURE__ */ I("g", { id: "layer-equipment", "data-layer": "equipment", children: [
          /* @__PURE__ */ t(
            Xt,
            {
              x: 42,
              width: 50,
              baseY: ct,
              plateH: o,
              plateGap: h,
              clampedPlates: ht,
              totalDisplayKg: bt,
              addonPlateKg: n,
              pinSide: "left",
              activeGroupRef: H
            }
          ),
          /* @__PURE__ */ t(
            "path",
            {
              ref: T,
              d: `M ${N.pulley.x} ${N.pulley.y} L ${N.pulley.x} 48 L 67 48 L 67 ${g}`,
              fill: "none",
              stroke: "var(--stroke)",
              strokeOpacity: "0.4",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }
          ),
          /* @__PURE__ */ t(
            "line",
            {
              ref: G,
              x1: N.pulley.x,
              y1: N.pulley.y,
              x2: N.wrist.x,
              y2: N.wrist.y,
              stroke: "var(--stroke)",
              strokeOpacity: "0.65",
              strokeWidth: "1.7",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ t("circle", { cx: N.pulley.x, cy: N.pulley.y, r: "7.5", fill: "#020617", stroke: "var(--stroke)", strokeWidth: "2" }),
          /* @__PURE__ */ t("circle", { cx: N.pulley.x, cy: N.pulley.y, r: "2.2", fill: b })
        ] }),
        /* @__PURE__ */ I(
          "g",
          {
            id: "layer-outline",
            "data-layer": "outline",
            fill: "none",
            stroke: "var(--stroke)",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
              /* @__PURE__ */ t("line", { x1: "210", y1: "270", x2: "330", y2: "270", strokeOpacity: "0.2", strokeWidth: "1.5" }),
              /* @__PURE__ */ t("ellipse", { ref: k, cx: N.head.cx, cy: N.head.cy, rx: N.head.rx, ry: N.head.ry, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("path", { ref: P, d: N.neckD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("path", { ref: B, d: N.torsoBackD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("path", { ref: m, d: N.torsoFrontD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("line", { ref: p, x1: N.hip.x, y1: N.hip.y, x2: N.knee.x, y2: N.knee.y, strokeWidth: "2.3", strokeOpacity: "0.86" }),
              /* @__PURE__ */ t("line", { ref: F, x1: N.knee.x, y1: N.knee.y, x2: N.ankle.x, y2: N.ankle.y, strokeWidth: "2.2", strokeOpacity: "0.82" }),
              /* @__PURE__ */ t("line", { ref: R, x1: N.ankle.x, y1: N.ankle.y, x2: N.footToe.x, y2: N.footToe.y, strokeWidth: "2.2", strokeOpacity: "0.72" }),
              /* @__PURE__ */ t("circle", { ref: z, cx: N.knee.x, cy: N.knee.y, r: "2.5", fill: "#020617", strokeWidth: "1.8" }),
              /* @__PURE__ */ t("line", { ref: ut, x1: N.shoulder.x, y1: N.shoulder.y, x2: N.elbow.x, y2: N.elbow.y, strokeWidth: "7", strokeOpacity: "0.14" }),
              /* @__PURE__ */ t("line", { ref: tt, x1: N.shoulder.x, y1: N.shoulder.y, x2: N.elbow.x, y2: N.elbow.y, strokeWidth: "2.4" }),
              /* @__PURE__ */ t("line", { ref: J, x1: N.elbow.x, y1: N.elbow.y, x2: N.wrist.x, y2: N.wrist.y, strokeWidth: "6", strokeOpacity: "0.14" }),
              /* @__PURE__ */ t("line", { ref: K, x1: N.elbow.x, y1: N.elbow.y, x2: N.wrist.x, y2: N.wrist.y, strokeWidth: "2.3" }),
              /* @__PURE__ */ t("circle", { ref: nt, cx: N.shoulder.x, cy: N.shoulder.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.38", strokeWidth: "1.2" }),
              /* @__PURE__ */ t("circle", { ref: U, cx: N.elbow.x, cy: N.elbow.y, r: "3.2", fill: "#020617", strokeWidth: "2" }),
              /* @__PURE__ */ t("circle", { ref: et, cx: N.wrist.x, cy: N.wrist.y, r: "4.8", fill: "#020617", stroke: b, strokeWidth: "2.2" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "g",
          {
            id: "layer-secondary-muscle",
            "data-layer": "secondary-muscle",
            opacity: u ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: e.secondaryMuscles.map(($) => /* @__PURE__ */ t(
              "path",
              {
                ref: (S) => {
                  kt.current[$] = S;
                },
                d: N.muscles[$] || "",
                fill: "var(--secondary-muscle)",
                fillOpacity: x ? void 0 : 0.6,
                stroke: "var(--secondary-muscle)",
                strokeWidth: "1.35",
                strokeOpacity: "0.95",
                className: x ? "muscle-pulse-secondary" : void 0
              },
              `${e.id}-sec-${$}`
            ))
          }
        ),
        /* @__PURE__ */ t(
          "g",
          {
            id: "layer-primary-muscle",
            "data-layer": "primary-muscle",
            opacity: v ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: e.primaryMuscles.map(($) => /* @__PURE__ */ t(
              "path",
              {
                ref: (S) => {
                  kt.current[$] = S;
                },
                d: N.muscles[$] || "",
                fill: "var(--primary-muscle)",
                fillOpacity: i ? void 0 : 0.8,
                stroke: "var(--primary-muscle)",
                strokeWidth: "1.6",
                strokeOpacity: "1",
                className: i ? "muscle-pulse-primary" : void 0
              },
              `${e.id}-pri-${$}`
            ))
          }
        )
      ]
    }
  ) });
};
function Lt(e, s, n) {
  return { x: s + e.z, y: n + e.y };
}
function Qt(e, s, n, y, O) {
  const W = s.x - e.x, v = s.y - e.y, u = s.z - e.z, i = Math.hypot(W, v, u) || 1, x = n + y - 0.4, d = Math.abs(n - y) + 0.4, f = Math.max(d, Math.min(x, i)), _ = W / i, E = v / i, M = u / i, k = O.x * _ + O.y * E + O.z * M;
  let P = O.x - k * _, B = O.y - k * E, m = O.z - k * M;
  const p = Math.hypot(P, B, m) || 1;
  P /= p, B /= p, m /= p;
  const F = Math.max(
    -1,
    Math.min(1, (n * n + f * f - y * y) / (2 * n * f))
  ), R = n * F, z = n * Math.sqrt(Math.max(0, 1 - F * F)), ut = {
    x: e.x + _ * R + P * z,
    y: e.y + E * R + B * z,
    z: e.z + M * R + m * z
  }, tt = i > x ? {
    x: e.x + _ * x,
    y: e.y + E * x,
    z: e.z + M * x
  } : s;
  return { elbow: ut, wrist: tt };
}
function Vt(e, s, n, y) {
  const O = 1 - y;
  return {
    x: O * O * e.x + 2 * O * y * s.x + y * y * n.x,
    y: O * O * e.y + 2 * O * y * s.y + y * y * n.y,
    z: O * O * e.z + 2 * O * y * s.z + y * y * n.z
  };
}
const Kt = ({ kg: e }) => {
  const s = Math.max(2.5, Math.min(50, e)), n = 14.5 + Math.min(1, (s - 2.5) / 37.5) * 9.5, y = s <= 12.5 ? "#22c55e" : s <= 25 ? "#eab308" : "#ef4444", O = (W) => Array.from({ length: 6 }, (v, u) => {
    const i = u * Math.PI / 3 - Math.PI / 6;
    return `${(Math.cos(i) * W).toFixed(1)},${(Math.sin(i) * W).toFixed(1)}`;
  }).join(" ");
  return /* @__PURE__ */ I("g", { children: [
    /* @__PURE__ */ t(
      "polygon",
      {
        points: O(n + 1.8),
        fill: "#020617",
        stroke: "#020617",
        strokeWidth: "1.6",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ t(
      "polygon",
      {
        points: O(n),
        fill: "#111827",
        stroke: "#64748b",
        strokeWidth: "2",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ t(
      "polygon",
      {
        points: O(n * 0.76),
        fill: "none",
        stroke: "#334155",
        strokeWidth: "1.2",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ t(
      "circle",
      {
        cx: "0",
        cy: "0",
        r: n * 0.56,
        fill: "none",
        stroke: y,
        strokeOpacity: "0.85",
        strokeWidth: "1.8"
      }
    ),
    /* @__PURE__ */ t(
      "circle",
      {
        cx: "0",
        cy: "0",
        r: Math.max(4, n * 0.27),
        fill: "#020617",
        stroke: "#94a3b8",
        strokeWidth: "1.6"
      }
    )
  ] });
}, ue = ({ kg: e }) => {
  const s = Math.max(2.5, Math.min(50, e)), n = 0.86 + Math.min(1, (s - 2.5) / 37.5) * 0.56, y = 11 * n, O = 24 * n, W = 11.5, v = s <= 12.5 ? "#22c55e" : s <= 25 ? "#eab308" : "#ef4444";
  return /* @__PURE__ */ I("g", { children: [
    /* @__PURE__ */ t(
      "line",
      {
        x1: -(W + y * 0.5),
        y1: "0",
        x2: W + y * 0.5,
        y2: "0",
        stroke: "#94a3b8",
        strokeWidth: "4.6",
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ t(
      "line",
      {
        x1: "-6",
        y1: "0",
        x2: "6",
        y2: "0",
        stroke: "#475569",
        strokeWidth: "4.6",
        strokeDasharray: "1.5 1.5"
      }
    ),
    /* @__PURE__ */ I("g", { transform: `translate(${-(W + y / 2)}, 0)`, children: [
      /* @__PURE__ */ t(
        "rect",
        {
          x: -y / 2,
          y: -O / 2,
          width: y,
          height: O,
          rx: "2.8",
          fill: "#111827",
          stroke: "#64748b",
          strokeWidth: "1.8"
        }
      ),
      /* @__PURE__ */ t(
        "line",
        {
          x1: y / 2 - 1.8,
          y1: -O / 2 + 3,
          x2: y / 2 - 1.8,
          y2: O / 2 - 3,
          stroke: v,
          strokeOpacity: "0.86",
          strokeWidth: "1.8",
          strokeLinecap: "round"
        }
      )
    ] }),
    /* @__PURE__ */ I("g", { transform: `translate(${W + y / 2}, 0)`, children: [
      /* @__PURE__ */ t(
        "rect",
        {
          x: -y / 2,
          y: -O / 2,
          width: y,
          height: O,
          rx: "2.8",
          fill: "#111827",
          stroke: "#64748b",
          strokeWidth: "1.8"
        }
      ),
      /* @__PURE__ */ t(
        "line",
        {
          x1: -y / 2 + 1.8,
          y1: -O / 2 + 3,
          x2: -y / 2 + 1.8,
          y2: O / 2 - 3,
          stroke: v,
          strokeOpacity: "0.86",
          strokeWidth: "1.8",
          strokeLinecap: "round"
        }
      )
    ] }),
    /* @__PURE__ */ t(
      "rect",
      {
        x: "-5.4",
        y: "-4.6",
        width: "10.8",
        height: "9.2",
        rx: "3.4",
        fill: "#020617",
        stroke: "var(--stroke)",
        strokeWidth: "1.8"
      }
    )
  ] });
};
function ye(e, s) {
  const n = 1 - s;
  if (e === "seated_dumbbell_shoulder_press") {
    const d = { x: -26, y: -36, z: 0 }, f = { x: -58, y: -58, z: 16 }, _ = { x: -52, y: -88, z: 12 }, E = { x: -18, y: -112, z: 0 }, M = Qt(d, Vt(E, _, f, s), 40, 40, {
      x: -0.82,
      y: 1,
      z: 0.42
    }), k = Lt(d, 204, 168), P = Lt(M.elbow, 204, 168), B = Lt(M.wrist, 204, 168), m = Lt(f, 204, 168), p = Lt(_, 204, 168), F = Lt(E, 204, 168);
    return {
      head: { cx: 206, cy: 100, rx: 12, ry: 13.5, rotDeg: 0 },
      neckD: "M 205 113 L 204 128",
      torsoBackD: "M 196 132 L 200 202",
      torsoFrontD: "M 214 132 C 221 152, 220 176, 216 202",
      datum1: { x1: 191, y1: 128, x2: 195, y2: 200 },
      datum2: { x1: 198, y1: 208, x2: 262, y2: 208 },
      floorLine: { x1: 168, y1: 268, x2: 310, y2: 268 },
      hip: { x: 208, y: 202 },
      knee: { x: 262, y: 202 },
      ankle: { x: 266, y: 266 },
      footToe: { x: 288, y: 266 },
      shoulder: k,
      elbow: P,
      wrist: B,
      dumbbellStyle: "hex_end",
      tiltDeg: yt(0, 5, s),
      pathD: `M ${m.x.toFixed(1)} ${m.y.toFixed(1)} Q ${p.x.toFixed(1)} ${p.y.toFixed(1)} ${F.x.toFixed(1)} ${F.y.toFixed(1)}`,
      bottomAnchor: m,
      topAnchor: F,
      muscles: {
        anterior_delts: V(k.x + 2, k.y - 2, 12 + n * 1.4, 9.5, -0.15),
        triceps: dt(k, P, 1, 7.5 + n * 1.2, 0.14, 0.86, 2.2),
        upper_back: V(k.x - 9, k.y + 9, 8.5, 13, 0.15)
      },
      cueTag: "SCAPULAR PLANE · VERTICAL FOREARM"
    };
  }
  if (e === "incline_dumbbell_press") {
    const d = { x: -26, y: 0, z: 0 }, f = { x: -60, y: -22, z: 24 }, _ = { x: -52, y: -56, z: 18 }, E = { x: -18, y: -86, z: 4 }, M = Qt(d, Vt(E, _, f, s), 46, 44, {
      x: -0.78,
      y: 1,
      z: 0.45
    }), k = Lt(d, 166, 172), P = Lt(M.elbow, 166, 172), B = Lt(M.wrist, 166, 172), m = Lt(f, 166, 172), p = Lt(_, 166, 172), F = Lt(E, 166, 172);
    return {
      head: { cx: 136, cy: 138, rx: 14, ry: 13, rotDeg: 28 },
      neckD: "M 146 149 Q 152 158 156 165",
      torsoBackD: "M 156 165 C 166 181, 184 195, 208 209 C 228 221, 246 229, 266 229",
      torsoFrontD: "M 164 155 C 184 159, 204 173, 224 189 C 242 203, 256 209, 272 215",
      datum1: { x1: 150, y1: 171, x2: 186, y2: 196 },
      datum2: { x1: 244, y1: 235, x2: 286, y2: 235 },
      floorLine: { x1: 286, y1: 268, x2: 372, y2: 268 },
      hip: { x: 268, y: 222 },
      knee: { x: 318, y: 224 },
      ankle: { x: 332, y: 266 },
      footToe: { x: 350, y: 266 },
      shoulder: k,
      elbow: P,
      wrist: B,
      dumbbellStyle: "hex_end",
      tiltDeg: yt(0, 8, s),
      pathD: `M ${m.x.toFixed(1)} ${m.y.toFixed(1)} Q ${p.x.toFixed(1)} ${p.y.toFixed(1)} ${F.x.toFixed(1)} ${F.y.toFixed(1)}`,
      bottomAnchor: m,
      topAnchor: F,
      muscles: {
        upper_pectorals: V(188, 168 - s * 1.2, 20 + n * 1.4, 10.5, 0.52),
        anterior_delts: V(k.x + 2, k.y - 6, 11, 8, 0.22),
        triceps: dt(k, P, 1, 8 + n * 1.2, 0.16, 0.84, 2.4)
      },
      cueTag: "30° INCLINE · DEEP UPPER-PEC STRETCH"
    };
  }
  if (e === "flat_dumbbell_press") {
    const d = { x: -26, y: 0, z: 0 }, f = { x: -64, y: -32, z: 32 }, _ = { x: -54, y: -68, z: 22 }, E = { x: -18, y: -102, z: 2 }, M = Qt(d, Vt(E, _, f, s), 55, 52, {
      x: -0.78,
      y: 1,
      z: 0.45
    }), k = Lt(d, 158, 213), P = Lt(M.elbow, 158, 213), B = Lt(M.wrist, 158, 213), m = Lt(f, 158, 213), p = Lt(_, 158, 213), F = Lt(E, 158, 213);
    return {
      head: { cx: 110, cy: 206, rx: 16, ry: 13.5, rotDeg: 0 },
      neckD: "M 125 211 Q 134 214 142 215",
      torsoBackD: "M 142 215 C 154 222, 168 223, 184 219 C 206 214, 228 214, 250 221 C 266 225, 282 224, 296 217",
      torsoFrontD: "M 144 201 C 158 189, 182 181, 206 183 C 228 185, 248 195, 272 196 C 284 196, 294 201, 304 207",
      datum1: { x1: 142, y1: 224, x2: 176, y2: 224 },
      datum2: { x1: 252, y1: 224, x2: 296, y2: 224 },
      floorLine: { x1: 315, y1: 260, x2: 388, y2: 260 },
      hip: { x: 300, y: 212 },
      knee: { x: 346, y: 218 },
      ankle: { x: 358, y: 258 },
      footToe: { x: 376, y: 258 },
      shoulder: k,
      elbow: P,
      wrist: B,
      dumbbellStyle: "hex_end",
      tiltDeg: yt(0, 6, s),
      pathD: `M ${m.x.toFixed(1)} ${m.y.toFixed(1)} Q ${p.x.toFixed(1)} ${p.y.toFixed(1)} ${F.x.toFixed(1)} ${F.y.toFixed(1)}`,
      bottomAnchor: m,
      topAnchor: F,
      muscles: {
        pectorals: V(192, 194 - s * 1.5, 23 + n * 1.5, 12.5, -0.1),
        anterior_delts: V(k.x + 3, k.y - 6, 11, 7.5, -0.2),
        triceps: dt(k, P, 1, 8.5, 0.18, 0.84, 2.5)
      },
      cueTag: "SCAPULAE PINNED · DEEP PEC STRETCH"
    };
  }
  if (e === "dumbbell_bicep_curl" || e === "dumbbell_hammer_curl") {
    const i = e === "dumbbell_hammer_curl", x = { x: 198, y: 108 }, d = { x: 201, y: 154 }, f = 46, _ = yt(-0.98, 1.38, s), E = {
      x: d.x + Math.cos(_) * f,
      y: d.y + Math.sin(_) * f
    }, M = {
      x: d.x + Math.cos(-0.98) * f,
      y: d.y + Math.sin(-0.98) * f
    }, k = {
      x: d.x + Math.cos(1.38) * f,
      y: d.y + Math.sin(1.38) * f
    };
    return {
      head: { cx: 204, cy: 82, rx: 12.5, ry: 13.5, rotDeg: 0 },
      neckD: "M 200 95 L 198 108",
      torsoBackD: "M 192 108 C 188 128, 189 148, 192 168",
      torsoFrontD: "M 206 110 C 213 128, 211 148, 206 168",
      datum1: { x1: 198, y1: 108, x2: 198, y2: 168 },
      datum2: { x1: 198, y1: 108, x2: 198, y2: 168 },
      floorLine: { x1: 148, y1: 270, x2: 274, y2: 270 },
      hip: { x: 198, y: 168 },
      knee: { x: 201, y: 218 },
      ankle: { x: 198, y: 268 },
      footToe: { x: 222, y: 268 },
      shoulder: x,
      elbow: d,
      wrist: E,
      dumbbellStyle: i ? "neutral_bar" : "hex_end",
      // For Hammer Curl, the full-length dumbbell stays perpendicular to the forearm!
      tiltDeg: i ? _ * 180 / Math.PI + 90 : 0,
      pathD: `M ${M.x.toFixed(1)} ${M.y.toFixed(1)} A ${f} ${f} 0 0 1 ${k.x.toFixed(1)} ${k.y.toFixed(1)}`,
      bottomAnchor: k,
      topAnchor: M,
      muscles: {
        biceps: dt(x, d, -1, 10 + n * 2.4, 0.16, 0.84, 2.5),
        forearms: dt(d, E, -1, i ? 9 + n * 1.5 : 7.2, 0.12, 0.74, 2.2),
        anterior_delts: V(x.x + 2, x.y, 9.5, 8, 0.1)
      },
      cueTag: i ? "NEUTRAL GRIP · FIXED ELBOW" : "SUPINATED · FIXED ELBOW"
    };
  }
  if (e === "incline_dumbbell_curl") {
    const i = { x: 176, y: 146 }, x = { x: 174, y: 192 }, d = 44, f = yt(-0.74, 1.54, s), _ = {
      x: x.x + Math.cos(f) * d,
      y: x.y + Math.sin(f) * d
    }, E = {
      x: x.x + Math.cos(-0.74) * d,
      y: x.y + Math.sin(-0.74) * d
    }, M = {
      x: x.x + Math.cos(1.54) * d,
      y: x.y + Math.sin(1.54) * d
    };
    return {
      head: { cx: 150, cy: 112, rx: 12.5, ry: 13, rotDeg: 26 },
      neckD: "M 159 123 L 168 138",
      torsoBackD: "M 168 138 L 214 202",
      torsoFrontD: "M 182 134 C 200 156, 214 178, 228 198",
      datum1: { x1: 160, y1: 142, x2: 206, y2: 206 },
      datum2: { x1: 210, y1: 208, x2: 272, y2: 208 },
      floorLine: { x1: 254, y1: 268, x2: 344, y2: 268 },
      hip: { x: 222, y: 202 },
      knee: { x: 278, y: 204 },
      ankle: { x: 288, y: 266 },
      footToe: { x: 310, y: 266 },
      shoulder: i,
      elbow: x,
      wrist: _,
      dumbbellStyle: "hex_end",
      tiltDeg: 0,
      pathD: `M ${E.x.toFixed(1)} ${E.y.toFixed(1)} A ${d} ${d} 0 0 1 ${M.x.toFixed(1)} ${M.y.toFixed(1)}`,
      bottomAnchor: M,
      topAnchor: E,
      muscles: {
        biceps: dt(i, x, -1, 10.5 + n * 2.4, 0.14, 0.84, 2.6),
        forearms: dt(x, _, -1, 7.2, 0.12, 0.72, 2.2)
      },
      cueTag: "HUMERUS BEHIND TORSO · LONG-HEAD STRETCH"
    };
  }
  if (e === "overhead_db_tricep_ext") {
    const i = { x: 204, y: 136 }, x = { x: 206, y: 92 }, d = 42, f = yt(-1.54, -3.72, s), _ = {
      x: x.x + Math.cos(f) * d,
      y: x.y + Math.sin(f) * d
    }, E = {
      x: x.x + Math.cos(-1.54) * d,
      y: x.y + Math.sin(-1.54) * d
    }, M = {
      x: x.x + Math.cos(-3.72) * d,
      y: x.y + Math.sin(-3.72) * d
    };
    return {
      head: { cx: 210, cy: 108, rx: 12, ry: 13.5, rotDeg: 6 },
      neckD: "M 207 121 L 204 134",
      torsoBackD: "M 196 136 L 200 204",
      torsoFrontD: "M 214 136 C 221 156, 220 180, 216 204",
      datum1: { x1: 191, y1: 132, x2: 195, y2: 202 },
      datum2: { x1: 198, y1: 210, x2: 262, y2: 210 },
      floorLine: { x1: 168, y1: 268, x2: 310, y2: 268 },
      hip: { x: 208, y: 204 },
      knee: { x: 262, y: 204 },
      ankle: { x: 266, y: 266 },
      footToe: { x: 288, y: 266 },
      shoulder: i,
      elbow: x,
      wrist: _,
      dumbbellStyle: "neutral_bar",
      tiltDeg: f * 180 / Math.PI,
      pathD: `M ${M.x.toFixed(1)} ${M.y.toFixed(1)} A ${d} ${d} 0 0 1 ${E.x.toFixed(1)} ${E.y.toFixed(1)}`,
      bottomAnchor: M,
      topAnchor: E,
      muscles: {
        triceps: dt(i, x, -1, 9.5 + n * 2, 0.14, 0.86, 2.4),
        anterior_delts: V(i.x + 2, i.y, 10, 8, 0)
      },
      cueTag: "FIXED OVERHEAD ELBOW · LONG-HEAD STRETCH"
    };
  }
  if (e === "dumbbell_tricep_kickback") {
    const i = { x: 236, y: 142 }, x = { x: 194, y: 146 }, d = 44, f = yt(3.21, 1.57, s), _ = {
      x: x.x + Math.cos(f) * d,
      y: x.y + Math.sin(f) * d
    }, E = {
      x: x.x + Math.cos(3.21) * d,
      y: x.y + Math.sin(3.21) * d
    }, M = {
      x: x.x + Math.cos(1.57) * d,
      y: x.y + Math.sin(1.57) * d
    };
    return {
      head: { cx: 258, cy: 132, rx: 12, ry: 12.5, rotDeg: 46 },
      neckD: "M 248 138 L 236 142",
      torsoBackD: "M 234 134 L 176 168",
      torsoFrontD: "M 238 150 L 182 182",
      datum1: { x1: 176, y1: 168, x2: 234, y2: 134 },
      datum2: { x1: 176, y1: 168, x2: 234, y2: 134 },
      floorLine: { x1: 142, y1: 270, x2: 280, y2: 270 },
      hip: { x: 178, y: 176 },
      knee: { x: 210, y: 222 },
      ankle: { x: 202, y: 268 },
      footToe: { x: 226, y: 268 },
      shoulder: i,
      elbow: x,
      wrist: _,
      dumbbellStyle: "neutral_bar",
      tiltDeg: f * 180 / Math.PI + 90,
      pathD: `M ${M.x.toFixed(1)} ${M.y.toFixed(1)} A ${d} ${d} 0 0 1 ${E.x.toFixed(1)} ${E.y.toFixed(1)}`,
      bottomAnchor: M,
      topAnchor: E,
      muscles: {
        triceps: dt(i, x, -1, 9.5 + n * 2.2, 0.14, 0.86, 2.5),
        rear_delts: V(i.x - 5, i.y - 3, 10, 8, -0.3)
      },
      cueTag: "FIXED ELBOW · PEAK HORIZONTAL LOCKOUT"
    };
  }
  const y = { x: 226, y: 138 }, O = { x: 204, y: 172 }, W = { x: 228, y: 220 }, v = Ct(O, W, s), u = Ot(y, v, 44, 42, 1);
  return {
    head: { cx: 248, cy: 122, rx: 12.5, ry: 13, rotDeg: 36 },
    neckD: "M 238 129 L 226 138",
    torsoBackD: "M 222 130 L 160 178",
    torsoFrontD: "M 232 144 L 170 190",
    datum1: { x1: 160, y1: 178, x2: 222, y2: 130 },
    datum2: { x1: 160, y1: 178, x2: 222, y2: 130 },
    floorLine: { x1: 140, y1: 270, x2: 275, y2: 270 },
    hip: { x: 164, y: 184 },
    knee: { x: 204, y: 222 },
    ankle: { x: 194, y: 268 },
    footToe: { x: 218, y: 268 },
    shoulder: y,
    elbow: u.mid,
    wrist: u.end,
    dumbbellStyle: "neutral_bar",
    tiltDeg: 0,
    pathD: `M ${W.x} ${W.y} L ${O.x} ${O.y}`,
    bottomAnchor: W,
    topAnchor: O,
    muscles: {
      lats: V(198, 162, 20 + n * 2, 9.5, -0.66),
      upper_back: V(210, 146, 15, 8, -0.66),
      biceps: dt(y, u.mid, -1, 7.5, 0.2, 0.82, 2.4),
      rear_delts: V(y.x - 4, y.y - 4, 9.5, 8, -0.4)
    },
    cueTag: "FLAT HINGE · SWEEP TO HIP POCKET"
  };
}
const Oe = ({
  exercise: e,
  dumbbellKg: s,
  primaryColor: n,
  secondaryColor: y,
  strokeColor: O = "#e2e8f0",
  showPrimaryMuscle: W,
  showSecondaryMuscle: v,
  pulsePrimary: u,
  pulseSecondary: i,
  showPath: x = !0,
  isPlaying: d,
  phase: f,
  className: _ = ""
}) => {
  const E = e.id === "dumbbell_lateral_raise", M = e.id === "overhead_db_tricep_ext", k = r(null), P = r(null), B = r(null), m = r(null), p = r(null), F = r(null), R = r(null), z = r(null), ut = r(null), tt = r(null), J = r(null), K = r(null), nt = r(null), U = r(null), et = r(null), Q = r(null), w = r(null), L = r(null), G = r(null), T = r(null), H = r(null), D = r(null), Y = r(null), X = r(null), st = r(null), lt = r(null), A = r(null), rt = r(null), j = r(null), C = r(null), xt = r(null), it = r(null), at = r(null), pt = r(null), mt = r({}), gt = r(f === "bottom" ? 1 : 0), Ft = r(0), vt = r(null), Mt = r(null), ft = (o, h, c) => {
    o && (o.setAttribute("x1", h.x.toFixed(1)), o.setAttribute("y1", h.y.toFixed(1)), o.setAttribute("x2", c.x.toFixed(1)), o.setAttribute("y2", c.y.toFixed(1)));
  }, kt = (o) => {
    const h = 1 - o, c = { x: 178, y: 112 }, ct = { x: 242, y: 112 }, g = 42, a = 40, l = 0.2, ot = yt(1.54, 0.14, o), bt = Math.PI / 2 + ot, ht = bt - l, Z = {
      x: c.x + Math.cos(bt) * g,
      y: c.y + Math.sin(bt) * g
    }, b = {
      x: Z.x + Math.cos(ht) * a,
      y: Z.y + Math.sin(ht) * a
    }, wt = Math.PI / 2 - ot, N = wt + l, $ = {
      x: ct.x + Math.cos(wt) * g,
      y: ct.y + Math.sin(wt) * g
    }, S = {
      x: $.x + Math.cos(N) * a,
      y: $.y + Math.sin(N) * a
    }, Dt = [
      V(c.x - 3, c.y - 1, 11.5 + h * 1.8, 9.5, -0.35),
      V(ct.x + 3, ct.y - 1, 11.5 + h * 1.8, 9.5, 0.35)
    ].join(" "), Rt = [
      V(192, 102, 12, 6, -0.3),
      V(228, 102, 12, 6, 0.3)
    ].join(" ");
    return {
      leftSh: c,
      rightSh: ct,
      lElbow: Z,
      lWrist: b,
      rElbow: $,
      rWrist: S,
      lTilt: (ht - Math.PI / 2) * 180 / Math.PI,
      rTilt: (N - Math.PI / 2) * 180 / Math.PI,
      muscles: { anterior_delts: Dt, upper_back: Rt }
    };
  }, At = (o) => {
    const h = 1 - o, c = 44 * Math.PI / 180, ct = Math.cos(c), g = Math.sin(c), a = (Yt, Ut, le) => ({
      x: 212 + Yt * ct + le * g,
      y: 170 + Ut + (le * ct - Yt * g) * 0.14
    }), l = a(-22, -34, 0), ot = a(22, -34, 0), bt = a(-13, -78, -2), ht = a(13, -78, -2), Z = 40, b = yt(-0.06, 2.32, o), wt = -78 - Math.cos(b) * Z, N = -2 - Math.sin(b) * Z, $ = a(-4, wt, N), S = a(4, wt, N), Dt = a(0, wt, N), Rt = yt(90, 76, o), Pt = (Yt) => {
      const Ut = yt(-0.06, 2.32, Yt);
      return a(0, -78 - Math.cos(Ut) * Z, -2 - Math.sin(Ut) * Z);
    }, St = Pt(0), Wt = Pt(0.5), Bt = Pt(1), se = {
      x: 2 * Wt.x - 0.5 * (St.x + Bt.x),
      y: 2 * Wt.y - 0.5 * (St.y + Bt.y)
    }, be = [
      dt(l, bt, -1, 8.5 + h * 1.8, 0.14, 0.86, 2.4),
      dt(ot, ht, 1, 7 + h * 1.4, 0.14, 0.86, 2.2)
    ].join(" "), ke = [
      V(l.x - 1, l.y, 10.5, 8.5, -0.25),
      V(ot.x + 1, ot.y, 9, 7.5, 0.25)
    ].join(" ");
    return {
      head: a(0, -68, 6),
      neckTop: a(0, -54, 4),
      neckBot: a(0, -40, 0),
      shNear: l,
      shFar: ot,
      hipNear: a(-15, 34, 2),
      hipFar: a(15, 34, 2),
      kneeNear: a(-20, 38, 52),
      ankleNear: a(-20, 94, 52),
      toeNear: a(-20, 94, 70),
      kneeFar: a(20, 38, 52),
      ankleFar: a(20, 94, 52),
      toeFar: a(20, 94, 70),
      seatBack: a(-22, 40, -8),
      seatFront: a(24, 40, 18),
      floorLeft: a(-52, 96, 52),
      floorRight: a(52, 96, 66),
      elNear: bt,
      elFar: ht,
      wristNear: $,
      wristFar: S,
      dbCenter: Dt,
      dbTiltDeg: Rt,
      pathD: `M ${Bt.x.toFixed(1)} ${Bt.y.toFixed(1)} Q ${se.x.toFixed(1)} ${se.y.toFixed(1)} ${St.x.toFixed(1)} ${St.y.toFixed(1)}`,
      topPt: St,
      botPt: Bt,
      muscles: { triceps: be, anterior_delts: ke }
    };
  }, Et = (o) => {
    if (M) {
      const h = At(o);
      ft(D.current, h.shFar, h.elFar), ft(Y.current, h.elFar, h.wristFar), ft(lt.current, h.shNear, h.elNear), ft(A.current, h.elNear, h.wristNear), st.current && st.current.setAttribute(
        "transform",
        `translate(${h.dbCenter.x.toFixed(2)}, ${h.dbCenter.y.toFixed(2)}) rotate(${h.dbTiltDeg.toFixed(1)})`
      ), T.current && (T.current.setAttribute("fill", o < 0.2 ? "var(--primary-muscle)" : "var(--stroke)"), T.current.setAttribute("fill-opacity", o < 0.2 ? "0.95" : "0.35")), H.current && (H.current.setAttribute("fill", o > 0.8 ? "var(--primary-muscle)" : "var(--stroke)"), H.current.setAttribute("fill-opacity", o > 0.8 ? "0.95" : "0.35"));
      for (const [c, ct] of Object.entries(h.muscles)) {
        const g = mt.current[c];
        g && ct && g.setAttribute("d", ct);
      }
    } else if (E) {
      const h = kt(o);
      ft(D.current, h.leftSh, h.lElbow), ft(Y.current, h.lElbow, h.lWrist), ft(lt.current, h.rightSh, h.rElbow), ft(A.current, h.rElbow, h.rWrist), X.current && (X.current.setAttribute("cx", h.lElbow.x.toFixed(1)), X.current.setAttribute("cy", h.lElbow.y.toFixed(1))), rt.current && (rt.current.setAttribute("cx", h.rElbow.x.toFixed(1)), rt.current.setAttribute("cy", h.rElbow.y.toFixed(1))), st.current && st.current.setAttribute(
        "transform",
        `translate(${h.lWrist.x.toFixed(2)}, ${h.lWrist.y.toFixed(2)}) rotate(${h.lTilt.toFixed(1)})`
      ), j.current && j.current.setAttribute(
        "transform",
        `translate(${h.rWrist.x.toFixed(2)}, ${h.rWrist.y.toFixed(2)}) rotate(${h.rTilt.toFixed(1)})`
      );
      const c = (ct, g) => {
        ct && (ct.setAttribute("fill", g ? "var(--primary-muscle)" : "var(--stroke)"), ct.setAttribute("fill-opacity", g ? "0.95" : "0.35"));
      };
      c(C.current, o < 0.2), c(xt.current, o < 0.2), c(it.current, o > 0.8), c(at.current, o > 0.8);
      for (const [ct, g] of Object.entries(h.muscles)) {
        const a = mt.current[ct];
        a && g && a.setAttribute("d", g);
      }
    } else {
      const h = ye(e.id, o);
      k.current && (k.current.setAttribute("cx", h.head.cx.toFixed(1)), k.current.setAttribute("cy", h.head.cy.toFixed(1)), k.current.setAttribute("rx", h.head.rx.toFixed(1)), k.current.setAttribute("ry", h.head.ry.toFixed(1)), k.current.setAttribute(
        "transform",
        h.head.rotDeg ? `rotate(${h.head.rotDeg} ${h.head.cx} ${h.head.cy})` : ""
      )), P.current && P.current.setAttribute("d", h.neckD), B.current && B.current.setAttribute("d", h.torsoBackD), m.current && m.current.setAttribute("d", h.torsoFrontD);
      const c = (ct, g) => {
        ct && (ct.setAttribute("x1", String(g.x1)), ct.setAttribute("y1", String(g.y1)), ct.setAttribute("x2", String(g.x2)), ct.setAttribute("y2", String(g.y2)));
      };
      c(p.current, h.datum1), c(F.current, h.datum2), c(R.current, h.floorLine), ft(z.current, h.hip, h.knee), ft(ut.current, h.knee, h.ankle), ft(tt.current, h.ankle, h.footToe), J.current && (J.current.setAttribute("cx", h.knee.x.toFixed(1)), J.current.setAttribute("cy", h.knee.y.toFixed(1))), ft(K.current, h.shoulder, h.elbow), ft(nt.current, h.shoulder, h.elbow), ft(U.current, h.elbow, h.wrist), ft(et.current, h.elbow, h.wrist), Q.current && (Q.current.setAttribute("cx", h.shoulder.x.toFixed(1)), Q.current.setAttribute("cy", h.shoulder.y.toFixed(1))), w.current && (w.current.setAttribute("cx", h.elbow.x.toFixed(1)), w.current.setAttribute("cy", h.elbow.y.toFixed(1))), L.current && L.current.setAttribute(
        "transform",
        `translate(${h.wrist.x.toFixed(2)}, ${h.wrist.y.toFixed(2)}) rotate(${h.tiltDeg.toFixed(2)})`
      ), G.current && G.current.setAttribute("d", h.pathD), T.current && (T.current.setAttribute("cx", h.topAnchor.x.toFixed(1)), T.current.setAttribute("cy", h.topAnchor.y.toFixed(1)), T.current.setAttribute("fill", o < 0.2 ? "var(--primary-muscle)" : "var(--stroke)"), T.current.setAttribute("fill-opacity", o < 0.2 ? "0.95" : "0.35")), H.current && (H.current.setAttribute("cx", h.bottomAnchor.x.toFixed(1)), H.current.setAttribute("cy", h.bottomAnchor.y.toFixed(1)), H.current.setAttribute("fill", o > 0.8 ? "var(--primary-muscle)" : "var(--stroke)"), H.current.setAttribute("fill-opacity", o > 0.8 ? "0.95" : "0.35"));
      for (const [ct, g] of Object.entries(h.muscles)) {
        const a = mt.current[ct];
        a && g && a.setAttribute("d", g);
      }
    }
    pt.current && (pt.current.textContent = o > 0.82 ? `BOTTOM · ${e.phaseLabels.bottom.toUpperCase()}` : o < 0.18 ? `TOP · ${e.phaseLabels.top.toUpperCase()}` : "MID-RANGE · TEMPO");
  };
  Tt(() => {
    Ft.current = 0, gt.current = f === "bottom" ? 1 : 0, Et(gt.current);
  }, [e.id]), Tt(() => {
    Et(gt.current);
    const o = 2900, h = (c) => {
      const ct = vt.current !== null ? Math.min(50, c - vt.current) : 16;
      if (vt.current = c, f === "auto") {
        if (d) {
          Ft.current += ct;
          const l = It(Ft.current / o);
          gt.current += (l - gt.current) * Math.min(1, ct * 0.025), Et(gt.current), Mt.current = requestAnimationFrame(h);
        }
        return;
      }
      const g = f === "bottom" ? 1 : 0, a = g - gt.current;
      Math.abs(a) > 15e-4 ? (gt.current += a * Math.min(1, ct * 0.015), Et(gt.current), Mt.current = requestAnimationFrame(h)) : (gt.current = g, Et(g));
    };
    return vt.current = null, (f !== "auto" || d) && (Mt.current = requestAnimationFrame(h)), () => {
      Mt.current !== null && cancelAnimationFrame(Mt.current), vt.current = null;
    };
  }, [e.id, d, f]);
  const $t = {
    "--primary-muscle": n,
    "--secondary-muscle": y,
    "--stroke": O
  };
  if (M) {
    const o = At(gt.current);
    return /* @__PURE__ */ t("div", { className: `relative w-full ${_}`, children: /* @__PURE__ */ I(
      "svg",
      {
        viewBox: "0 0 420 300",
        className: "w-full h-auto select-none",
        style: $t,
        role: "img",
        "aria-label": `${e.name} 45-degree three-quarter dumbbell animation`,
        children: [
          /* @__PURE__ */ I("g", { opacity: "0.72", children: [
            /* @__PURE__ */ I(
              "text",
              {
                ref: pt,
                x: "16",
                y: "22",
                fill: "var(--stroke)",
                fontSize: "10",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                letterSpacing: "0.06em",
                children: [
                  "TOP · ",
                  e.phaseLabels.top.toUpperCase()
                ]
              }
            ),
            /* @__PURE__ */ I(
              "text",
              {
                x: "404",
                y: "22",
                textAnchor: "end",
                fill: "var(--stroke)",
                opacity: "0.55",
                fontSize: "9.5",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                children: [
                  "45° VIEW · ",
                  s,
                  " KG · FIXED OVERHEAD ELBOWS"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ I(
            "g",
            {
              id: "layer-bar-path",
              "data-layer": "extension-path",
              opacity: x ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: [
                /* @__PURE__ */ t(
                  "path",
                  {
                    d: o.pathD,
                    fill: "none",
                    stroke: "var(--stroke)",
                    strokeOpacity: "0.32",
                    strokeWidth: "1.5",
                    strokeDasharray: "4 4"
                  }
                ),
                /* @__PURE__ */ t("circle", { ref: T, cx: o.topPt.x, cy: o.topPt.y, r: "3.1", fill: "var(--stroke)", fillOpacity: "0.38" }),
                /* @__PURE__ */ t("circle", { ref: H, cx: o.botPt.x, cy: o.botPt.y, r: "3.1", fill: "var(--stroke)", fillOpacity: "0.38" })
              ]
            }
          ),
          /* @__PURE__ */ I(
            "g",
            {
              fill: "none",
              stroke: "var(--stroke)",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              opacity: "0.52",
              children: [
                /* @__PURE__ */ t(
                  "path",
                  {
                    d: `M ${o.hipFar.x.toFixed(1)} ${o.hipFar.y.toFixed(1)} L ${o.kneeFar.x.toFixed(1)} ${o.kneeFar.y.toFixed(1)} L ${o.ankleFar.x.toFixed(1)} ${o.ankleFar.y.toFixed(1)} L ${o.toeFar.x.toFixed(1)} ${o.toeFar.y.toFixed(1)}`,
                    strokeWidth: "2"
                  }
                ),
                /* @__PURE__ */ t("circle", { cx: o.kneeFar.x, cy: o.kneeFar.y, r: "2.2", fill: "#020617", strokeWidth: "1.6" }),
                /* @__PURE__ */ t("line", { ref: D, x1: o.shFar.x, y1: o.shFar.y, x2: o.elFar.x, y2: o.elFar.y, strokeWidth: "2.1" }),
                /* @__PURE__ */ t("line", { ref: Y, x1: o.elFar.x, y1: o.elFar.y, x2: o.wristFar.x, y2: o.wristFar.y, strokeWidth: "2" }),
                /* @__PURE__ */ t("circle", { cx: o.elFar.x, cy: o.elFar.y, r: "2.7", fill: "#020617", strokeWidth: "1.8" })
              ]
            }
          ),
          /* @__PURE__ */ t("g", { id: "layer-equipment", "data-layer": "equipment", children: /* @__PURE__ */ t(
            "g",
            {
              ref: st,
              transform: `translate(${o.dbCenter.x.toFixed(1)}, ${o.dbCenter.y.toFixed(1)}) rotate(${o.dbTiltDeg.toFixed(1)})`,
              children: /* @__PURE__ */ t(ue, { kg: s })
            }
          ) }),
          /* @__PURE__ */ I(
            "g",
            {
              id: "layer-outline",
              "data-layer": "outline",
              fill: "none",
              stroke: "var(--stroke)",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                /* @__PURE__ */ t("line", { x1: o.seatBack.x, y1: o.seatBack.y, x2: o.seatFront.x, y2: o.seatFront.y, strokeOpacity: "0.22", strokeWidth: "1.6" }),
                /* @__PURE__ */ t("line", { x1: o.floorLeft.x, y1: o.floorLeft.y, x2: o.floorRight.x, y2: o.floorRight.y, strokeOpacity: "0.2", strokeWidth: "1.5" }),
                /* @__PURE__ */ t(
                  "path",
                  {
                    d: `M ${o.shNear.x.toFixed(1)} ${o.shNear.y.toFixed(1)} Q ${o.neckBot.x.toFixed(1)} ${(o.neckBot.y + 2).toFixed(1)} ${o.shFar.x.toFixed(1)} ${o.shFar.y.toFixed(1)} C ${(o.shFar.x + 2).toFixed(1)} ${(o.shFar.y + 26).toFixed(1)}, ${(o.hipFar.x + 2).toFixed(1)} ${(o.hipFar.y - 16).toFixed(1)}, ${o.hipFar.x.toFixed(1)} ${o.hipFar.y.toFixed(1)} L ${o.hipNear.x.toFixed(1)} ${o.hipNear.y.toFixed(1)} C ${(o.hipNear.x - 4).toFixed(1)} ${(o.hipNear.y - 18).toFixed(1)}, ${(o.shNear.x - 2).toFixed(1)} ${(o.shNear.y + 26).toFixed(1)}, ${o.shNear.x.toFixed(1)} ${o.shNear.y.toFixed(1)} Z`,
                    fill: "#020617",
                    fillOpacity: "0.92",
                    strokeWidth: "2.2"
                  }
                ),
                /* @__PURE__ */ t("line", { x1: o.neckTop.x, y1: o.neckTop.y, x2: o.neckBot.x, y2: o.neckBot.y, strokeWidth: "2.1" }),
                /* @__PURE__ */ t("ellipse", { cx: o.head.x, cy: o.head.y, rx: "12", ry: "13.5", fill: "#020617", strokeWidth: "2.2" }),
                /* @__PURE__ */ t(
                  "path",
                  {
                    d: `M ${o.hipNear.x.toFixed(1)} ${o.hipNear.y.toFixed(1)} L ${o.kneeNear.x.toFixed(1)} ${o.kneeNear.y.toFixed(1)} L ${o.ankleNear.x.toFixed(1)} ${o.ankleNear.y.toFixed(1)} L ${o.toeNear.x.toFixed(1)} ${o.toeNear.y.toFixed(1)}`,
                    strokeWidth: "2.3",
                    strokeOpacity: "0.9"
                  }
                ),
                /* @__PURE__ */ t("circle", { cx: o.kneeNear.x, cy: o.kneeNear.y, r: "2.7", fill: "#020617", strokeWidth: "1.9" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            "g",
            {
              id: "layer-secondary-muscle",
              "data-layer": "secondary-muscle",
              opacity: v ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: e.secondaryMuscles.map((h) => /* @__PURE__ */ t(
                "path",
                {
                  ref: (c) => {
                    mt.current[h] = c;
                  },
                  d: o.muscles[h] || "",
                  fill: "var(--secondary-muscle)",
                  fillOpacity: i ? void 0 : 0.6,
                  stroke: "var(--secondary-muscle)",
                  strokeWidth: "1.35",
                  strokeOpacity: "0.95",
                  className: i ? "muscle-pulse-secondary" : void 0
                },
                `${e.id}-sec-${h}`
              ))
            }
          ),
          /* @__PURE__ */ t(
            "g",
            {
              id: "layer-primary-muscle",
              "data-layer": "primary-muscle",
              opacity: W ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: e.primaryMuscles.map((h) => /* @__PURE__ */ t(
                "path",
                {
                  ref: (c) => {
                    mt.current[h] = c;
                  },
                  d: o.muscles[h] || "",
                  fill: "var(--primary-muscle)",
                  fillOpacity: u ? void 0 : 0.8,
                  stroke: "var(--primary-muscle)",
                  strokeWidth: "1.6",
                  strokeOpacity: "1",
                  className: u ? "muscle-pulse-primary" : void 0
                },
                `${e.id}-pri-${h}`
              ))
            }
          ),
          /* @__PURE__ */ I("g", { fill: "none", stroke: "var(--stroke)", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ t("line", { ref: lt, x1: o.shNear.x, y1: o.shNear.y, x2: o.elNear.x, y2: o.elNear.y, strokeWidth: "2.5" }),
            /* @__PURE__ */ t("line", { ref: A, x1: o.elNear.x, y1: o.elNear.y, x2: o.wristNear.x, y2: o.wristNear.y, strokeWidth: "2.4" }),
            /* @__PURE__ */ t("circle", { cx: o.shNear.x, cy: o.shNear.y, r: "3.1", fill: "var(--stroke)", fillOpacity: "0.4", strokeWidth: "1.2" }),
            /* @__PURE__ */ t("circle", { cx: o.elNear.x, cy: o.elNear.y, r: "3.2", fill: "#020617", strokeWidth: "2" })
          ] })
        ]
      }
    ) });
  }
  if (E) {
    const o = kt(gt.current), h = kt(0), c = kt(1), ct = 81;
    return /* @__PURE__ */ t("div", { className: `relative w-full ${_}`, children: /* @__PURE__ */ I(
      "svg",
      {
        viewBox: "0 0 420 300",
        className: "w-full h-auto select-none",
        style: $t,
        role: "img",
        "aria-label": `${e.name} front-view dumbbell animation`,
        children: [
          /* @__PURE__ */ I("g", { opacity: "0.72", children: [
            /* @__PURE__ */ I(
              "text",
              {
                ref: pt,
                x: "16",
                y: "22",
                fill: "var(--stroke)",
                fontSize: "10",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                letterSpacing: "0.06em",
                children: [
                  "TOP · ",
                  e.phaseLabels.top.toUpperCase()
                ]
              }
            ),
            /* @__PURE__ */ I(
              "text",
              {
                x: "404",
                y: "22",
                textAnchor: "end",
                fill: "var(--stroke)",
                opacity: "0.55",
                fontSize: "9.5",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                children: [
                  s,
                  " KG × 2 · LOCKED SOFT ELBOWS"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ I(
            "g",
            {
              id: "layer-bar-path",
              "data-layer": "raise-path",
              opacity: x ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: [
                /* @__PURE__ */ t(
                  "path",
                  {
                    d: `M ${c.lWrist.x.toFixed(1)} ${c.lWrist.y.toFixed(1)} A ${ct} ${ct} 0 0 1 ${h.lWrist.x.toFixed(1)} ${h.lWrist.y.toFixed(1)}`,
                    fill: "none",
                    stroke: "var(--stroke)",
                    strokeOpacity: "0.3",
                    strokeWidth: "1.5",
                    strokeDasharray: "4 4"
                  }
                ),
                /* @__PURE__ */ t(
                  "path",
                  {
                    d: `M ${c.rWrist.x.toFixed(1)} ${c.rWrist.y.toFixed(1)} A ${ct} ${ct} 0 0 0 ${h.rWrist.x.toFixed(1)} ${h.rWrist.y.toFixed(1)}`,
                    fill: "none",
                    stroke: "var(--stroke)",
                    strokeOpacity: "0.3",
                    strokeWidth: "1.5",
                    strokeDasharray: "4 4"
                  }
                ),
                /* @__PURE__ */ t("circle", { ref: C, cx: h.lWrist.x, cy: h.lWrist.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.35" }),
                /* @__PURE__ */ t("circle", { ref: xt, cx: h.rWrist.x, cy: h.rWrist.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.35" }),
                /* @__PURE__ */ t("circle", { ref: it, cx: c.lWrist.x, cy: c.lWrist.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.35" }),
                /* @__PURE__ */ t("circle", { ref: at, cx: c.rWrist.x, cy: c.rWrist.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.35" })
              ]
            }
          ),
          /* @__PURE__ */ I(
            "g",
            {
              id: "layer-outline",
              "data-layer": "outline",
              fill: "none",
              stroke: "var(--stroke)",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                /* @__PURE__ */ t("line", { x1: "158", y1: "270", x2: "262", y2: "270", strokeOpacity: "0.2", strokeWidth: "1.5" }),
                /* @__PURE__ */ t("ellipse", { cx: "210", cy: "78", rx: "12", ry: "13.5", strokeWidth: "2.2" }),
                /* @__PURE__ */ t("line", { x1: "204", y1: "91", x2: "202", y2: "104", strokeWidth: "2" }),
                /* @__PURE__ */ t("line", { x1: "216", y1: "91", x2: "218", y2: "104", strokeWidth: "2" }),
                /* @__PURE__ */ t("path", { d: "M 178 112 Q 210 102 242 112", strokeWidth: "2.2" }),
                /* @__PURE__ */ t("path", { d: "M 180 116 C 184 142, 189 158, 191 176 L 229 176 C 231 158, 236 142, 240 116", strokeWidth: "2.2" }),
                /* @__PURE__ */ t("path", { d: "M 194 176 L 189 224 L 186 268 L 176 268", strokeWidth: "2.2", strokeOpacity: "0.82" }),
                /* @__PURE__ */ t("path", { d: "M 226 176 L 231 224 L 234 268 L 244 268", strokeWidth: "2.2", strokeOpacity: "0.82" }),
                /* @__PURE__ */ t("line", { ref: D, x1: o.leftSh.x, y1: o.leftSh.y, x2: o.lElbow.x, y2: o.lElbow.y, strokeWidth: "2.4" }),
                /* @__PURE__ */ t("line", { ref: Y, x1: o.lElbow.x, y1: o.lElbow.y, x2: o.lWrist.x, y2: o.lWrist.y, strokeWidth: "2.3" }),
                /* @__PURE__ */ t("line", { ref: lt, x1: o.rightSh.x, y1: o.rightSh.y, x2: o.rElbow.x, y2: o.rElbow.y, strokeWidth: "2.4" }),
                /* @__PURE__ */ t("line", { ref: A, x1: o.rElbow.x, y1: o.rElbow.y, x2: o.rWrist.x, y2: o.rWrist.y, strokeWidth: "2.3" }),
                /* @__PURE__ */ t("circle", { cx: o.leftSh.x, cy: o.leftSh.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.38", strokeWidth: "1.2" }),
                /* @__PURE__ */ t("circle", { cx: o.rightSh.x, cy: o.rightSh.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.38", strokeWidth: "1.2" }),
                /* @__PURE__ */ t("circle", { ref: X, cx: o.lElbow.x, cy: o.lElbow.y, r: "3", fill: "#020617", strokeWidth: "2" }),
                /* @__PURE__ */ t("circle", { ref: rt, cx: o.rElbow.x, cy: o.rElbow.y, r: "3", fill: "#020617", strokeWidth: "2" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            "g",
            {
              id: "layer-secondary-muscle",
              "data-layer": "secondary-muscle",
              opacity: v ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: e.secondaryMuscles.map((g) => /* @__PURE__ */ t(
                "path",
                {
                  ref: (a) => {
                    mt.current[g] = a;
                  },
                  d: o.muscles[g] || "",
                  fill: "var(--secondary-muscle)",
                  fillOpacity: i ? void 0 : 0.6,
                  stroke: "var(--secondary-muscle)",
                  strokeWidth: "1.35",
                  strokeOpacity: "0.95",
                  className: i ? "muscle-pulse-secondary" : void 0
                },
                `${e.id}-sec-${g}`
              ))
            }
          ),
          /* @__PURE__ */ t(
            "g",
            {
              id: "layer-primary-muscle",
              "data-layer": "primary-muscle",
              opacity: W ? 1 : 0,
              style: { transition: "opacity 180ms ease" },
              children: e.primaryMuscles.map((g) => /* @__PURE__ */ t(
                "path",
                {
                  ref: (a) => {
                    mt.current[g] = a;
                  },
                  d: o.muscles[g] || "",
                  fill: "var(--primary-muscle)",
                  fillOpacity: u ? void 0 : 0.8,
                  stroke: "var(--primary-muscle)",
                  strokeWidth: "1.6",
                  strokeOpacity: "1",
                  className: u ? "muscle-pulse-primary" : void 0
                },
                `${e.id}-pri-${g}`
              ))
            }
          ),
          /* @__PURE__ */ I("g", { id: "layer-equipment", "data-layer": "equipment", children: [
            /* @__PURE__ */ t(
              "g",
              {
                ref: st,
                transform: `translate(${o.lWrist.x.toFixed(1)}, ${o.lWrist.y.toFixed(1)}) rotate(${o.lTilt.toFixed(1)})`,
                children: /* @__PURE__ */ t(Kt, { kg: s })
              }
            ),
            /* @__PURE__ */ t(
              "g",
              {
                ref: j,
                transform: `translate(${o.rWrist.x.toFixed(1)}, ${o.rWrist.y.toFixed(1)}) rotate(${o.rTilt.toFixed(1)})`,
                children: /* @__PURE__ */ t(Kt, { kg: s })
              }
            )
          ] })
        ]
      }
    ) });
  }
  const q = ye(e.id, gt.current);
  return /* @__PURE__ */ t("div", { className: `relative w-full ${_}`, children: /* @__PURE__ */ I(
    "svg",
    {
      viewBox: "0 0 420 300",
      className: "w-full h-auto select-none",
      style: $t,
      role: "img",
      "aria-label": `${e.name} side-view dumbbell animation`,
      children: [
        /* @__PURE__ */ I("g", { opacity: "0.72", children: [
          /* @__PURE__ */ I(
            "text",
            {
              ref: pt,
              x: "16",
              y: "22",
              fill: "var(--stroke)",
              fontSize: "10",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              letterSpacing: "0.06em",
              children: [
                "TOP · ",
                e.phaseLabels.top.toUpperCase()
              ]
            }
          ),
          /* @__PURE__ */ I(
            "text",
            {
              x: "404",
              y: "22",
              textAnchor: "end",
              fill: "var(--stroke)",
              opacity: "0.55",
              fontSize: "9.5",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              children: [
                s,
                " KG · ",
                q.cueTag
              ]
            }
          )
        ] }),
        /* @__PURE__ */ I(
          "g",
          {
            id: "layer-bar-path",
            "data-layer": "path",
            opacity: x ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: [
              /* @__PURE__ */ t(
                "path",
                {
                  ref: G,
                  d: q.pathD,
                  fill: "none",
                  stroke: "var(--stroke)",
                  strokeOpacity: "0.32",
                  strokeWidth: "1.5",
                  strokeDasharray: "4 4"
                }
              ),
              /* @__PURE__ */ t("circle", { ref: T, cx: q.topAnchor.x, cy: q.topAnchor.y, r: "3.2", fill: "var(--stroke)", fillOpacity: "0.38" }),
              /* @__PURE__ */ t("circle", { ref: H, cx: q.bottomAnchor.x, cy: q.bottomAnchor.y, r: "3.2", fill: "var(--stroke)", fillOpacity: "0.38" })
            ]
          }
        ),
        /* @__PURE__ */ I(
          "g",
          {
            id: "layer-outline",
            "data-layer": "outline",
            fill: "none",
            stroke: "var(--stroke)",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
              /* @__PURE__ */ t("line", { ref: p, x1: q.datum1.x1, y1: q.datum1.y1, x2: q.datum1.x2, y2: q.datum1.y2, strokeOpacity: "0.22", strokeWidth: "1.6" }),
              /* @__PURE__ */ t("line", { ref: F, x1: q.datum2.x1, y1: q.datum2.y1, x2: q.datum2.x2, y2: q.datum2.y2, strokeOpacity: "0.22", strokeWidth: "1.6" }),
              /* @__PURE__ */ t("line", { ref: R, x1: q.floorLine.x1, y1: q.floorLine.y1, x2: q.floorLine.x2, y2: q.floorLine.y2, strokeOpacity: "0.2", strokeWidth: "1.5" }),
              /* @__PURE__ */ t("ellipse", { ref: k, cx: q.head.cx, cy: q.head.cy, rx: q.head.rx, ry: q.head.ry, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("path", { ref: P, d: q.neckD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("path", { ref: B, d: q.torsoBackD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("path", { ref: m, d: q.torsoFrontD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("line", { ref: z, x1: q.hip.x, y1: q.hip.y, x2: q.knee.x, y2: q.knee.y, strokeWidth: "2.4", strokeOpacity: "0.88" }),
              /* @__PURE__ */ t("line", { ref: ut, x1: q.knee.x, y1: q.knee.y, x2: q.ankle.x, y2: q.ankle.y, strokeWidth: "2.3", strokeOpacity: "0.84" }),
              /* @__PURE__ */ t("line", { ref: tt, x1: q.ankle.x, y1: q.ankle.y, x2: q.footToe.x, y2: q.footToe.y, strokeWidth: "2.2", strokeOpacity: "0.72" }),
              /* @__PURE__ */ t("circle", { ref: J, cx: q.knee.x, cy: q.knee.y, r: "2.8", fill: "#020617", strokeWidth: "1.9" }),
              /* @__PURE__ */ t("line", { ref: K, x1: q.shoulder.x, y1: q.shoulder.y, x2: q.elbow.x, y2: q.elbow.y, strokeWidth: "7", strokeOpacity: "0.14" }),
              /* @__PURE__ */ t("line", { ref: nt, x1: q.shoulder.x, y1: q.shoulder.y, x2: q.elbow.x, y2: q.elbow.y, strokeWidth: "2.5" }),
              /* @__PURE__ */ t("line", { ref: U, x1: q.elbow.x, y1: q.elbow.y, x2: q.wrist.x, y2: q.wrist.y, strokeWidth: "6", strokeOpacity: "0.14" }),
              /* @__PURE__ */ t("line", { ref: et, x1: q.elbow.x, y1: q.elbow.y, x2: q.wrist.x, y2: q.wrist.y, strokeWidth: "2.4" }),
              /* @__PURE__ */ t("circle", { ref: Q, cx: q.shoulder.x, cy: q.shoulder.y, r: "3.1", fill: "var(--stroke)", fillOpacity: "0.4", strokeWidth: "1.2" }),
              /* @__PURE__ */ t("circle", { ref: w, cx: q.elbow.x, cy: q.elbow.y, r: "3.2", fill: "#020617", strokeWidth: "2" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "g",
          {
            id: "layer-secondary-muscle",
            "data-layer": "secondary-muscle",
            opacity: v ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: e.secondaryMuscles.map((o) => /* @__PURE__ */ t(
              "path",
              {
                ref: (h) => {
                  mt.current[o] = h;
                },
                d: q.muscles[o] || "",
                fill: "var(--secondary-muscle)",
                fillOpacity: i ? void 0 : 0.6,
                stroke: "var(--secondary-muscle)",
                strokeWidth: "1.35",
                strokeOpacity: "0.95",
                className: i ? "muscle-pulse-secondary" : void 0
              },
              `${e.id}-sec-${o}`
            ))
          }
        ),
        /* @__PURE__ */ t(
          "g",
          {
            id: "layer-primary-muscle",
            "data-layer": "primary-muscle",
            opacity: W ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: e.primaryMuscles.map((o) => /* @__PURE__ */ t(
              "path",
              {
                ref: (h) => {
                  mt.current[o] = h;
                },
                d: q.muscles[o] || "",
                fill: "var(--primary-muscle)",
                fillOpacity: u ? void 0 : 0.8,
                stroke: "var(--primary-muscle)",
                strokeWidth: "1.6",
                strokeOpacity: "1",
                className: u ? "muscle-pulse-primary" : void 0
              },
              `${e.id}-pri-${o}`
            ))
          }
        ),
        /* @__PURE__ */ t("g", { id: "layer-equipment", "data-layer": "equipment", children: /* @__PURE__ */ t(
          "g",
          {
            ref: L,
            transform: `translate(${q.wrist.x.toFixed(1)}, ${q.wrist.y.toFixed(1)}) rotate(${q.tiltDeg.toFixed(1)})`,
            children: q.dumbbellStyle === "neutral_bar" ? /* @__PURE__ */ t(ue, { kg: s }) : /* @__PURE__ */ t(Kt, { kg: s })
          }
        ) })
      ]
    }
  ) });
};
function he(e, s) {
  const n = 1 - s;
  if (e === "plate_loaded_chest_press") {
    const Q = { x: 204, y: 204 }, w = { x: 256, y: 204 }, L = { x: 260, y: 260 }, G = { x: 282, y: 260 }, T = { x: 196, y: 142 }, H = { x: 198, y: 114 }, D = { x: 158, y: 82 }, Y = 96, X = yt(0.56, 1.18, s), st = {
      x: D.x + Math.cos(X) * Y,
      y: D.y + Math.sin(X) * Y
    }, lt = X + 2.35, A = {
      x: D.x + Math.cos(lt) * 56,
      y: D.y + Math.sin(lt) * 56
    }, rt = Ot(T, st, 44, 42, 1), j = {
      x: D.x + Math.cos(0.56) * Y,
      y: D.y + Math.sin(0.56) * Y
    }, C = {
      x: D.x + Math.cos(1.18) * Y,
      y: D.y + Math.sin(1.18) * Y
    }, xt = V(210, 156, 13 + n * 2, 16, 0.12), it = V(T.x + 2, T.y - 2, 10, 8, 0.1), at = dt(T, rt.mid, 1, 8.5, 0.18, 0.82, 2.5);
    return {
      head: { cx: H.x, cy: H.y, rx: 12, ry: 13, rotDeg: 0 },
      neckD: "M 197 127 L 196 140",
      torsoBackD: "M 188 140 L 196 204",
      torsoFrontD: "M 206 142 C 216 160, 216 184, 212 204",
      datum1: { x1: 184, y1: 136, x2: 192, y2: 204 },
      datum2: { x1: 194, y1: 210, x2: 256, y2: 210 },
      hip: Q,
      knee: w,
      ankle: L,
      footToe: G,
      shoulder: T,
      elbow: rt.mid,
      wrist: rt.end,
      pathD: `M ${C.x.toFixed(1)} ${C.y.toFixed(1)} A ${Y} ${Y} 0 0 0 ${j.x.toFixed(1)} ${j.y.toFixed(1)}`,
      bottomAnchor: C,
      topAnchor: j,
      leverPivot: D,
      leverHandle: rt.end,
      leverHorn: A,
      plateScale: 0.78,
      stackLift: n,
      muscles: { pectorals: xt, anterior_delts: it, triceps: at },
      cueTag: "FIXED LEVER · RETRACTED SHOULDERS"
    };
  }
  if (e === "plate_loaded_row") {
    const Q = { x: 244, y: 206 }, w = { x: 192, y: 206 }, L = { x: 188, y: 262 }, G = { x: 166, y: 262 }, T = { x: 240, y: 142 }, H = { x: 236, y: 114 }, D = { x: 168, y: 84 }, Y = 90, X = yt(0.84, 1.56, s), st = {
      x: D.x + Math.cos(X) * Y,
      y: D.y + Math.sin(X) * Y
    }, lt = X + 1.42, A = {
      x: D.x + Math.cos(lt) * 58,
      y: D.y + Math.sin(lt) * 58
    }, rt = Ot(T, st, 44, 42, -1), j = {
      x: D.x + Math.cos(0.84) * Y,
      y: D.y + Math.sin(0.84) * Y
    }, C = {
      x: D.x + Math.cos(1.56) * Y,
      y: D.y + Math.sin(1.56) * Y
    }, xt = V(248, 166, 12 + n * 2, 18, -0.1), it = V(248, 144, 10, 12, 0.15), at = V(T.x + 6, T.y + 1, 9, 8, 0), pt = dt(T, rt.mid, 1, 7.5, 0.18, 0.82, 2.4);
    return {
      head: { cx: H.x, cy: H.y, rx: 12, ry: 13, rotDeg: 0 },
      neckD: "M 237 127 L 240 140",
      torsoBackD: "M 250 142 C 254 164, 254 186, 252 206",
      torsoFrontD: "M 232 142 L 236 206",
      datum1: { x1: 226, y1: 142, x2: 226, y2: 186 },
      datum2: { x1: 192, y1: 212, x2: 254, y2: 212 },
      hip: Q,
      knee: w,
      ankle: L,
      footToe: G,
      shoulder: T,
      elbow: rt.mid,
      wrist: rt.end,
      pathD: `M ${C.x.toFixed(1)} ${C.y.toFixed(1)} A ${Y} ${Y} 0 0 0 ${j.x.toFixed(1)} ${j.y.toFixed(1)}`,
      bottomAnchor: C,
      topAnchor: j,
      leverPivot: D,
      leverHandle: rt.end,
      leverHorn: A,
      plateScale: 0.76,
      stackLift: n,
      muscles: {
        lats: xt,
        upper_back: it,
        biceps: pt,
        rear_delts: at
      },
      cueTag: "CHEST ANCHORED · ELBOW DRIVE"
    };
  }
  if (e === "plate_loaded_shoulder_press") {
    const Q = { x: 222, y: 208 }, w = { x: 274, y: 208 }, L = { x: 278, y: 264 }, G = { x: 300, y: 264 }, T = { x: 218, y: 144 }, H = { x: 220, y: 116 }, D = { x: 142, y: 138 }, Y = 96, X = yt(-0.66, 0.04, s), st = {
      x: D.x + Math.cos(X) * Y,
      y: D.y + Math.sin(X) * Y
    }, lt = X + 2.65, A = {
      x: D.x + Math.cos(lt) * 52,
      y: D.y + Math.sin(lt) * 52
    }, rt = Ot(T, st, 38, 37, 1), j = {
      x: D.x + Math.cos(-0.66) * Y,
      y: D.y + Math.sin(-0.66) * Y
    }, C = {
      x: D.x + Math.cos(0.04) * Y,
      y: D.y + Math.sin(0.04) * Y
    }, xt = V(T.x + 2, T.y - 2, 11.5, 9, -0.15), it = dt(T, rt.mid, 1, 7.5, 0.18, 0.82, 2.4), at = V(T.x - 8, T.y + 8, 8, 12, 0.15);
    return {
      head: { cx: H.x, cy: H.y, rx: 12, ry: 13, rotDeg: 0 },
      neckD: "M 219 129 L 218 142",
      torsoBackD: "M 210 144 L 214 208",
      torsoFrontD: "M 227 144 C 234 162, 232 186, 229 208",
      datum1: { x1: 205, y1: 138, x2: 209, y2: 208 },
      datum2: { x1: 214, y1: 214, x2: 274, y2: 214 },
      hip: Q,
      knee: w,
      ankle: L,
      footToe: G,
      shoulder: T,
      elbow: rt.mid,
      wrist: rt.end,
      pathD: `M ${C.x.toFixed(1)} ${C.y.toFixed(1)} A ${Y} ${Y} 0 0 0 ${j.x.toFixed(1)} ${j.y.toFixed(1)}`,
      bottomAnchor: C,
      topAnchor: j,
      leverPivot: D,
      leverHandle: rt.end,
      leverHorn: A,
      plateScale: 0.74,
      stackLift: n,
      muscles: { anterior_delts: xt, triceps: it, upper_back: at },
      cueTag: "RIGID TORSO · OVERHEAD ARC"
    };
  }
  if (e === "lat_pulldown") {
    const Q = { x: 256, y: 210 }, w = { x: 204, y: 210 }, L = { x: 200, y: 266 }, G = { x: 178, y: 266 }, T = { x: 268, y: 146 }, H = { x: 268, y: 118 }, D = { x: 242, y: 44 }, Y = { x: 246, y: 74 }, X = { x: 244, y: 148 }, st = Ct(X, Y, s), lt = Ot(T, st, 40, 38, -1), A = V(268, 172, 13 + n * 2, 19, -0.18), rt = V(276, 152, 9, 13, 0.15), j = dt(T, lt.mid, 1, 7.5, 0.18, 0.82, 2.4);
    return {
      head: { cx: H.x, cy: H.y, rx: 12, ry: 13, rotDeg: 6 },
      neckD: "M 268 131 L 268 144",
      torsoBackD: "M 276 146 C 274 168, 268 190, 264 210",
      torsoFrontD: "M 258 146 C 252 168, 250 190, 248 210",
      datum1: { x1: 196, y1: 200, x2: 222, y2: 200 },
      datum2: { x1: 204, y1: 216, x2: 266, y2: 216 },
      hip: Q,
      knee: w,
      ankle: L,
      footToe: G,
      shoulder: T,
      elbow: lt.mid,
      wrist: lt.end,
      pathD: `M ${Y.x} ${Y.y} L ${X.x} ${X.y}`,
      bottomAnchor: Y,
      topAnchor: X,
      plateScale: 0.78,
      pulley: D,
      cableAttach: lt.end,
      stackLift: n,
      muscles: { lats: A, upper_back: rt, biceps: j },
      cueTag: "ELBOWS DOWN · FULL LAT STRETCH"
    };
  }
  if (e === "leg_extension") {
    const Q = { x: 212, y: 196 }, w = { x: 270, y: 196 }, L = 54, G = yt(0.04, 1.57, s), T = {
      x: w.x + Math.cos(G) * L,
      y: w.y + Math.sin(G) * L
    }, H = {
      x: T.x + Math.cos(G - 1.35) * 18,
      y: T.y + Math.sin(G - 1.35) * 18
    }, D = {
      x: w.x + Math.cos(G) * (L - 6),
      y: w.y + Math.sin(G) * (L - 6)
    }, Y = { x: 200, y: 134 }, X = { x: 202, y: 106 }, st = { x: 206, y: 170 }, lt = { x: 230, y: 196 }, A = { x: w.x + Math.cos(0.04) * (L - 6), y: w.y + Math.sin(0.04) * (L - 6) }, rt = { x: w.x + Math.cos(1.57) * (L - 6), y: w.y + Math.sin(1.57) * (L - 6) }, j = dt(Q, w, -1, 12.5 + n * 2, 0.12, 0.86, 2.8), C = V(214, 168, 8, 15, -0.15);
    return {
      head: { cx: X.x, cy: X.y, rx: 12, ry: 13, rotDeg: 0 },
      neckD: "M 201 119 L 200 132",
      torsoBackD: "M 192 134 L 202 196",
      torsoFrontD: "M 210 136 C 218 156, 220 176, 218 196",
      datum1: { x1: 188, y1: 130, x2: 198, y2: 196 },
      datum2: { x1: 204, y1: 202, x2: 270, y2: 202 },
      hip: Q,
      knee: w,
      ankle: T,
      footToe: H,
      shoulder: Y,
      elbow: st,
      wrist: lt,
      pathD: `M ${rt.x.toFixed(1)} ${rt.y.toFixed(1)} A ${L - 6} ${L - 6} 0 0 0 ${A.x.toFixed(1)} ${A.y.toFixed(1)}`,
      bottomAnchor: rt,
      topAnchor: A,
      plateScale: 0.78,
      pulley: { x: 116, y: 236 },
      cableAttach: { x: w.x - 10, y: w.y + 18 },
      rollerPos: D,
      stackLift: n,
      muscles: { quads: j, core: C },
      cueTag: "FIXED KNEE PIVOT · PURE QUAD LOCKOUT"
    };
  }
  if (e === "leg_curl") {
    const Q = { x: 158, y: 186 }, w = { x: 188, y: 196 }, L = { x: 174, y: 218 }, G = { x: 162, y: 232 }, T = { x: 252, y: 202 }, H = { x: 308, y: 208 }, D = 54, Y = yt(-2.12, 0.08, s), X = {
      x: H.x + Math.cos(Y) * D,
      y: H.y + Math.sin(Y) * D
    }, st = {
      x: X.x + Math.cos(Y + 1.35) * 16,
      y: X.y + Math.sin(Y + 1.35) * 16
    }, lt = {
      x: H.x + Math.cos(Y) * (D - 6),
      y: H.y + Math.sin(Y) * (D - 6)
    }, A = { x: H.x + Math.cos(-2.12) * (D - 6), y: H.y + Math.sin(-2.12) * (D - 6) }, rt = { x: H.x + Math.cos(0.08) * (D - 6), y: H.y + Math.sin(0.08) * (D - 6) }, j = dt(T, H, -1, 12 + n * 2.2, 0.12, 0.86, 2.8), C = V(T.x - 4, T.y - 8, 15, 9, 0.12);
    return {
      head: { cx: Q.x, cy: Q.y, rx: 13, ry: 11.5, rotDeg: 14 },
      neckD: "M 170 192 L 184 196",
      torsoBackD: "M 184 190 C 208 188, 232 192, 254 196",
      torsoFrontD: "M 184 206 C 208 210, 232 210, 252 208",
      datum1: { x1: 180, y1: 214, x2: 306, y2: 214 },
      datum2: { x1: 308, y1: 144, x2: 308, y2: 218 },
      hip: T,
      knee: H,
      ankle: X,
      footToe: st,
      shoulder: w,
      elbow: L,
      wrist: G,
      pathD: `M ${rt.x.toFixed(1)} ${rt.y.toFixed(1)} A ${D - 6} ${D - 6} 0 0 0 ${A.x.toFixed(1)} ${A.y.toFixed(1)}`,
      bottomAnchor: rt,
      topAnchor: A,
      plateScale: 0.78,
      pulley: { x: 116, y: 236 },
      cableAttach: { x: H.x - 10, y: H.y + 18 },
      rollerPos: lt,
      stackLift: n,
      muscles: { hamstrings: j, glutes: C },
      cueTag: "HIPS FLAT · FIXED KNEE PIVOT"
    };
  }
  const y = e === "plate_loaded_hip_thrust", O = { x: 162, y: 188 }, W = { x: 308, y: 266 }, v = { x: 332, y: 266 }, u = 78, i = 68, x = 72, d = yt(0.04, 0.68, s), f = {
    x: O.x + Math.cos(d) * u,
    y: O.y + Math.sin(d) * u
  }, E = Ot(f, W, i, x, -1).mid, M = {
    x: O.x - Math.cos(d) * 14,
    y: O.y - Math.sin(d) * 14
  }, k = {
    x: M.x - Math.cos(d) * 24 + 4,
    y: M.y - Math.sin(d) * 24 - 8
  }, P = -8, B = {
    x: O.x + Math.cos(0.04) * u,
    y: O.y + Math.sin(0.04) * u + P
  }, m = {
    x: O.x + Math.cos(0.68) * u,
    y: O.y + Math.sin(0.68) * u + P
  }, p = { x: f.x, y: f.y + P }, F = Ot(M, p, 46, 44, 1), R = -Math.sin(d), z = Math.cos(d), ut = `M ${(M.x + R * 7).toFixed(1)} ${(M.y + z * 7).toFixed(1)} L ${(f.x + R * 8).toFixed(1)} ${(f.y + z * 8).toFixed(1)}`, tt = `M ${(M.x - R * 8).toFixed(1)} ${(M.y - z * 8).toFixed(1)} L ${(f.x - R * 8).toFixed(1)} ${(f.y - z * 8).toFixed(1)}`, J = V(f.x - 4, f.y + 7, 16 + n * 2, 11.5, d * 0.5), K = dt(f, E, 1, 9.5, 0.16, 0.84, 2.8), nt = dt(f, E, -1, 9.5, 0.16, 0.84, 2.8), U = { x: 318, y: 244 }, et = {
    x: f.x - (U.x - f.x) * 0.58,
    y: f.y - (U.y - f.y) * 0.58 - 10
  };
  return {
    head: { cx: k.x, cy: k.y, rx: 12.5, ry: 13.5, rotDeg: d * 180 / Math.PI - 12 },
    neckD: `M ${(k.x + 8).toFixed(1)} ${(k.y + 8).toFixed(1)} L ${M.x.toFixed(1)} ${M.y.toFixed(1)}`,
    torsoBackD: ut,
    torsoFrontD: tt,
    datum1: { x1: 146, y1: 196, x2: 178, y2: 196 },
    // Minimalist scapula pivot datum
    datum2: { x1: 274, y1: 268, x2: 344, y2: 268 },
    // Planted feet floor datum
    hip: f,
    knee: E,
    ankle: W,
    footToe: v,
    shoulder: M,
    elbow: F.mid,
    wrist: F.end,
    pathD: `M ${m.x.toFixed(1)} ${m.y.toFixed(1)} A ${u} ${u} 0 0 0 ${B.x.toFixed(1)} ${B.y.toFixed(1)}`,
    bottomAnchor: m,
    topAnchor: B,
    barPos: y ? void 0 : p,
    leverPivot: y ? U : void 0,
    leverHandle: y ? p : void 0,
    leverHorn: y ? et : void 0,
    plateScale: y ? 0.78 : 0.86,
    stackLift: n,
    muscles: { glutes: J, hamstrings: K, quads: nt },
    cueTag: y ? "PLATE-LOADED LEVER · VERTICAL SHINS" : "BAR OVER HIPS · TABLETOP LOCKOUT"
  };
}
const Re = ({
  exercise: e,
  plates: s,
  stackWeightKg: n,
  addonPlateKg: y = 0,
  primaryColor: O,
  secondaryColor: W,
  strokeColor: v = "#e2e8f0",
  showPrimaryMuscle: u,
  showSecondaryMuscle: i,
  pulsePrimary: x,
  pulseSecondary: d,
  showPath: f = !0,
  isPlaying: _,
  phase: E,
  className: M = ""
}) => {
  const k = r(null), P = r(null), B = r(null), m = r(null), p = r(null), F = r(null), R = r(null), z = r(null), ut = r(null), tt = r(null), J = r(null), K = r(null), nt = r(null), U = r(null), et = r(null), Q = r(null), w = r(null), L = r(null), G = r(null), T = r(null), H = r(null), D = r(null), Y = r(null), X = r(null), st = r(null), lt = r(null), A = r(null), rt = r(null), j = r(null), C = r(null), xt = r(null), it = r({}), at = r(E === "bottom" ? 1 : 0), pt = r(0), mt = r(null), gt = r(null), Ft = 38, vt = 46, Mt = Ft + vt / 2, ft = 3.6, At = ft + 1.4, Et = 266, $t = Et - Nt * At, q = 26, o = (Z, b, wt) => {
    Z && (Z.setAttribute("x1", b.x.toFixed(1)), Z.setAttribute("y1", b.y.toFixed(1)), Z.setAttribute("x2", wt.x.toFixed(1)), Z.setAttribute("y2", wt.y.toFixed(1)));
  }, h = (Z) => {
    const b = he(e.id, Z);
    if (k.current && (k.current.setAttribute("cx", b.head.cx.toFixed(1)), k.current.setAttribute("cy", b.head.cy.toFixed(1)), k.current.setAttribute("rx", b.head.rx.toFixed(1)), k.current.setAttribute("ry", b.head.ry.toFixed(1)), k.current.setAttribute(
      "transform",
      b.head.rotDeg ? `rotate(${b.head.rotDeg.toFixed(1)} ${b.head.cx.toFixed(1)} ${b.head.cy.toFixed(1)})` : ""
    )), P.current && P.current.setAttribute("d", b.neckD), B.current && B.current.setAttribute("d", b.torsoBackD), m.current && m.current.setAttribute("d", b.torsoFrontD), p.current && (p.current.setAttribute("x1", String(b.datum1.x1)), p.current.setAttribute("y1", String(b.datum1.y1)), p.current.setAttribute("x2", String(b.datum1.x2)), p.current.setAttribute("y2", String(b.datum1.y2))), F.current && (F.current.setAttribute("x1", String(b.datum2.x1)), F.current.setAttribute("y1", String(b.datum2.y1)), F.current.setAttribute("x2", String(b.datum2.x2)), F.current.setAttribute("y2", String(b.datum2.y2))), o(R.current, b.hip, b.knee), o(z.current, b.knee, b.ankle), o(ut.current, b.ankle, b.footToe), tt.current && (tt.current.setAttribute("cx", b.knee.x.toFixed(1)), tt.current.setAttribute("cy", b.knee.y.toFixed(1))), o(J.current, b.shoulder, b.elbow), o(K.current, b.shoulder, b.elbow), o(nt.current, b.elbow, b.wrist), o(U.current, b.elbow, b.wrist), et.current && (et.current.setAttribute("cx", b.shoulder.x.toFixed(1)), et.current.setAttribute("cy", b.shoulder.y.toFixed(1))), Q.current && (Q.current.setAttribute("cx", b.elbow.x.toFixed(1)), Q.current.setAttribute("cy", b.elbow.y.toFixed(1))), w.current && (w.current.setAttribute("cx", b.wrist.x.toFixed(1)), w.current.setAttribute("cy", b.wrist.y.toFixed(1))), L.current && L.current.setAttribute("d", b.pathD), G.current && (G.current.setAttribute("cx", b.topAnchor.x.toFixed(1)), G.current.setAttribute("cy", b.topAnchor.y.toFixed(1)), G.current.setAttribute("fill", Z < 0.2 ? "var(--primary-muscle)" : "var(--stroke)"), G.current.setAttribute("fill-opacity", Z < 0.2 ? "0.95" : "0.35")), T.current && (T.current.setAttribute("cx", b.bottomAnchor.x.toFixed(1)), T.current.setAttribute("cy", b.bottomAnchor.y.toFixed(1)), T.current.setAttribute("fill", Z > 0.8 ? "var(--primary-muscle)" : "var(--stroke)"), T.current.setAttribute("fill-opacity", Z > 0.8 ? "0.95" : "0.35")), b.barPos && D.current && D.current.setAttribute(
      "transform",
      `translate(${b.barPos.x.toFixed(2)}, ${b.barPos.y.toFixed(2)})`
    ), b.leverPivot && b.leverHandle && b.leverHorn && (o(Y.current, b.leverPivot, b.leverHandle), o(X.current, b.leverPivot, b.leverHorn), lt.current && (lt.current.setAttribute("cx", b.leverHandle.x.toFixed(1)), lt.current.setAttribute("cy", b.leverHandle.y.toFixed(1))), st.current && st.current.setAttribute(
      "transform",
      `translate(${b.leverHorn.x.toFixed(2)}, ${b.leverHorn.y.toFixed(2)})`
    )), e.loadType === "iron_stack" && b.pulley && b.cableAttach) {
      const wt = b.stackLift * q, N = $t - wt;
      if (A.current && A.current.setAttribute(
        "transform",
        `translate(0, ${(-wt).toFixed(2)})`
      ), o(rt.current, b.pulley, b.cableAttach), j.current) {
        const $ = e.id === "lat_pulldown" ? 44 : 52;
        j.current.setAttribute(
          "d",
          `M ${b.pulley.x.toFixed(1)} ${b.pulley.y.toFixed(1)} L ${b.pulley.x.toFixed(1)} ${$} L ${Mt} ${$} L ${Mt} ${N.toFixed(1)}`
        );
      }
      b.rollerPos && (o(C.current, b.knee, b.rollerPos), xt.current && (xt.current.setAttribute("cx", b.rollerPos.x.toFixed(1)), xt.current.setAttribute("cy", b.rollerPos.y.toFixed(1))));
    }
    for (const [wt, N] of Object.entries(b.muscles)) {
      const $ = it.current[wt];
      $ && N && $.setAttribute("d", N);
    }
    H.current && (H.current.textContent = Z > 0.82 ? `BOTTOM · ${e.phaseLabels.bottom.toUpperCase()}` : Z < 0.18 ? `TOP · ${e.phaseLabels.top.toUpperCase()}` : "MID-RANGE · TEMPO");
  };
  Tt(() => {
    pt.current = 0, at.current = E === "bottom" ? 1 : 0, h(at.current);
  }, [e.id]), Tt(() => {
    h(at.current);
    const Z = 2900, b = (wt) => {
      const N = mt.current !== null ? Math.min(50, wt - mt.current) : 16;
      if (mt.current = wt, E === "auto") {
        if (_) {
          pt.current += N;
          const Dt = It(pt.current / Z);
          at.current += (Dt - at.current) * Math.min(1, N * 0.025), h(at.current), gt.current = requestAnimationFrame(b);
        }
        return;
      }
      const $ = E === "bottom" ? 1 : 0, S = $ - at.current;
      Math.abs(S) > 15e-4 ? (at.current += S * Math.min(1, N * 0.015), h(at.current), gt.current = requestAnimationFrame(b)) : (at.current = $, h($));
    };
    return mt.current = null, (E !== "auto" || _) && (gt.current = requestAnimationFrame(b)), () => {
      gt.current !== null && cancelAnimationFrame(gt.current), mt.current = null;
    };
  }, [e.id, _, E, n, y]);
  const c = he(e.id, at.current), ct = Math.max(0.5, n + y), g = pe(ct), a = re(g), l = oe[a].stroke, ot = y === 2.5 ? "#52525b" : "#f97316", bt = {
    "--primary-muscle": O,
    "--secondary-muscle": W,
    "--stroke": v
  }, ht = (Z, b) => {
    const wt = Z - 1, N = $t + wt * At;
    return /* @__PURE__ */ I("g", { children: [
      /* @__PURE__ */ t(
        "rect",
        {
          x: Ft,
          y: N,
          width: vt,
          height: ft,
          rx: "1",
          fill: b ? "#111827" : "#090e1a",
          stroke: b ? "#64748b" : "#334155",
          strokeOpacity: b ? 0.85 : 0.45,
          strokeWidth: b ? 1.1 : 0.8
        }
      ),
      Z === g && /* @__PURE__ */ I("g", { children: [
        /* @__PURE__ */ t(
          "line",
          {
            x1: Ft - 9,
            y1: N + ft / 2,
            x2: Ft + 3,
            y2: N + ft / 2,
            stroke: l,
            strokeWidth: "2.4",
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ t("circle", { cx: Ft - 10, cy: N + ft / 2, r: "3", fill: l }),
        /* @__PURE__ */ t("circle", { cx: Mt, cy: N + ft / 2, r: "1.6", fill: l })
      ] })
    ] }, Z);
  };
  return /* @__PURE__ */ t("div", { className: `relative w-full ${M}`, children: /* @__PURE__ */ I(
    "svg",
    {
      viewBox: "0 0 420 300",
      className: "w-full h-auto select-none",
      style: bt,
      role: "img",
      "aria-label": `${e.name} minimalist machine animation`,
      children: [
        /* @__PURE__ */ t("defs", { children: /* @__PURE__ */ t("filter", { id: "plateShadow", x: "-25%", y: "-25%", width: "150%", height: "150%", children: /* @__PURE__ */ t(
          "feDropShadow",
          {
            dx: "0",
            dy: "3",
            stdDeviation: "3",
            floodColor: "#000000",
            floodOpacity: "0.55"
          }
        ) }) }),
        /* @__PURE__ */ I("g", { opacity: "0.72", children: [
          /* @__PURE__ */ I(
            "text",
            {
              ref: H,
              x: "16",
              y: "22",
              fill: "var(--stroke)",
              fontSize: "10",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              letterSpacing: "0.06em",
              children: [
                "TOP · ",
                e.phaseLabels.top.toUpperCase()
              ]
            }
          ),
          /* @__PURE__ */ t(
            "text",
            {
              x: "404",
              y: "22",
              textAnchor: "end",
              fill: "var(--stroke)",
              opacity: "0.55",
              fontSize: "9.5",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              children: c.cueTag
            }
          )
        ] }),
        /* @__PURE__ */ I(
          "g",
          {
            id: "layer-bar-path",
            "data-layer": "path",
            opacity: f ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: [
              /* @__PURE__ */ t(
                "path",
                {
                  ref: L,
                  d: c.pathD,
                  fill: "none",
                  stroke: "var(--stroke)",
                  strokeOpacity: "0.3",
                  strokeWidth: "1.5",
                  strokeDasharray: "4 4"
                }
              ),
              /* @__PURE__ */ t("circle", { ref: G, cx: c.topAnchor.x, cy: c.topAnchor.y, r: "3.2", fill: "var(--stroke)", fillOpacity: "0.35" }),
              /* @__PURE__ */ t("circle", { ref: T, cx: c.bottomAnchor.x, cy: c.bottomAnchor.y, r: "3.2", fill: "var(--stroke)", fillOpacity: "0.35" })
            ]
          }
        ),
        e.loadType === "iron_stack" && c.pulley && c.cableAttach && /* @__PURE__ */ I("g", { id: "layer-stack", "data-layer": "iron-stack", children: [
          /* @__PURE__ */ t(
            "line",
            {
              x1: Ft - 5,
              y1: Et + 4,
              x2: Ft + vt + 5,
              y2: Et + 4,
              stroke: "var(--stroke)",
              strokeOpacity: "0.22",
              strokeWidth: "1.5"
            }
          ),
          /* @__PURE__ */ t("g", { children: Array.from(
            { length: Nt - g },
            (Z, b) => ht(g + 1 + b, !1)
          ) }),
          /* @__PURE__ */ I("g", { ref: A, children: [
            y > 0 && /* @__PURE__ */ t(
              "rect",
              {
                x: Ft + vt * 0.16,
                y: $t - 5.5,
                width: vt * 0.68,
                height: 3.6,
                rx: "1",
                fill: y === 2.5 ? "#18181b" : ot,
                fillOpacity: y === 2.5 ? 0.9 : 0.25,
                stroke: ot,
                strokeWidth: "1.2"
              }
            ),
            Array.from({ length: g }, (Z, b) => ht(b + 1, !0))
          ] }),
          /* @__PURE__ */ I(
            "text",
            {
              x: Mt,
              y: Et + 18,
              textAnchor: "middle",
              fill: l,
              fontSize: "9.5",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontWeight: "600",
              children: [
                Number(ct.toFixed(2)),
                " KG"
              ]
            }
          ),
          /* @__PURE__ */ t(
            "path",
            {
              ref: j,
              d: `M ${c.pulley.x} ${c.pulley.y} L ${c.pulley.x} 48 L ${Mt} 48 L ${Mt} ${$t}`,
              fill: "none",
              stroke: "var(--stroke)",
              strokeOpacity: "0.38",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }
          ),
          /* @__PURE__ */ t(
            "line",
            {
              ref: rt,
              x1: c.pulley.x,
              y1: c.pulley.y,
              x2: c.cableAttach.x,
              y2: c.cableAttach.y,
              stroke: "var(--stroke)",
              strokeOpacity: "0.65",
              strokeWidth: "1.7",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ t("circle", { cx: c.pulley.x, cy: c.pulley.y, r: "7", fill: "#020617", stroke: "var(--stroke)", strokeWidth: "2" }),
          /* @__PURE__ */ t("circle", { cx: c.pulley.x, cy: c.pulley.y, r: "2.1", fill: l }),
          c.rollerPos && /* @__PURE__ */ I("g", { children: [
            /* @__PURE__ */ t(
              "line",
              {
                ref: C,
                x1: c.knee.x,
                y1: c.knee.y,
                x2: c.rollerPos.x,
                y2: c.rollerPos.y,
                stroke: l,
                strokeOpacity: "0.4",
                strokeWidth: "2.4",
                strokeDasharray: "3 3"
              }
            ),
            /* @__PURE__ */ t(
              "circle",
              {
                ref: xt,
                cx: c.rollerPos.x,
                cy: c.rollerPos.y,
                r: "6.2",
                fill: "#020617",
                stroke: l,
                strokeWidth: "2.3"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ I(
          "g",
          {
            id: "layer-outline",
            "data-layer": "outline",
            fill: "none",
            stroke: "var(--stroke)",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
              /* @__PURE__ */ t("line", { ref: p, x1: c.datum1.x1, y1: c.datum1.y1, x2: c.datum1.x2, y2: c.datum1.y2, strokeOpacity: "0.22", strokeWidth: "1.6" }),
              /* @__PURE__ */ t("line", { ref: F, x1: c.datum2.x1, y1: c.datum2.y1, x2: c.datum2.x2, y2: c.datum2.y2, strokeOpacity: "0.22", strokeWidth: "1.6" }),
              /* @__PURE__ */ t("ellipse", { ref: k, cx: c.head.cx, cy: c.head.cy, rx: c.head.rx, ry: c.head.ry, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("path", { ref: P, d: c.neckD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("path", { ref: B, d: c.torsoBackD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("path", { ref: m, d: c.torsoFrontD, strokeWidth: "2.2" }),
              /* @__PURE__ */ t("line", { ref: R, x1: c.hip.x, y1: c.hip.y, x2: c.knee.x, y2: c.knee.y, strokeWidth: "2.4", strokeOpacity: "0.88" }),
              /* @__PURE__ */ t("line", { ref: z, x1: c.knee.x, y1: c.knee.y, x2: c.ankle.x, y2: c.ankle.y, strokeWidth: "2.3", strokeOpacity: "0.85" }),
              /* @__PURE__ */ t("line", { ref: ut, x1: c.ankle.x, y1: c.ankle.y, x2: c.footToe.x, y2: c.footToe.y, strokeWidth: "2.2", strokeOpacity: "0.72" }),
              /* @__PURE__ */ t("circle", { ref: tt, cx: c.knee.x, cy: c.knee.y, r: "3", fill: "#020617", strokeWidth: "2" }),
              /* @__PURE__ */ t("line", { ref: J, x1: c.shoulder.x, y1: c.shoulder.y, x2: c.elbow.x, y2: c.elbow.y, strokeWidth: "7", strokeOpacity: "0.14" }),
              /* @__PURE__ */ t("line", { ref: K, x1: c.shoulder.x, y1: c.shoulder.y, x2: c.elbow.x, y2: c.elbow.y, strokeWidth: "2.4" }),
              /* @__PURE__ */ t("line", { ref: nt, x1: c.elbow.x, y1: c.elbow.y, x2: c.wrist.x, y2: c.wrist.y, strokeWidth: "6", strokeOpacity: "0.14" }),
              /* @__PURE__ */ t("line", { ref: U, x1: c.elbow.x, y1: c.elbow.y, x2: c.wrist.x, y2: c.wrist.y, strokeWidth: "2.3" }),
              /* @__PURE__ */ t("circle", { ref: et, cx: c.shoulder.x, cy: c.shoulder.y, r: "3", fill: "var(--stroke)", fillOpacity: "0.38", strokeWidth: "1.2" }),
              /* @__PURE__ */ t("circle", { ref: Q, cx: c.elbow.x, cy: c.elbow.y, r: "3.2", fill: "#020617", strokeWidth: "2" }),
              /* @__PURE__ */ t("circle", { ref: w, cx: c.wrist.x, cy: c.wrist.y, r: "4.8", fill: "#020617", strokeWidth: "2.1" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "g",
          {
            id: "layer-secondary-muscle",
            "data-layer": "secondary-muscle",
            opacity: i ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: e.secondaryMuscles.map((Z) => /* @__PURE__ */ t(
              "path",
              {
                ref: (b) => {
                  it.current[Z] = b;
                },
                d: c.muscles[Z] || "",
                fill: "var(--secondary-muscle)",
                fillOpacity: d ? void 0 : 0.6,
                stroke: "var(--secondary-muscle)",
                strokeWidth: "1.35",
                strokeOpacity: "0.95",
                className: d ? "muscle-pulse-secondary" : void 0
              },
              `${e.id}-sec-${Z}`
            ))
          }
        ),
        /* @__PURE__ */ t(
          "g",
          {
            id: "layer-primary-muscle",
            "data-layer": "primary-muscle",
            opacity: u ? 1 : 0,
            style: { transition: "opacity 180ms ease" },
            children: e.primaryMuscles.map((Z) => /* @__PURE__ */ t(
              "path",
              {
                ref: (b) => {
                  it.current[Z] = b;
                },
                d: c.muscles[Z] || "",
                fill: "var(--primary-muscle)",
                fillOpacity: x ? void 0 : 0.8,
                stroke: "var(--primary-muscle)",
                strokeWidth: "1.6",
                strokeOpacity: "1",
                className: x ? "muscle-pulse-primary" : void 0
              },
              `${e.id}-pri-${Z}`
            ))
          }
        ),
        e.loadType === "barbell" && c.barPos && /* @__PURE__ */ t("g", { id: "layer-equipment", "data-layer": "equipment", children: /* @__PURE__ */ t(
          "g",
          {
            ref: D,
            transform: `translate(${c.barPos.x.toFixed(1)}, ${c.barPos.y.toFixed(1)})`,
            children: /* @__PURE__ */ t(zt, { plates: s, scale: c.plateScale })
          }
        ) }),
        e.loadType === "plate_loaded" && c.leverPivot && c.leverHandle && c.leverHorn && /* @__PURE__ */ I("g", { id: "layer-equipment", "data-layer": "equipment", children: [
          /* @__PURE__ */ t(
            "line",
            {
              ref: X,
              x1: c.leverPivot.x,
              y1: c.leverPivot.y,
              x2: c.leverHorn.x,
              y2: c.leverHorn.y,
              stroke: "var(--stroke)",
              strokeOpacity: "0.6",
              strokeWidth: "3",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ t(
            "line",
            {
              ref: Y,
              x1: c.leverPivot.x,
              y1: c.leverPivot.y,
              x2: c.leverHandle.x,
              y2: c.leverHandle.y,
              stroke: "var(--stroke)",
              strokeOpacity: "0.86",
              strokeWidth: "3.2",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ t(
            "circle",
            {
              cx: c.leverPivot.x,
              cy: c.leverPivot.y,
              r: "5",
              fill: "#020617",
              stroke: "var(--stroke)",
              strokeOpacity: "0.7",
              strokeWidth: "2"
            }
          ),
          /* @__PURE__ */ t(
            "circle",
            {
              ref: lt,
              cx: c.leverHandle.x,
              cy: c.leverHandle.y,
              r: "5.8",
              fill: "#020617",
              stroke: "var(--stroke)",
              strokeWidth: "2.2"
            }
          ),
          /* @__PURE__ */ t(
            "g",
            {
              ref: st,
              transform: `translate(${c.leverHorn.x.toFixed(1)}, ${c.leverHorn.y.toFixed(1)})`,
              children: /* @__PURE__ */ t(zt, { plates: s, scale: c.plateScale })
            }
          )
        ] })
      ]
    }
  ) });
}, Ze = ({
  exerciseId: e,
  weightKg: s,
  barWeightKg: n,
  plates: y,
  addonPlateKg: O = 0,
  assistanceBands: W,
  primaryColor: v,
  secondaryColor: u,
  strokeColor: i,
  showPrimaryMuscle: x = !0,
  showSecondaryMuscle: d = !0,
  pulsePrimary: f = !0,
  pulseSecondary: _ = !1,
  showPath: E = !0,
  isPlaying: M = !0,
  phase: k = "auto",
  className: P = ""
}) => {
  const B = e in Zt, m = e in te, p = Ht(() => {
    if (y) return y;
    if (B)
      return Gt(s ?? 100, n ?? 20).plates;
    if (!m && e in qt) {
      const R = qt[e], z = n ?? (R.loadType === "barbell" ? 20 : 0), ut = s ?? (R.loadType === "barbell" ? 100 : 80);
      return Gt(ut, z).plates;
    }
    return [];
  }, [y, B, m, e, n, s]);
  if (B) {
    const R = Zt[e];
    return /* @__PURE__ */ t(
      De,
      {
        exercise: R,
        plates: p,
        primaryColor: v ?? R.colorOverrides.primary,
        secondaryColor: u ?? R.colorOverrides.secondary,
        strokeColor: i ?? R.colorOverrides.stroke,
        showPrimaryMuscle: x,
        showSecondaryMuscle: d,
        pulsePrimary: f,
        pulseSecondary: _,
        showBarPath: E,
        isPlaying: M,
        phase: k,
        className: P
      }
    );
  }
  if (m) {
    const R = te[e];
    return /* @__PURE__ */ t(
      Pe,
      {
        exercise: R,
        stackWeightKg: s ?? R.defaultStackPlates * 5,
        addonPlateKg: O,
        primaryColor: v ?? R.colorOverrides.primary,
        secondaryColor: u ?? R.colorOverrides.secondary,
        strokeColor: i ?? R.colorOverrides.stroke,
        showPrimaryMuscle: x,
        showSecondaryMuscle: d,
        pulsePrimary: f,
        pulseSecondary: _,
        showPullPath: E,
        isPlaying: M,
        phase: k,
        className: P
      }
    );
  }
  if (e in ee) {
    const R = ee[e];
    return /* @__PURE__ */ t(
      Oe,
      {
        exercise: R,
        dumbbellKg: s ?? R.defaultDumbbellKg,
        primaryColor: v ?? R.colorOverrides.primary,
        secondaryColor: u ?? R.colorOverrides.secondary,
        strokeColor: i ?? R.colorOverrides.stroke,
        showPrimaryMuscle: x,
        showSecondaryMuscle: d,
        pulsePrimary: f,
        pulseSecondary: _,
        showPath: E,
        isPlaying: M,
        phase: k,
        className: P
      }
    );
  }
  if (e in Jt) {
    const R = Jt[e], z = y ?? (s !== void 0 ? Gt(s * 2, 0).plates : R.defaultAddedPlates);
    return /* @__PURE__ */ t(
      Se,
      {
        exercise: R,
        addedPlates: z,
        assistanceBands: W ?? R.defaultAssistanceBands,
        primaryColor: v ?? R.colorOverrides.primary,
        secondaryColor: u ?? R.colorOverrides.secondary,
        strokeColor: i ?? R.colorOverrides.stroke,
        showPrimaryMuscle: x,
        showSecondaryMuscle: d,
        pulsePrimary: f,
        pulseSecondary: _,
        showPath: E,
        isPlaying: M,
        phase: k,
        className: P
      }
    );
  }
  const F = qt[e];
  return /* @__PURE__ */ t(
    Re,
    {
      exercise: F,
      plates: p,
      stackWeightKg: s ?? F.defaultStackPlates * 5,
      addonPlateKg: O,
      primaryColor: v ?? F.colorOverrides.primary,
      secondaryColor: u ?? F.colorOverrides.secondary,
      strokeColor: i ?? F.colorOverrides.stroke,
      showPrimaryMuscle: x,
      showSecondaryMuscle: d,
      pulsePrimary: f,
      pulseSecondary: _,
      showPath: E,
      isPlaying: M,
      phase: k,
      className: P
    }
  );
};
export {
  Fe as ASSISTANCE_BAND_OPTIONS,
  ge as AVAILABLE_PLATE_WEIGHTS,
  we as BAND_BY_KG,
  Zt as BARBELL_EXERCISES,
  Be as BARBELL_EXERCISE_LIST,
  Ye as BODYWEIGHT_CATEGORIES,
  Jt as BODYWEIGHT_EXERCISES,
  Ie as BODYWEIGHT_EXERCISE_LIST,
  De as BarbellExerciseRenderer,
  Se as BodyweightExerciseRenderer,
  Ge as CABLE_CATEGORIES,
  te as CABLE_EXERCISES,
  ze as CABLE_EXERCISE_LIST,
  qe as CABLE_MUSCLE_LABELS,
  Pe as CableExerciseRenderer,
  Qe as DUMBBELL_CATEGORIES,
  ee as DUMBBELL_EXERCISES,
  Xe as DUMBBELL_EXERCISE_LIST,
  je as DUMBBELL_WEIGHT_PRESETS,
  Oe as DumbbellExerciseRenderer,
  He as EXERCISE_CATEGORIES,
  Ze as ExerciseAnimation,
  _t as IPF_PLATE_COLORS,
  Ue as KG_PER_STACK_PLATE,
  Ke as MACHINE_CATEGORIES,
  qt as MACHINE_EXERCISES,
  Ve as MACHINE_EXERCISE_LIST,
  xe as MAX_STACK_KG,
  Te as MUSCLE_LABELS,
  Re as MachineExerciseRenderer,
  me as PLATE_PRESETS,
  Ne as PLATE_PRESET_LIST,
  zt as PlateStackGraphic,
  oe as STACK_ZONE_COLORS,
  Nt as TOTAL_STACK_PLATES,
  Gt as calculatePlatesForWeight,
  re as getStackPlateZone,
  Ae as plateRadius,
  pe as weightToStackPlates
};
