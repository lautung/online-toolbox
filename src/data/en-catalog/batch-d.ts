import type { EnToolCopy } from "./types";
import type { SlugsIn } from "../tool-slugs";

/** 英文目录文案 · 批次 D：nav / ee / electrician / electrical（47 个速查与工程估算工具）。 */
export const enCatalogD: Record<
  SlugsIn<"nav" | "ee" | "electrician" | "electrical">,
  EnToolCopy
> = {
  "cn-mirrors": {
    title: "China Mirror Sources",
    description:
      "Copy-ready pip, npm, Ubuntu, and Docker mirror configs for 17 tools across 8 major mirrors such as Tsinghua, Aliyun, Huawei, and Tencent",
    keywords: [
      "mirrors",
      "china mirrors",
      "pip mirror",
      "npm mirror",
      "docker mirror",
      "apt mirror",
    ],
  },
  "cn-dns": {
    title: "Public DNS Reference",
    description:
      "Compare 9 public DNS providers with IPv4, IPv6, DoH, and DoT addresses, then copy configs for macOS, Windows, Linux, or a router",
    keywords: ["dns", "public dns", "doh", "dot", "ipv6", "dns servers"],
  },
  "http-headers": {
    title: "HTTP Headers Reference",
    description:
      "Browse 70+ request and response headers in 11 groups covering caching, CORS, CSP, HSTS, Cookie, and auth, each with an example value and MDN link",
    keywords: ["http headers", "headers", "cors", "csp", "hsts", "cache-control", "mdn"],
  },
  "cn-ntp": {
    title: "Public NTP Time Sources",
    description:
      "Compare 10 NTP sources such as Aliyun, Tencent, Huawei, NTSC, Cloudflare NTS, and Google, and generate macOS, Windows, chrony, timesyncd, or OpenWrt configs",
    keywords: ["ntp", "time server", "nts", "chrony", "timesyncd", "openwrt"],
  },
  ports: {
    title: "TCP/UDP Port Table",
    description:
      "Look up 130+ common ports in 12 groups, from HTTP 80 and SSH 22 to MySQL 3306, Redis 6379, and Kubernetes 6443, with public-exposure risk flags",
    keywords: ["ports", "tcp ports", "udp ports", "port numbers", "network"],
  },
  "llm-api": {
    title: "LLM API Reference",
    description:
      "Compare 50+ models from 13 vendors such as GPT-5, Claude, Gemini, DeepSeek, Qwen, and Kimi by model ID, endpoint, context, price, vision, tools, and caching",
    keywords: ["llm", "api", "model id", "endpoint", "context window", "gpt-5", "claude"],
  },
  "ohms-law": {
    title: "Ohm's Law Calculator",
    description:
      "Solve for the remaining two of V, I, R, and P from any two known values, check three-value consistency, and accept notation such as 4k7 and 3V3",
    keywords: ["ohms law", "ohm", "voltage", "current", "resistance", "power"],
  },
  "voltage-divider": {
    title: "Voltage Divider Calculator",
    description:
      "Compute Vout from Vin and R1/R2 or solve R2 for a target Vout, resolve LDO feedback dividers, and round to E24 or E96 values with combination suggestions",
    keywords: ["voltage divider", "divider", "ldo feedback", "e24", "e96", "resistor"],
  },
  "led-resistor": {
    title: "LED Resistor Calculator",
    description:
      "Compute R = (Vs - N·Vf)/If, pick the nearest E24 value that avoids overcurrent, and show actual current, resistor power, LED dissipation, and Vf by color",
    keywords: ["led resistor", "current limiting", "led", "forward voltage", "e24"],
  },
  "resistor-color-code": {
    title: "Resistor Color Code",
    description:
      "Convert 4-, 5-, or 6-band color codes to and from resistance values, showing tolerance, temperature coefficient, and the nominal range",
    keywords: ["resistor color code", "color code", "resistor", "bands", "tolerance"],
  },
  "e-series": {
    title: "E-Series Standard Resistors",
    description:
      "Find the nearest E6, E12, E24, E48, E96, or E192 value with neighbors and percent error, plus series and parallel pairs of two E24 resistors",
    keywords: ["e-series", "e24", "e96", "e192", "standard resistor", "preferred number"],
  },
  "energy-storage": {
    title: "Capacitor and Inductor Energy",
    description:
      "Compute E = ½CV², Q = CV, and E = ½LI² in separate capacitor and inductor panels to estimate hold-up, surge, and freewheel energy",
    keywords: ["energy storage", "capacitor energy", "inductor energy", "hold-up", "surge"],
  },
  "rc-time-constant": {
    title: "RC Circuit Calculator",
    description:
      "Compute τ = RC and fc = 1/(2πRC), time to charge to 90% or discharge to 10%, and a 1τ to 5τ charge and discharge table for timing and filter design",
    keywords: ["rc circuit", "time constant", "cutoff frequency", "low pass filter", "charging"],
  },
  "reactance-resonance": {
    title: "Reactance and Resonance",
    description:
      "Compute capacitive and inductive reactance, LC resonant frequency, series impedance and phase angle, quality factor, and capacitive or inductive behavior",
    keywords: ["reactance", "resonance", "impedance", "quality factor", "lc circuit"],
  },
  "timer-555": {
    title: "555 Timer Calculator",
    description:
      "Calculate astable frequency, period, duty cycle, and high and low times, plus monostable pulse width 1.1RC, with a bypass-diode tip for duty cycles under 50%",
    keywords: ["555 timer", "astable", "monostable", "duty cycle", "oscillator"],
  },
  "pcb-trace-width": {
    title: "PCB Trace Width Calculator",
    description:
      "Size the minimum trace width from current, temperature rise, and copper weight using IPC-2221, with cross-section, resistance, voltage drop, and power loss",
    keywords: ["pcb trace width", "ipc-2221", "trace", "copper weight", "ampacity"],
  },
  "awg-wire-gauge": {
    title: "AWG Wire Gauge Converter",
    description:
      "Convert AWG -3 to 40 to metric wire diameter, cross-sectional area, 20°C copper resistance, and copper weight, with 00/000/0000 names and an ampacity hint",
    keywords: ["awg", "wire gauge", "wire diameter", "cross-section", "ampacity"],
  },
  "bigint-calc": {
    title: "Big Integer Calculator",
    description:
      "Add, subtract, multiply, divide, take a remainder, or raise arbitrary-precision BigInt values in decimal or 0x, 0b, and 0o form, with grouping and digit count",
    keywords: ["bigint", "big integer", "arbitrary precision", "bignum", "hex"],
  },
  "bitwise-ops": {
    title: "Bitwise Calculator",
    description:
      "Run AND, OR, XOR, and NOT plus left and right shifts at 8, 16, 32, or 64 bits, with hex, decimal, binary, and octal input and two's complement output",
    keywords: ["bitwise", "and or xor", "bit shift", "two's complement", "mask", "register"],
  },
  "ieee754-inspect": {
    title: "IEEE 754 Decomposer",
    description:
      "Break a float into sign, exponent, and mantissa, convert between float32 or float64 and hex in both directions, and reveal rounding error with endian byte order",
    keywords: ["ieee 754", "float32", "float64", "floating point", "mantissa", "nan"],
  },
  "html-entities": {
    title: "HTML Entity Encoder",
    description:
      "Escape and unescape HTML entities for & < > and quotes, accepting named, decimal, and hex forms without double-decoding or dropping invalid code points",
    keywords: ["html entities", "escape", "unescape", "entity", "special characters"],
  },
  "http-status-codes": {
    title: "HTTP Status Codes",
    description:
      "Look up 35 status codes from 1xx to 5xx by number, English phrase, or meaning, with a phrase-to-meaning table that includes the 418 teapot joke",
    keywords: ["http status", "status code", "http 404", "http 500", "redirect", "418"],
  },
  "ee-formulas": {
    title: "Electronics Formula Reference",
    description:
      "Reference common electronics formulas for Ohm's law, series and parallel, dividers, RC and RL, reactance, the 555 timer, energy storage, PCB width, and AWG",
    keywords: ["formula reference", "cheatsheet", "ohms law", "resonance", "constants"],
  },
  "ac-power-current": {
    title: "AC Power and Current",
    description:
      "Convert between active power and current for single-phase 220V, three-phase 380V, or custom voltage, plus apparent and reactive power and a low cosφ warning",
    keywords: [
      "ac power",
      "current",
      "three phase",
      "single phase",
      "power factor",
      "220v",
      "380v",
    ],
  },
  "load-demand-summary": {
    title: "Panel Load Summary",
    description:
      "Sum multi-branch loads with the demand factor method, per-branch Kx and cosφ, and a total coincidence factor, using residential, office, and workshop templates",
    keywords: [
      "load summary",
      "demand factor",
      "panel load",
      "coincidence factor",
      "load calculation",
    ],
  },
  "power-factor-compensation": {
    title: "Power Factor Correction",
    description:
      "Estimate the capacitor kvar needed to raise the power factor to 0.90, 0.92, or 0.95 and see the current and line-loss reduction, plus overcompensation notes",
    keywords: ["power factor", "reactive power", "capacitor bank", "kvar", "line loss"],
  },
  "cable-ampacity": {
    title: "Cable Ampacity and Sizing",
    description:
      "Look up reference ampacity at a 30°C base and pick a nominal cross-section for copper or aluminum PVC 70°C and XLPE 90°C cable in B1, C, or E installation",
    keywords: ["cable ampacity", "wire size", "cross-section", "copper cable", "xlpe", "b1"],
  },
  "voltage-drop": {
    title: "Voltage Drop Calculator",
    description:
      "Compute voltage drop for single-phase 220V and three-phase 380V lines or back-solve the minimum cross-section, at 70°C or 20°C, with 3% and 5% warning levels",
    keywords: ["voltage drop", "voltage loss", "cross-section", "load moment", "three phase"],
  },
  "conduit-tray-fill": {
    title: "Conduit and Tray Fill",
    description:
      "Calculate fill for conduits capped at 40% and trays at 40% for power or 50% for control, with mixed cables, outer-diameter overrides, and suggested sizes",
    keywords: ["conduit fill", "tray fill", "fill ratio", "cable tray", "conduit"],
  },
  "breaker-rcd-selector": {
    title: "Breaker and RCD Selector",
    description:
      "Match B, C, or D trip curves to a load, pick MCB or MCCB ratings, and check Ib ≤ In ≤ Iz against reference ampacity, with a note on 30mA RCDs above 125 A",
    keywords: ["breaker", "rcd", "rcbo", "mcb", "mccb", "trip curve"],
  },
  "motor-star-delta": {
    title: "Motor Star-Delta Starting",
    description:
      "Compare a quick 2 A/kW estimate with nameplate-rated current for a three-phase motor and check DOL and star-delta starting current and torque",
    keywords: ["star delta", "motor starter", "contactor", "thermal relay", "three phase motor"],
  },
  "two-way-switch-wiring": {
    title: "Two-Way Switch Wiring",
    description:
      "Simulate single-pole, two-way, intermediate, and double two-way switch wiring, highlighting live, traveler, neutral, and PE conductors with conduit fill counts",
    keywords: ["two way switch", "wiring", "intermediate switch", "wiring diagram", "neutral wire"],
  },
  "lighting-illuminance": {
    title: "Lighting Illuminance and LPD",
    description:
      "Estimate illuminance and fixture count with the utilization factor method across 19 space presets, and compare lighting power density against typical limits",
    keywords: [
      "illuminance",
      "lux",
      "lpd",
      "lighting design",
      "utilization factor",
      "fixture count",
    ],
  },
  "wiring-color-grounding": {
    title: "Wire Color and Grounding",
    description:
      "Look up phase, neutral, and PE wire colors for AC and DC circuits, compare TN-S, TN-C-S, and TT grounding layouts, and review insulation testing",
    keywords: ["wire color", "grounding", "pe conductor", "tn-s", "tt system", "insulation test"],
  },
  "ip-selv-safety": {
    title: "IP Rating and SELV Safety",
    description:
      "Decode IP00 to IP69 ratings digit by digit, note that IPX7, IPX8, and IPX9 are not downward compatible, and look up SELV limits and RCD thresholds",
    keywords: ["ip rating", "ingress protection", "selv", "rcd", "safety voltage"],
  },
  "power-load-classification": {
    title: "Load Classification and Sources",
    description:
      "Classify loads as special, first, second, or third grade and check supply source count, ATS or generator transfer, and separation of emergency supplies",
    keywords: ["load classification", "power supply", "ats", "diesel generator", "emergency power"],
  },
  "binomial-demand-load": {
    title: "Binomial and Demand Loads",
    description:
      "Compare the binomial and demand factor methods for grouped equipment, sum reactive-compensated loads with a coincidence factor, and suggest transformer size",
    keywords: [
      "binomial method",
      "demand factor",
      "load calculation",
      "transformer capacity",
      "reactive power",
    ],
  },
  "transformer-sizing-loss": {
    title: "Transformer Sizing and Loss",
    description:
      "Compare S13, S20, and SCB14 10kV/0.4kV transformers on standard ratings, normal and N-1 loading, and annual loss cost, with custom loss overrides",
    keywords: ["transformer sizing", "s13", "s20", "scb14", "no-load loss", "load loss"],
  },
  "short-circuit-current": {
    title: "Short-Circuit Current Estimate",
    description:
      "Estimate three-phase, two-phase, and peak short-circuit current and capacity with the per-unit method at 6, 10, 20, or 35kV and F1 or F2 nodes",
    keywords: [
      "short circuit current",
      "per-unit method",
      "ik3",
      "peak current",
      "single line diagram",
    ],
  },
  "lv-earth-fault-loop": {
    title: "LV Earth Fault Loop",
    description:
      "Estimate the TN or TT single-phase earth fault loop impedance R+jX from transformer and conductor data, then check the minimum fault current",
    keywords: [
      "earth fault loop",
      "ground fault",
      "tn-s",
      "tt system",
      "dyn11",
      "sensitivity check",
    ],
  },
  "thermal-stability-sizing": {
    title: "Thermal Stability Sizing",
    description:
      "Compute the minimum conductor cross-section for thermal stability, round it to a standard size, and switch the PVC coefficient above 300mm² with a note",
    keywords: ["thermal stability", "minimum cross-section", "cable sizing", "busbar", "adiabatic"],
  },
  "ups-eps-sizing": {
    title: "UPS and EPS Sizing",
    description:
      "Size UPS and EPS capacity and compare single, N+1, and 2N redundant loading, with DC-side power and an EPS fire-motor inrush overload check",
    keywords: ["ups", "eps", "n+1", "redundancy", "emergency power", "inrush"],
  },
  "battery-backup-sizing": {
    title: "Battery Backup Sizing",
    description:
      "Estimate battery ampere-hours with 25°C temperature correction and 1.10 to 1.25 aging factors, then derive 2V or 12V series-parallel strings and per-cell power",
    keywords: [
      "battery backup",
      "ampere-hour",
      "backup time",
      "temperature correction",
      "aging factor",
    ],
  },
  "diesel-generator-sizing": {
    title: "Diesel Generator Sizing",
    description:
      "Size a generator from steady load with altitude and temperature derating, then check voltage dip during full-voltage, star-delta, or autotransformer starting",
    keywords: ["diesel generator", "voltage dip", "motor starting", "derating", "star delta"],
  },
  "lightning-rolling-sphere": {
    title: "Lightning Protection Zones",
    description:
      "Classify structures by expected annual lightning strikes, apply rolling-sphere radii for one or two rods, and flag roof grid and tall-building checks",
    keywords: [
      "lightning protection",
      "rolling sphere",
      "air terminal",
      "protection radius",
      "roof grid",
    ],
  },
  "grounding-resistance": {
    title: "Grounding Resistance Estimate",
    description:
      "Estimate grounding resistance for single or parallel vertical rods and closed or custom horizontal grids, with equivalent diameter and a geometry sketch",
    keywords: [
      "grounding resistance",
      "ground electrode",
      "ground grid",
      "soil resistivity",
      "vertical rod",
    ],
  },
  "harmonic-reactor-filter": {
    title: "Harmonics and Reactor Rate",
    description:
      "Compare harmonic voltage limits on 0.38 to 110 kV buses and pick a 6%, 7%, 12%, or 14% series reactor rate by tuned frequency and capacitor voltage rise",
    keywords: ["harmonics", "series reactor", "thdu", "tuned frequency", "capacitor voltage"],
  },
};
