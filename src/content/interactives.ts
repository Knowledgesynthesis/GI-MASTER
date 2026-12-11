import type { Tone } from '@/lib/calculators/types';

/* ───────────────────────── Order-set challenges ───────────────────────── */

export type Verdict = 'do' | 'avoid' | 'optional';

export interface OrderItem {
  label: string;
  verdict: Verdict;
  why: string;
}

export interface OrderSet {
  id: string;
  title: string;
  scenario: string;
  items: OrderItem[];
}

export const ORDER_SETS: Record<string, OrderSet[]> = {
  'ugib-orders': [
    {
      id: 'nonvariceal',
      title: 'Nonvariceal',
      scenario:
        '68-year-old with melena and one episode of syncope. Coronary stent 3 years ago, on aspirin 81 mg. No liver disease. After 1 L of crystalloid: HR 104, BP 118/70. Hb 8.4 g/dL, BUN 46 mg/dL, creatinine 1.0 mg/dL.',
      items: [
        { label: 'Calculate the Glasgow–Blatchford score', verdict: 'do', why: 'GBS guides disposition; this patient scores well above 1, so admission and endoscopy are needed. [@esge2026,stanley2017]' },
        { label: 'Transfuse 2 units of red cells now (Hb 8.4)', verdict: 'avoid', why: 'With cardiovascular disease, transfuse at Hb ≤8 g/dL (target ≥10 after transfusion); without it, at <7 g/dL. He is above the threshold and stabilizing. [@esge2026,villanueva2013]' },
        { label: 'Re-check Hb and transfuse if it falls to ≤8 g/dL', verdict: 'do', why: 'The cardiovascular-disease threshold applies to him. [@esge2026,acg2021ugib]' },
        { label: 'IV erythromycin 250 mg 30–120 min before endoscopy', verdict: 'do', why: 'Clears the stomach: better visualization and fewer second-look endoscopies. [@esge2026,acg2021ugib]' },
        { label: 'High-dose IV PPI before endoscopy', verdict: 'optional', why: 'May be considered (downstages stigmata) but does not change rebleeding, surgery or death — never let it delay endoscopy. [@esge2026]' },
        { label: 'Tranexamic acid', verdict: 'avoid', why: 'No reduction in death from bleeding and more venous thromboembolism. [@haltit2020]' },
        { label: 'Octreotide infusion', verdict: 'avoid', why: 'Not recommended for nonvariceal bleeding. [@esge2026]' },
        { label: 'Nasogastric lavage to “confirm” an upper source', verdict: 'avoid', why: 'Uncomfortable, does not change management, and a clear aspirate does not exclude an upper source. [@esge2026]' },
        { label: 'Endoscopy within 24 h of presentation, after resuscitation', verdict: 'do', why: 'The recommended window for all admitted patients. [@esge2026,lau2020]' },
        { label: 'Emergency endoscopy within 6 h', verdict: 'avoid', why: 'No mortality benefit over 6–24 h even when GBS ≥12; reserve for instability that persists despite resuscitation. [@lau2020,esge2026]' },
        { label: 'Stop aspirin until the ulcer has healed', verdict: 'avoid', why: 'Secondary-prevention aspirin should not be interrupted — if it was held, restart as soon as hemostasis is secure. Stopping it raised 8-week mortality ten-fold. [@sung2010,acgcag2022,esge2026]' },
        { label: 'Platelet transfusion because he takes aspirin', verdict: 'avoid', why: 'Not recommended for antiplatelet users with GI bleeding. [@acgcag2022,esge2026]' },
      ],
    },
    {
      id: 'variceal',
      title: 'Variceal',
      scenario:
        '54-year-old with alcohol-associated cirrhosis (Child–Pugh C, 11 points) vomiting fresh blood. HR 118, BP 92/58. Hb 7.6 g/dL, INR 1.9, platelets 62 ×10⁹/L.',
      items: [
        { label: 'Start octreotide or terlipressin now, before endoscopy', verdict: 'do', why: 'Start a vasoactive drug as soon as variceal bleeding is suspected; continue 2–5 days. [@baveno7,aasld2024ph]' },
        { label: 'Ceftriaxone 1 g IV daily', verdict: 'do', why: 'Antibiotic prophylaxis reduces infection, rebleeding and death; ceftriaxone beats oral quinolones in advanced cirrhosis. [@cochrane2010,fernandez2006,baveno7]' },
        { label: 'Transfuse to Hb 10 g/dL', verdict: 'avoid', why: 'Restrictive strategy: transfuse at Hb <7 g/dL, target 7–8 g/dL. Over-transfusion raises portal pressure and rebleeding. [@villanueva2013,baveno7]' },
        { label: 'FFP to correct the INR before endoscopy', verdict: 'avoid', why: 'INR does not measure bleeding risk in cirrhosis; FFP adds volume and portal pressure. [@baveno7]' },
        { label: 'Tranexamic acid', verdict: 'avoid', why: 'No benefit in GI bleeding and more thrombosis. [@haltit2020]' },
        { label: 'IV erythromycin before endoscopy', verdict: 'do', why: 'Improves visualization (check QT). [@baveno7]' },
        { label: 'Endoscopy with band ligation within 12 h', verdict: 'do', why: 'Once hemodynamically stabilized. [@baveno7,aasld2024ph]' },
        { label: 'Pre-emptive TIPS within 72 h (ideally <24 h)', verdict: 'do', why: 'Child–Pugh C 10–13 qualifies: survival benefit. [@garciapagan2010,baveno7]' },
        { label: 'Start carvedilol today', verdict: 'avoid', why: 'Not while hypotensive and on a vasoactive drug; start NSBB plus banding for secondary prophylaxis once stable. [@baveno7]' },
        { label: 'Lactulose to prevent encephalopathy', verdict: 'optional', why: 'Rapid clearance of blood from the gut may reduce HE; reasonable but evidence is limited. [@baveno7]' },
        { label: 'Continue a PPI infusion after banding', verdict: 'optional', why: 'Fine before endoscopy when the source is unknown; after banding, stop unless there is another indication (a short course may shrink post-banding ulcers). [@baveno7]' },
      ],
    },
  ],
  'ap-orders': [
    {
      id: 'ap',
      title: 'Gallstone pancreatitis',
      scenario:
        '42-year-old, 80 kg, epigastric pain radiating to the back for 10 h. Lipase 2,900 U/L. Ultrasound: gallstones, CBD 5 mm. Bilirubin 1.1 mg/dL, WBC 13,000, T 37.6 °C, HR 104, BP 128/76, BUN 18 mg/dL.',
      items: [
        { label: 'Lactated Ringer’s: 10 mL/kg bolus only if hypovolemic, then 1.5 mL/kg/h (120 mL/h), reassess at 3, 12, 24 h', verdict: 'do', why: 'Moderate, goal-directed resuscitation. [@waterfall2022,acg2024ap]' },
        { label: 'Lactated Ringer’s 250–500 mL/h for the first 24 h', verdict: 'avoid', why: 'Aggressive fluids tripled fluid overload without improving outcomes. [@waterfall2022]' },
        { label: 'Contrast CT abdomen today', verdict: 'avoid', why: 'The diagnosis is already secure; early CT underestimates necrosis. Image if the diagnosis is unclear or there is no improvement after 48–72 h. [@acg2024ap,iap2025]' },
        { label: 'Prophylactic meropenem', verdict: 'avoid', why: 'No prophylactic antibiotics, even in severe or necrotizing AP. [@acg2024ap,iap2025]' },
        { label: 'Low-fat oral diet as tolerated within 24 h', verdict: 'do', why: 'Early oral feeding is safe and shortens stay. [@acg2024ap,iap2025]' },
        { label: 'NPO until lipase normalizes', verdict: 'avoid', why: 'Lipase does not guide feeding; fasting promotes gut barrier failure. [@acg2024ap]' },
        { label: 'Urgent ERCP', verdict: 'avoid', why: 'No cholangitis and no persistent obstruction: ERCP does not improve outcomes. [@apec2020,acg2024ap]' },
        { label: 'Analgesia, including opioids if needed', verdict: 'do', why: 'Adequate pain control is a priority; opioids are not contraindicated.' },
        { label: 'Same-admission cholecystectomy once recovering', verdict: 'do', why: 'Mild gallstone pancreatitis: 5% vs 17% recurrent complications compared with interval surgery. [@poncho2015,acg2024ap]' },
        { label: 'Track HR, urine output and BUN to guide fluids', verdict: 'do', why: 'Rising BUN and persistent SIRS predict worse outcomes and prompt reassessment. [@acg2024ap]' },
        { label: 'Repeat lipase daily to follow severity', verdict: 'avoid', why: 'Enzyme levels do not correlate with severity or prognosis. [@acg2024ap]' },
        { label: 'Check triglycerides and calcium', verdict: 'optional', why: 'Mandatory when there are no gallstones or heavy alcohol use; cheap and reasonable here. [@acg2024ap]' },
      ],
    },
  ],
};

/* ───────────────────────── Decision pathways ───────────────────────── */

export interface TreeNode {
  text: string;
  detail?: string;
  options?: { label: string; next: string }[];
  /** outcome nodes */
  tone?: Tone;
}

export interface DecisionTree {
  start: string;
  nodes: Record<string, TreeNode>;
}

export const TREES: Record<string, DecisionTree> = {
  'lgib-pathway': {
    start: 'unstable',
    nodes: {
      unstable: {
        text: 'Is the patient hemodynamically unstable or bleeding heavily?',
        detail: 'Shock index (HR ÷ SBP) ≥1, ongoing large-volume hematochezia, or transfusion needs.',
        options: [
          { label: 'Yes — unstable / ongoing', next: 'upper' },
          { label: 'No — stable', next: 'oakland' },
        ],
      },
      upper: {
        text: 'Could the source be upper GI?',
        detail: 'About 10–15% of severe hematochezia is from an upper source. Clues: BUN:creatinine >30, prior ulcer, NSAIDs, cirrhosis, hemodynamic instability.',
        options: [
          { label: 'Upper source plausible', next: 'egd' },
          { label: 'Lower source likely', next: 'cta' },
        ],
      },
      egd: {
        text: 'Upper endoscopy first (after resuscitation).',
        detail: 'If the upper endoscopy is negative and bleeding continues, go straight to CT angiography. [@acg2023lgib,bsg2019]',
        tone: 'high',
      },
      cta: {
        text: 'CT angiography after resuscitation. Result?',
        detail: 'CTA localizes bleeding at ≥0.3–0.5 mL/min and maps the vessel for the interventionalist. [@acg2023lgib]',
        options: [
          { label: 'Active extravasation', next: 'tae' },
          { label: 'Negative', next: 'ctaNeg' },
        ],
      },
      tae: {
        text: 'Catheter angiography and embolization as soon as possible — done within 90 minutes of a positive CTA, it is far more likely to find and treat the bleeding point.',
        detail: 'Super-selective embolization has a low ischemia risk. Surgery only if angiographic and endoscopic options fail. [@acg2023lgib]',
        tone: 'critical',
      },
      ctaNeg: {
        text: 'Bleeding has likely slowed or stopped: nonurgent inpatient colonoscopy after a full bowel prep.',
        detail: 'Repeat CTA if brisk bleeding recurs. [@acg2023lgib]',
        tone: 'moderate',
      },
      oakland: {
        text: 'Calculate the Oakland score. Result?',
        detail: 'Age, sex, prior LGIB admission, blood on rectal exam, heart rate, systolic BP, hemoglobin. [@oakland2017]',
        options: [
          { label: 'Oakland ≤8', next: 'discharge' },
          { label: 'Oakland >8', next: 'admit' },
        ],
      },
      discharge: {
        text: 'Safe for discharge with outpatient colonoscopy (if no other reason to admit).',
        detail: 'Oakland ≤8 predicts a ~95% probability of safe discharge. [@oakland2017,acg2023lgib]',
        tone: 'low',
      },
      admit: {
        text: 'Admit; next-available inpatient colonoscopy after adequate prep.',
        detail: 'Colonoscopy within 24 h does not improve rebleeding, transfusion, length of stay or mortality compared with elective timing. Restrictive transfusion: Hb <7 g/dL (<8 with cardiovascular disease). [@niikura2020,acg2023lgib]',
        tone: 'moderate',
      },
    },
  },
  antithrombotics: {
    start: 'drug',
    nodes: {
      drug: {
        text: 'Which antithrombotic is the patient taking?',
        options: [
          { label: 'Aspirin', next: 'aspirin' },
          { label: 'Dual antiplatelet therapy', next: 'dapt' },
          { label: 'P2Y12 inhibitor alone', next: 'p2y12' },
          { label: 'Warfarin (VKA)', next: 'vka' },
          { label: 'DOAC (apixaban, rivaroxaban, edoxaban, dabigatran)', next: 'doac' },
        ],
      },
      aspirin: {
        text: 'Why is the patient on aspirin?',
        options: [
          { label: 'Secondary prevention (CAD, stroke, PAD)', next: 'asaSecondary' },
          { label: 'Primary prevention only', next: 'asaPrimary' },
        ],
      },
      asaSecondary: {
        text: 'Do not stop it. If it was held, restart as soon as hemostasis is confirmed (ACG–CAG: the same day; ESGE: within 3–5 days).',
        detail: 'Continuing aspirin slightly raised rebleeding but cut 8-week mortality from 12.9% to 1.3%. [@sung2010,acgcag2022,esge2026]',
        tone: 'low',
      },
      asaPrimary: {
        text: 'Stop it — and reconsider whether it should be restarted at all.',
        detail: 'Primary-prevention aspirin has little net benefit, especially after a GI bleed. [@esge2026,acgcag2022]',
        tone: 'moderate',
      },
      dapt: {
        text: 'Keep aspirin going; interrupt the P2Y12 inhibitor only if needed and restart it within 5 days.',
        detail: 'Decide with cardiology — stent thrombosis risk is highest early after coronary stenting. No platelet transfusion. [@esge2026,acgcag2022]',
        tone: 'high',
      },
      p2y12: {
        text: 'Hold only if bleeding is significant; restart within ~5 days in agreement with cardiology.',
        detail: 'Platelet transfusion is not recommended. [@acgcag2022]',
        tone: 'moderate',
      },
      vka: {
        text: 'Is the bleeding life-threatening or the patient unstable despite resuscitation?',
        options: [
          { label: 'Yes', next: 'vkaSevere' },
          { label: 'No', next: 'vkaStable' },
        ],
      },
      vkaSevere: {
        text: 'Hold warfarin. For life-threatening bleeding, reversal with 4-factor PCC (preferred over FFP) can be considered.',
        detail: 'Evidence for PCC over no reversal is weak, and FFP is not recommended. Do not delay endoscopy to normalize the INR. Resume anticoagulation once hemostasis is secure. [@acgcag2022,esge2026]',
        tone: 'critical',
      },
      vkaStable: {
        text: 'Hold warfarin; no reversal — neither FFP nor vitamin K is recommended.',
        detail: 'Endoscopic hemostasis works at a modestly elevated INR. Restart anticoagulation after hemostasis — restarting lowers thrombosis and death more than it raises rebleeding. [@acgcag2022]',
        tone: 'moderate',
      },
      doac: {
        text: 'Is the bleeding life-threatening and not responding to resuscitation?',
        options: [
          { label: 'Yes', next: 'doacSevere' },
          { label: 'No', next: 'doacStable' },
        ],
      },
      doacSevere: {
        text: 'Hold the DOAC. Reversal (idarucizumab for dabigatran; andexanet alfa or PCC for factor Xa inhibitors) is reserved for life-threatening bleeding.',
        detail: 'Routine reversal is not recommended — most DOAC-associated bleeds settle with supportive care as the drug clears. [@acgcag2022,esge2026]',
        tone: 'critical',
      },
      doacStable: {
        text: 'Hold the DOAC; no reversal. Its effect wanes within 12–24 h with normal renal function.',
        detail: 'Restart once hemostasis is secure, usually within a week, weighing thrombotic risk. [@acgcag2022]',
        tone: 'moderate',
      },
    },
  },
};

/* ───────────────────────── Sorting games ───────────────────────── */

export interface SortGame {
  prompt: string;
  buckets: { id: string; label: string }[];
  items: { label: string; bucket: string; why: string }[];
}

export const SORTS: Record<string, SortGame> = {
  'uc-vs-cd': {
    prompt: 'Is this feature typical of ulcerative colitis, Crohn’s disease, or both?',
    buckets: [
      { id: 'uc', label: 'Ulcerative colitis' },
      { id: 'cd', label: 'Crohn’s disease' },
      { id: 'both', label: 'Both' },
    ],
    items: [
      { label: 'Continuous inflammation starting at the rectum', bucket: 'uc', why: 'UC spreads proximally from the rectum without skip areas.' },
      { label: 'Skip lesions', bucket: 'cd', why: 'Crohn’s is patchy and can affect any part of the gut from mouth to anus.' },
      { label: 'Transmural inflammation', bucket: 'cd', why: 'Full-thickness inflammation explains fistulas, abscesses and strictures.' },
      { label: 'Non-caseating granulomas on biopsy', bucket: 'cd', why: 'Specific for Crohn’s when present, but found in only a minority of biopsies.' },
      { label: 'Perianal fistulas and abscesses', bucket: 'cd', why: 'A hallmark of Crohn’s; perianal disease signals a more aggressive course.' },
      { label: 'Bloody diarrhea with urgency and tenesmus as the core picture', bucket: 'uc', why: 'Rectal inflammation drives urgency and tenesmus.' },
      { label: 'Smoking worsens the disease course', bucket: 'cd', why: 'Smoking cessation is a disease-modifying intervention in Crohn’s.' },
      { label: 'Non-smokers and ex-smokers are at higher risk', bucket: 'uc', why: 'Smoking appears protective in UC — but is never recommended.' },
      { label: 'Strongest association with primary sclerosing cholangitis', bucket: 'uc', why: 'Most PSC patients have IBD, usually UC-like pancolitis.' },
      { label: 'Colectomy cures the intestinal disease', bucket: 'uc', why: 'Proctocolectomy removes all UC-prone mucosa; Crohn’s recurs at the anastomosis.' },
      { label: 'Vitamin B12 deficiency and bile-acid diarrhea after ileal disease', bucket: 'cd', why: 'The terminal ileum absorbs B12 and bile acids.' },
      { label: 'Oxalate kidney stones and gallstones', bucket: 'cd', why: 'Bile-acid loss → fat malabsorption → enteric hyperoxaluria and lithogenic bile.' },
      { label: 'Colorectal cancer risk rises with duration and extent of colitis', bucket: 'both', why: 'Risk is similar for comparable colonic extent and duration in UC and Crohn’s colitis.' },
      { label: 'Erythema nodosum and peripheral arthritis', bucket: 'both', why: 'Both occur in either disease and tend to track bowel activity.' },
      { label: 'Toxic megacolon', bucket: 'both', why: 'Classically UC, but Crohn’s colitis can dilate too.' },
      { label: 'Cobblestoning and deep linear ulcers', bucket: 'cd', why: 'Intersecting ulcers with intervening edematous mucosa.' },
    ],
  },
  'eim-sort': {
    prompt: 'Does this extraintestinal manifestation track bowel inflammation?',
    buckets: [
      { id: 'parallel', label: 'Parallels activity' },
      { id: 'independent', label: 'Independent' },
      { id: 'variable', label: 'Variable' },
    ],
    items: [
      { label: 'Peripheral arthritis, type 1 (few large joints)', bucket: 'parallel', why: 'Settles when the bowel is controlled. [@ecco2024eim]' },
      { label: 'Peripheral arthritis, type 2 (many small joints)', bucket: 'independent', why: 'Runs its own chronic course. [@ecco2024eim]' },
      { label: 'Axial spondyloarthritis / sacroiliitis', bucket: 'independent', why: 'Needs its own treatment (anti-TNF works for both gut and spine). [@ecco2024eim]' },
      { label: 'Erythema nodosum', bucket: 'parallel', why: 'Treat the bowel disease. [@ecco2024eim]' },
      { label: 'Episcleritis', bucket: 'parallel', why: 'Usually benign and flares with the bowel. [@ecco2024eim]' },
      { label: 'Uveitis', bucket: 'independent', why: 'Sight-threatening: same-day ophthalmology regardless of gut activity. [@ecco2024eim]' },
      { label: 'Primary sclerosing cholangitis', bucket: 'independent', why: 'Can progress even after colectomy; needs annual colonoscopic surveillance. [@ecco2024eim]' },
      { label: 'Pyoderma gangrenosum', bucket: 'variable', why: 'May or may not track bowel activity; avoid debridement (pathergy). [@ecco2024eim]' },
      { label: 'Oral aphthous ulcers', bucket: 'parallel', why: 'Typically appear with active disease. [@ecco2024eim]' },
    ],
  },
};
