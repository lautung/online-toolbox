import type { EnToolCopy } from "./types";
import type { SlugsIn } from "../tool-slugs";

/** 英文目录文案 · 批次 C：life / finance / chinese（88 个生活、财务与中文语言工具）。 */
export const enCatalogC: Record<SlugsIn<"life" | "finance" | "chinese">, EnToolCopy> = {
  todo: {
    title: "To-Do List",
    description:
      "Track tasks with priorities and due dates, and flag overdue items in a browser-local list",
    keywords: ["todo", "to-do list", "task list", "checklist", "reminder"],
  },
  notes: {
    title: "Sticky Notes Pad",
    description:
      "Write colored sticky notes with one-click copy and timestamps, saved in your browser",
    keywords: ["notes", "sticky notes", "note pad", "memo", "notepad"],
  },
  timer: {
    title: "Timer and Stopwatch",
    description: "Run a countdown timer, a stopwatch, and segmented lap timing in one page",
    keywords: ["timer", "stopwatch", "countdown", "lap timer", "time"],
  },
  pomodoro: {
    title: "Pomodoro Timer",
    description: "Run focus, short-break, and long-break sessions with customizable durations",
    keywords: ["pomodoro", "focus timer", "pomodoro timer", "time management"],
  },
  teleprompter: {
    title: "Teleprompter",
    description:
      "Display a script that scrolls automatically, with mirror flip and a countdown before you start",
    keywords: ["teleprompter", "script prompter", "auto scroll", "mirror mode"],
  },
  metronome: {
    title: "Metronome",
    description: "Set the BPM, choose from several click sounds, and practice with tempo drills",
    keywords: ["metronome", "bpm", "tempo", "beat", "music practice"],
  },
  password: {
    title: "Password Generator",
    description:
      "Generate random passwords with a strength rating, ambiguous-character exclusion, and history",
    keywords: ["password", "password generator", "random password", "strong password"],
  },
  bmi: {
    title: "BMI Calculator",
    description:
      "Calculate BMI, body fat percentage, and basal metabolic rate (BMR) from your measurements",
    keywords: ["bmi", "bmi calculator", "body fat", "bmr", "basal metabolic rate"],
  },
  calculator: {
    title: "Calculator",
    description:
      "Use a basic and scientific calculator with percentages, parentheses, and memory keys",
    keywords: ["calculator", "scientific calculator", "percentage", "math"],
  },
  "radix-calc": {
    title: "Radix Calculator",
    description:
      "Add, subtract, multiply, and divide BigInt values in bases 2 to 36 with selectable input and output bases",
    keywords: ["radix", "base calculator", "number base", "bigint", "hex binary"],
  },
  unit: {
    title: "Unit Converter",
    description:
      "Convert length, area, volume, mass, temperature, speed, pressure, power, energy, density, and data size across 11 categories, with SI prefixes",
    keywords: [
      "unit",
      "unit converter",
      "unit conversion",
      "length",
      "temperature",
      "pressure",
      "power",
      "data size",
    ],
  },
  "time-calc": {
    title: "Date Calculator",
    description:
      "Find the difference between dates, add or subtract days, and count working days and holidays",
    keywords: ["date", "date calculator", "date difference", "working days", "time calculator"],
  },
  calendar: {
    title: "Perpetual Calendar",
    description:
      "Look up holidays, make-up workdays, and bridge-leave plans, with the lunar calendar and solar terms",
    keywords: ["calendar", "perpetual calendar", "holidays", "lunar calendar", "solar terms"],
  },
  "age-calc": {
    title: "Age Calculator",
    description:
      "Calculate exact age from a Gregorian or lunar birthday, with star sign, zodiac animal, and a next-birthday countdown",
    keywords: ["age", "age calculator", "birthday", "zodiac", "lunar birthday"],
  },
  draw: {
    title: "Random Draw",
    description:
      "Draw one or many names at once with a rolling animation and a history of past results",
    keywords: ["draw", "random picker", "raffle", "lucky draw", "random names"],
  },
  "decision-wheel": {
    title: "Decision Wheel",
    description:
      "Spin a colored wheel with adjustable weights, save several themes, and review previous results",
    keywords: ["decision", "wheel", "spinner", "decision wheel", "random choice"],
  },
  "group-split": {
    title: "Group Maker",
    description:
      "Split people into a fixed number of groups or group size, with no-together, must-together, and attribute-balance rules, then reshuffle or export",
    keywords: ["group", "group maker", "team split", "random groups", "teams"],
  },
  "id-card-print": {
    title: "ID Card Print Layout",
    description:
      "Lay out the front and back of an ID card on A4, centered, with crop marks and one-click printing",
    keywords: ["id card", "id card print", "a4 layout", "print", "card copy"],
  },
  "id-card": {
    title: "ID Card Parser",
    description:
      "Validate an ID number and extract birth date, sex, and registered region, with masking and batch export",
    keywords: ["id card", "id number", "id card parser", "id validate", "id number check"],
  },
  "phone-location": {
    title: "Phone Number Lookup",
    description:
      "Look up the province, city, carrier, postal code, and area code for a mobile number, one at a time or in batch",
    keywords: ["phone", "phone lookup", "carrier lookup", "area code", "mobile number"],
  },
  district: {
    title: "Administrative Region Lookup",
    description:
      "Browse province, city, and district cascades with postal codes, area codes, and administrative codes",
    keywords: ["district", "region lookup", "postal code", "area code", "administrative division"],
  },
  purine: {
    title: "Purine Lookup",
    description:
      "Check purine levels across foods and estimate your total intake with a built-in calculator",
    keywords: ["purine", "purine lookup", "purine chart", "uric acid", "diet"],
  },
  paper: {
    title: "Paper Templates",
    description: "Print or export 24 paper templates, including lined, grid, and dot paper, as PDF",
    keywords: ["paper", "paper template", "lined paper", "grid paper", "printable"],
  },
  "mouse-trainer": {
    title: "Mouse Trainer",
    description:
      "Practice click accuracy, aiming, tracking, and flick shots across five reaction-training modes",
    keywords: ["mouse", "mouse trainer", "aim trainer", "click accuracy", "tracking"],
  },
  "keyboard-trainer": {
    title: "Touch Typing Trainer",
    description:
      "Learn touch typing from home-row drills to full passages, with finger zones and live WPM",
    keywords: ["keyboard", "touch typing", "typing trainer", "wpm", "typing practice"],
  },
  "dead-pixel": {
    title: "Dead Pixel Test",
    description:
      "Check your screen full-screen with solid colors, lines, and grids, mark dead pixels, and save a PDF report",
    keywords: ["dead pixel", "pixel test", "screen test", "dead pixel test", "monitor test"],
  },
  resume: {
    title: "Resume Builder",
    description:
      "Edit a resume in YAML with live preview, print it to A4 PDF, and use a two-column layout, all in your browser",
    keywords: ["resume", "resume builder", "yaml resume", "cv", "pdf resume"],
  },
  "pet-age": {
    title: "Pet Age Calculator",
    description:
      "Convert cat or dog ages to human years by size bracket, with life stages and care tips",
    keywords: ["pet age", "dog age", "cat age", "pet age calculator", "human years"],
  },
  "pet-missing-poster": {
    title: "Lost Pet Poster",
    description:
      "Generate a lost-pet poster from a photo, traits, and a reward, mask phone numbers, and export a printable A4-ratio PNG",
    keywords: ["pet poster", "lost pet", "missing pet", "poster maker", "pet"],
  },
  "sticky-board": {
    title: "Sticky Note Board",
    description:
      "Arrange sticky notes on a corkboard, dark card table, or pegboard theme, with drag, rotate, zoom, and full-screen focus",
    keywords: ["sticky board", "sticky notes", "corkboard", "bulletin board", "notes board"],
  },
  "floor-material-calc": {
    title: "Flooring Calculator",
    description:
      "Enter room dimensions, board size, and waste rate to get net board count, recommended purchase, and area with waste",
    keywords: [
      "floor",
      "flooring calculator",
      "laminate flooring",
      "material estimate",
      "floor boards",
    ],
  },
  "tile-material-calc": {
    title: "Tile Calculator",
    description:
      "Plan floor or wall tiles with door and window deductions, 600 mm and 800 mm presets, 5/8/10 percent waste, and piece and area totals",
    keywords: ["tile", "tile calculator", "tile quantity", "floor tile", "wall tile"],
  },
  "paint-material-calc": {
    title: "Paint Calculator",
    description:
      "Estimate paint for walls with or without the ceiling, deduct doors and windows, set coats and coverage, and get bucket counts",
    keywords: ["paint", "paint calculator", "paint quantity", "coverage", "wall paint"],
  },
  "wallpaper-calc": {
    title: "Wallpaper Calculator",
    description:
      "Work out wallpaper rolls from perimeter times height minus openings, with roll size, pattern-repeat allowance, and recommended rolls",
    keywords: [
      "wallpaper",
      "wallpaper calculator",
      "rolls of wallpaper",
      "wall covering",
      "pattern repeat",
    ],
  },
  ruler: {
    title: "On-Screen Ruler",
    description:
      "Measure with a full-size on-screen ruler calibrated against your device model or a bank card, in cm and inches, horizontal or vertical",
    keywords: ["ruler", "online ruler", "screen ruler", "measure", "cm inch"],
  },
  protractor: {
    title: "Digital Protractor",
    description:
      "Measure tilt with your device sensor, lock a reading, zero the baseline, compare A-to-B angles, and check roof slope or wall plumb",
    keywords: ["protractor", "angle measure", "inclinometer", "level", "tilt"],
  },
  decibel: {
    title: "Decibel Meter",
    description:
      "Read live sound levels from your microphone with a dial, spectrum, and waveform, plus peak and average values and a calibration offset",
    keywords: ["decibel", "decibel meter", "sound level", "noise meter", "db"],
  },
  "hearing-test": {
    title: "Hearing Test",
    description:
      "Test hearing thresholds across nine frequencies for the left, right, or both ears, with an audiogram curve and high-frequency loss check",
    keywords: ["hearing test", "audiogram", "hearing threshold", "frequency", "hearing loss"],
  },
  "shoe-size": {
    title: "Shoe Size Converter",
    description:
      "Convert foot length in cm to CN, US, EU, UK, and JP shoe sizes for men, women, and kids, with foot width",
    keywords: ["shoe size", "shoe size converter", "foot length", "eu us size", "kids shoes"],
  },
  "clothing-size": {
    title: "Clothing Size Converter",
    description:
      "Turn height, chest, waist, and hip measurements into GB sizes and international S/M/L for men's and women's tops and trousers",
    keywords: ["clothing size", "size chart", "size converter", "chest waist", "tops trousers"],
  },
  "handheld-banner": {
    title: "Handheld Banner",
    description:
      "Show scrolling large text in landscape for concerts or airport pickups, with neon colors, mirror flip, and screen-awake mode",
    keywords: ["banner", "handheld banner", "scrolling text", "concert sign", "led banner"],
  },
  "vocab-test": {
    title: "English Vocabulary Test",
    description:
      "Estimate vocabulary size from COCA word-frequency sampling with 100 words plus decoys, a mastery chart, exam anchors, and an Anki word list export",
    keywords: ["vocabulary", "vocabulary test", "vocab size", "coca", "word list"],
  },
  "coca-rank": {
    title: "COCA Word Frequency Lookup",
    description:
      "Look up a word's COCA rank among the 20,000 most frequent words, with difficulty level, phonetics, definitions, and dictionary links",
    keywords: ["coca", "word frequency", "word rank", "frequency lookup", "difficulty level"],
  },
  "coca-text": {
    title: "English Text Difficulty Analyzer",
    description:
      "Paste an English article to get COCA-based vocabulary coverage and a reading difficulty rating, highlight out-of-level words, and export new words to Anki",
    keywords: [
      "coca",
      "text difficulty",
      "reading level",
      "vocabulary coverage",
      "article analysis",
    ],
  },
  "coca-list": {
    title: "COCA Word List Builder",
    description:
      "Build word lists by COCA frequency band and part of speech, with phonetics and definitions, and export to Anki CSV, TXT, or a plain word list",
    keywords: ["coca", "word list", "frequency band", "anki export", "vocabulary list"],
  },
  "garbage-sort": {
    title: "Waste Sorting Lookup",
    description:
      "Search over 3,900 items to find dry, wet, recyclable, or hazardous waste categories, with four-color labels and disposal tips",
    keywords: ["garbage", "waste sorting", "recycling", "trash lookup", "waste categories"],
  },
  mortgage: {
    title: "Mortgage Calculator",
    description:
      "Compare equal-installment and equal-principal repayment for commercial, provident-fund, or combined loans, with a prepayment comparison",
    keywords: ["mortgage", "mortgage calculator", "home loan", "loan payment", "amortization"],
  },
  "mortgage-prepay": {
    title: "Mortgage Prepayment Calculator",
    description:
      "Work out remaining principal or monthly payment, then compare shortening the term against lowering the payment and see the interest saved",
    keywords: ["mortgage", "prepayment", "early repayment", "mortgage prepay", "interest savings"],
  },
  "car-loan": {
    title: "Car Loan Calculator",
    description:
      "Set the down payment ratio to get the monthly payment, total interest, and a month-by-month repayment schedule",
    keywords: ["car loan", "auto loan", "car payment", "down payment", "loan schedule"],
  },
  "consumer-loan": {
    title: "Consumer Loan Calculator",
    description:
      "Convert monthly or daily rates, compare equal-installment and equal-principal plans, and find the effective annual rate",
    keywords: ["consumer loan", "loan calculator", "monthly rate", "annual rate", "installment"],
  },
  "loan-rate": {
    title: "Effective Interest Rate Calculator",
    description: "Back out the true annual interest rate from a repayment schedule",
    keywords: ["loan rate", "effective rate", "interest rate", "apr", "loan"],
  },
  "rent-vs-buy": {
    title: "Rent vs Buy",
    description:
      "Compare renting and buying with mortgage costs, property tax, and opportunity cost, and see the break-even year and cumulative cost curves",
    keywords: ["rent vs buy", "renting", "home buying", "break even", "opportunity cost"],
  },
  numcn: {
    title: "Chinese Amount in Words Converter",
    description:
      "Convert amounts to Chinese financial uppercase numerals with simplified or traditional characters",
    keywords: [
      "amount in words",
      "uppercase amount",
      "number to words",
      "financial numerals",
      "amount",
    ],
  },
  compound: {
    title: "Compound Interest Calculator",
    description:
      "Project compound growth with regular contributions, adjust for inflation, and compare scenarios side by side",
    keywords: ["compound interest", "compounding", "investment growth", "inflation", "savings"],
  },
  "fire-calc": {
    title: "FIRE Calculator",
    description:
      "See how many years until financial independence using the 4% rule, with inflation, pension, one-time income, and an asset curve",
    keywords: [
      "fire",
      "financial independence",
      "early retirement",
      "4 percent rule",
      "asset curve",
    ],
  },
  "lying-flat": {
    title: "Savings Runway Calculator",
    description:
      "Estimate how many years your savings cover at a given annual spend, with adjustable returns and inflation and a heatmap lookup table",
    keywords: ["savings runway", "financial runway", "annual spend", "savings", "heatmap"],
  },
  "tax-calc": {
    title: "Income Tax Calculator",
    description:
      "Calculate salary income tax with special additional deductions and compare the taxation methods for annual bonuses",
    keywords: ["income tax", "salary tax", "tax calculator", "deductions", "bonus tax"],
  },
  "si-fund": {
    title: "Social Insurance Calculator",
    description:
      "Break down employer and employee social insurance and housing fund contributions by item, with custom bases and annual totals",
    keywords: ["social insurance", "housing fund", "payroll", "contribution base", "insurance"],
  },
  retire: {
    title: "Retirement Calculator",
    description:
      "Apply the 2025 phased retirement policy with flexible early or delayed retirement and check minimum contribution years",
    keywords: [
      "retirement",
      "retirement age",
      "retire calculator",
      "pension",
      "contribution years",
    ],
  },
  "severance-calc": {
    title: "Severance Pay Calculator",
    description:
      "Identify N, N+1, or 2N severance, split pre-2008 service, apply the three-times average wage cap, and see the legal basis",
    keywords: ["severance", "severance pay", "compensation", "layoff pay", "labor law"],
  },
  currency: {
    title: "Currency Converter",
    description:
      "Convert currencies with live rates and trend charts, and tally travel expenses in your home currency",
    keywords: ["currency", "currency converter", "exchange rate", "forex", "travel budget"],
  },
  "currency-rank": {
    title: "Currency Value Ranking",
    description:
      "Compare the world's strongest and weakest currencies in real time across more than 60 currencies",
    keywords: ["currency rank", "strongest currency", "exchange rate", "currency value", "forex"],
  },
  "travel-price-scale": {
    title: "Overseas Price Scale",
    description:
      "Judge whether a trip abroad is expensive using hamburger, coffee, subway, and taxi anchors, hours of local wages, and 34 countries",
    keywords: ["travel", "price scale", "cost of living", "overseas prices", "local wages"],
  },
  "asset-heatmap": {
    title: "Asset Allocation Heatmap",
    description:
      "Map multi-currency holdings into a treemap sized by market value and grouped by category to see your asset structure at a glance",
    keywords: ["asset", "asset heatmap", "allocation", "treemap", "portfolio"],
  },
  "asset-level": {
    title: "Asset Level Converter",
    description:
      "Convert asset amounts to A-level shorthand from A4 to A10, such as A7 for millions and A8 for tens of millions",
    keywords: ["asset level", "a7 a8 a9", "net worth", "asset tier", "wealth level"],
  },
  "asset-liability": {
    title: "Asset vs Liability Classifier",
    description:
      "Classify a home, car, or stocks using cash-flow definitions, then see monthly net cash flow and passive-income coverage",
    keywords: ["asset", "liability", "cash flow", "passive income", "net worth"],
  },
  "purchasing-power-ancient": {
    title: "Ancient Purchasing Power",
    description:
      "See how much a tael of silver was worth in Han, Tang, Song, Ming, and Qing times, converted through rice, silver, gold, and artisan wages",
    keywords: ["purchasing power", "ancient money", "silver tael", "history", "rice price"],
  },
  "job-worth": {
    title: "Job Worth Calculator",
    description: "Compare take-home hourly pay after commuting loss and unpaid overtime costs",
    keywords: ["job worth", "hourly pay", "commute cost", "overtime", "salary"],
  },
  discount: {
    title: "Discount Bundle Calculator",
    description:
      "Work out the gap to a spending threshold, the savings after bundling, and the best tier to target",
    keywords: ["discount", "bundle calculator", "spending threshold", "coupon", "savings"],
  },
  "aa-split": {
    title: "Bill Splitter",
    description:
      "Split dinner or travel bills among selected participants, merge transfers automatically, and copy the settlement list",
    keywords: ["bill split", "split bill", "aa", "expense sharing", "settle up"],
  },
  "ipo-quota": {
    title: "IPO Subscription Quota",
    description:
      "Check how much you can subscribe on each mainland board from your market value, and back out the market value needed for a full quota",
    keywords: ["ipo", "ipo quota", "subscription", "market value", "new shares"],
  },
  "ipo-win-check": {
    title: "IPO Allocation Checker",
    description:
      "Paste winning numbers and your allocation range to match with modulo checks, see lots won and payment due, with convertible bond support",
    keywords: ["ipo", "ipo allocation", "winning numbers", "lottery check", "convertible bond"],
  },
  "avg-down": {
    title: "Averaging Down Calculator",
    description:
      "See the new average cost after buying more, the gain needed to break even, floating profit and loss, and shares required to reach a target price",
    keywords: ["averaging down", "average cost", "break even", "position", "stock"],
  },
  "vat-split": {
    title: "Price and Tax Split",
    description:
      "Convert between tax-inclusive price, tax-exclusive price, and tax amount with current 13/9/6/5/3/1 percent rates, rounded to the cent",
    keywords: ["vat", "price and tax", "tax inclusive", "tax rate", "invoice"],
  },
  "margin-calc": {
    title: "Gross Margin and Markup Calculator",
    description:
      "Convert between cost, selling price, gross margin, and markup by entering any two, and see real margin after platform fees",
    keywords: ["margin", "markup", "gross margin", "profit", "platform fee"],
  },
  "final-price": {
    title: "Final Price Calculator",
    description:
      "Stack original price, discount, spending thresholds, coupons, and red packets with step-by-step detail and an effective discount rate",
    keywords: ["final price", "discount stack", "coupon", "red packet", "checkout price"],
  },
  "roi-calc": {
    title: "ROI and ROAS Calculator",
    description:
      "Compute ROAS, net ROI, and break-even ROAS from ad spend, revenue, and margin, and back out CPM, CPC, and CPA from the funnel",
    keywords: ["roi", "roas", "advertising", "cpm cpc cpa", "ad spend"],
  },
  "shop-payback": {
    title: "Store Payback Calculator",
    description:
      "Model setup costs, fixed monthly costs, average ticket times daily orders, and variable cost rate to get monthly profit, payback months, and 36-month cash flow",
    keywords: ["payback", "store", "break even", "cash flow", "business cost"],
  },
  surtax: {
    title: "Surcharge Taxes",
    description:
      "Calculate urban maintenance tax at 7/5/1 percent plus education surcharges at 3 and 2 percent, with the small-business halving rule",
    keywords: [
      "surtax",
      "surcharge",
      "urban maintenance tax",
      "education surcharge",
      "small business",
    ],
  },
  "house-tax": {
    title: "Second-Hand Home Taxes",
    description:
      "Estimate seller VAT, surcharges, and income tax plus buyer deed tax, with the two-year VAT exemption, five-year sole-home rule, and 140 sqm brackets",
    keywords: ["house tax", "property tax", "deed tax", "second-hand home", "vat exemption"],
  },
  "relative-calc": {
    title: "Chinese Kinship Calculator",
    description:
      "Work out the correct Chinese kinship term for relatives at any depth of relationship",
    keywords: ["kinship", "family tree", "relative names", "family terms", "chinese family"],
  },
  "hanzi-pinyin": {
    title: "Chinese Pinyin Converter",
    description:
      "Convert Hanzi to pinyin with tone marks, numbered tones, or initials, handling polyphonic characters at the word level",
    keywords: ["pinyin", "pinyin converter", "chinese characters", "tone marks", "romanization"],
  },
  "zh-convert": {
    title: "Simplified and Traditional Converter",
    description:
      "Convert between Simplified and Traditional Chinese, including Taiwan and Hong Kong glyph variants",
    keywords: ["simplified", "traditional", "chinese conversion", "glyph variants", "sc tc"],
  },
  "hanzi-stroke": {
    title: "Chinese Stroke Order",
    description:
      "View stroke-order animations with step-by-step playback and tracing practice for each character",
    keywords: ["stroke order", "chinese characters", "stroke animation", "handwriting", "hanzi"],
  },
  copybook: {
    title: "Chinese Copybook Generator",
    description:
      "Generate character practice sheets in grid or diamond layouts using kaiti script and export them as PDF",
    keywords: ["copybook", "practice sheet", "chinese writing", "grid paper", "pdf"],
  },
  poetry: {
    title: "Classical Chinese Poetry",
    description:
      "Search 340,000 classical poems by title, author, or line, ranked by recognition, with pinyin, simplified and traditional text, and author profiles",
    keywords: ["poetry", "chinese poetry", "classical poems", "poem search", "tang poetry"],
  },
  wubi: {
    title: "Wubi Input Code Lookup",
    description:
      "Look up Wubi codes for characters or characters for codes, comparing the 86 and 98 versions, with batch lookup and a candidate list",
    keywords: ["wubi", "wubi 86", "wubi 98", "input method", "cangjie code"],
  },
  "typing-speed": {
    title: "Chinese Typing Speed Test",
    description:
      "Test Chinese typing speed in timed or full-passage modes, reporting characters per minute and accuracy with classic texts or your own article",
    keywords: ["typing speed", "typing test", "cpm", "chinese typing", "typing practice"],
  },
};
