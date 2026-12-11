import type { ModuleId, ToolMeta } from './types';

type T = Omit<ToolMeta, 'id'>;

const RAW = {
  // Upper GI bleeding
  gbs: { title: 'Glasgow–Blatchford score', module: 'ugib', kind: 'calculator', description: 'Pre-endoscopy risk: who can go home (GBS ≤1) and who needs intervention.', keywords: ['GBS', 'Blatchford', 'discharge', 'upper GI bleed'] },
  aims65: { title: 'AIMS65', module: 'ugib', kind: 'calculator', description: 'In-hospital mortality in UGIB from five bedside variables.', keywords: ['mortality', 'albumin', 'INR'] },
  rockall: { title: 'Rockall score', module: 'ugib', kind: 'calculator', description: 'Post-endoscopy rebleeding and mortality risk (pre- and full score).', keywords: ['Rockall', 'mortality', 'post-endoscopy'] },
  'upper-or-lower': { title: 'Upper or lower source?', module: 'ugib', kind: 'interactive', description: 'Bayesian calculator: combine findings by likelihood ratio to estimate the probability of an upper source.', keywords: ['likelihood ratio', 'melena', 'BUN/creatinine', 'Bayes'] },
  forrest: { title: 'Forrest classification explorer', module: 'ugib', kind: 'interactive', description: 'See each ulcer stigma, its rebleeding risk without therapy, and the endoscopic action.', keywords: ['Forrest', 'stigmata', 'visible vessel', 'clot'] },
  'ugib-orders': { title: 'UGIB order-set challenge', module: 'ugib', kind: 'interactive', description: 'Pick the right first-hour orders for nonvariceal and variceal bleeding — instant evidence feedback.', keywords: ['TXA', 'octreotide', 'erythromycin', 'ceftriaxone', 'PPI'] },
  antithrombotics: { title: 'Antithrombotics in GI bleeding', module: 'ugib', kind: 'pathway', description: 'What to do with aspirin, P2Y12 inhibitors, warfarin and DOACs during and after a GI bleed.', keywords: ['aspirin', 'clopidogrel', 'warfarin', 'apixaban', 'DOAC', 'reversal', 'PCC'] },
  // Lower GI bleeding
  oakland: { title: 'Oakland score', module: 'lgib', kind: 'calculator', description: 'Safe discharge in acute lower GI bleeding (≤8) plus shock index.', keywords: ['Oakland', 'hematochezia', 'discharge', 'shock index'] },
  'lgib-pathway': { title: 'Acute LGIB pathway', module: 'lgib', kind: 'pathway', description: 'Step through triage: unstable → CTA → embolization; stable → Oakland → colonoscopy.', keywords: ['CT angiography', 'embolization', 'colonoscopy'] },
  'bleed-imaging': { title: 'Bleeding-rate detection ladder', module: 'lgib', kind: 'reference', description: 'How fast must a bleed be for each test to see it?', keywords: ['tagged RBC', 'CTA', 'angiography', 'detection threshold'] },
  // PUD / H. pylori
  'hp-test': { title: 'H. pylori test readiness', module: 'pud', kind: 'calculator', description: 'Avoid false negatives: washout periods and the right test for diagnosis or proof of cure.', keywords: ['urea breath test', 'stool antigen', 'PPI washout', 'test of cure'] },
  'hp-regimen': { title: 'H. pylori regimen selector', module: 'pud', kind: 'calculator', description: 'ACG 2024 first-line and salvage regimens with doses, by treatment history and allergy.', keywords: ['bismuth quadruple', 'rifabutin', 'vonoprazan', 'clarithromycin'] },
  'nsaid-risk': { title: 'NSAID ulcer-prevention planner', module: 'pud', kind: 'calculator', description: 'Combine GI and cardiovascular risk to choose an NSAID strategy and gastroprotection.', keywords: ['NSAID', 'COX-2', 'celecoxib', 'PPI', 'aspirin'] },
  // Biliary
  'biliary-map': { title: 'Gallstone syndromes map', module: 'biliary', kind: 'interactive', description: 'Tap where the stone sits to see the syndrome, labs, imaging and treatment.', keywords: ['biliary colic', 'cholecystitis', 'cholangitis', 'Mirizzi', 'gallstone ileus'] },
  'tg18-cholecystitis': { title: 'Tokyo 2018: acute cholecystitis', module: 'biliary', kind: 'calculator', description: 'Diagnosis (suspected/definite), severity grade I–III and the matching plan.', keywords: ['TG18', 'Murphy', 'grade'] },
  'tg18-cholangitis': { title: 'Tokyo 2018: acute cholangitis', module: 'biliary', kind: 'calculator', description: 'Diagnosis, severity grade and urgency of biliary drainage.', keywords: ['TG18', 'Charcot', 'drainage', 'ERCP'] },
  'asge-cbd': { title: 'Choledocholithiasis risk (ASGE 2019)', module: 'biliary', kind: 'calculator', description: 'High, intermediate or low probability of a CBD stone — and the next test.', keywords: ['CBD stone', 'ERCP', 'MRCP', 'EUS'] },
  'imaging-accuracy': { title: 'Imaging accuracy for cholecystitis', module: 'biliary', kind: 'reference', description: 'Sensitivity, specificity and likelihood ratios of HIDA, ultrasound and MRI.', keywords: ['HIDA', 'ultrasound', 'MRI', 'sensitivity'] },
  // Pancreatitis
  'ap-severity': { title: 'Pancreatitis severity (SIRS · BISAP · Marshall · Atlanta)', module: 'pancreatitis', kind: 'calculator', description: 'Early warning scores and the revised Atlanta grade in one place.', keywords: ['BISAP', 'SIRS', 'Marshall', 'organ failure', 'Atlanta'] },
  'ap-fluids': { title: 'Fluid planner (WATERFALL)', module: 'pancreatitis', kind: 'calculator', description: 'Weight-based moderate lactated Ringer’s plan vs the aggressive regimen that caused overload.', keywords: ['lactated Ringer', 'fluids', 'WATERFALL'] },
  'ap-collections': { title: 'Pancreatic collection classifier', module: 'pancreatitis', kind: 'interactive', description: 'Name the collection by timing and necrosis — APFC, pseudocyst, ANC or WON — and know when to drain.', keywords: ['pseudocyst', 'walled-off necrosis', 'necrosis', 'drainage'] },
  'ap-orders': { title: 'Acute pancreatitis: first-24-hour orders', module: 'pancreatitis', kind: 'interactive', description: 'Which admission orders help, which harm? Instant feedback.', keywords: ['antibiotics', 'NPO', 'feeding', 'ERCP', 'CT'] },
  // Liver
  'lft-pattern': { title: 'Liver test pattern (R ratio)', module: 'liver', kind: 'calculator', description: 'Hepatocellular, cholestatic or mixed — with red flags and a targeted differential.', keywords: ['R ratio', 'ALT', 'ALP', 'Hy’s law', 'DILI'] },
  meld: { title: 'MELD 3.0', module: 'liver', kind: 'calculator', description: '90-day mortality score used for transplant allocation in the US.', keywords: ['MELD', 'transplant', 'sodium', 'albumin'] },
  'child-pugh': { title: 'Child–Pugh score', module: 'liver', kind: 'calculator', description: 'Classic cirrhosis severity class A/B/C — drug dosing, TIPS and surgical risk.', keywords: ['Child-Pugh', 'CTP', 'cirrhosis'] },
  'apap-nomogram': { title: 'Acetaminophen nomogram', module: 'liver', kind: 'interactive', description: 'Plot a level against time on the 150 treatment line and the 300 high-risk line.', keywords: ['paracetamol', 'Rumack-Matthew', 'NAC', 'overdose'] },
  kings: { title: 'King’s College criteria', module: 'liver', kind: 'calculator', description: 'Transplant referral criteria in acute liver failure (acetaminophen and other causes).', keywords: ['ALF', 'transplant', 'King’s'] },
  'ah-scores': { title: 'Alcohol-associated hepatitis: Maddrey & Lille', module: 'liver', kind: 'calculator', description: 'Severity (Maddrey DF / MELD) and day-7 steroid response (Lille).', keywords: ['Maddrey', 'Lille', 'prednisolone', 'alcoholic hepatitis'] },
  ascites: { title: 'Ascites & SBP toolkit', module: 'liver', kind: 'calculator', description: 'SAAG interpretation, SBP diagnosis and who needs albumin.', keywords: ['SAAG', 'SBP', 'paracentesis', 'albumin', 'neutrophils'] },
  'hrs-aki': { title: 'HRS-AKI checklist (ADQI–ICA 2024)', module: 'liver', kind: 'pathway', description: 'Work through the 2024 criteria and the terlipressin plan step by step.', keywords: ['hepatorenal', 'terlipressin', 'AKI', 'albumin'] },
  'west-haven': { title: 'Hepatic encephalopathy grader', module: 'liver', kind: 'reference', description: 'West Haven grades with bedside findings and what to do at each grade.', keywords: ['West Haven', 'asterixis', 'lactulose', 'rifaximin'] },
  'cirrhosis-stages': { title: 'Cirrhosis natural history', module: 'liver', kind: 'interactive', description: 'From compensated to decompensated to ACLF — mortality and actions at each stage.', keywords: ['decompensation', 'CSPH', 'ACLF', 'recompensation'] },
  // IBD
  'uc-vs-cd': { title: 'UC or Crohn’s? Sorting game', module: 'ibd', kind: 'interactive', description: 'Sort features into ulcerative colitis, Crohn’s disease or both.', keywords: ['skip lesions', 'transmural', 'granulomas', 'PSC'] },
  'montreal-map': { title: 'Disease extent map (Montreal)', module: 'ibd', kind: 'interactive', description: 'Visualize UC extent (E1–E3) and Crohn’s location (L1–L4) on the bowel.', keywords: ['Montreal', 'proctitis', 'ileocolonic'] },
  asuc: { title: 'Acute severe UC: Truelove & Witts + day 3', module: 'ibd', kind: 'calculator', description: 'Admit or not, then predict colectomy on day 3 (Oxford criteria) and decide on rescue.', keywords: ['ASUC', 'Truelove', 'Oxford', 'infliximab', 'ciclosporin'] },
  'ibd-therapy': { title: 'Advanced therapy positioning', module: 'ibd', kind: 'reference', description: 'Guideline-ranked options for moderate–severe UC and Crohn’s, by prior exposure.', keywords: ['biologics', 'JAK', 'S1P', 'IL-23', 'vedolizumab'] },
  'eim-sort': { title: 'Extraintestinal manifestations sort', module: 'ibd', kind: 'interactive', description: 'Which EIMs track bowel activity and which run an independent course?', keywords: ['uveitis', 'episcleritis', 'erythema nodosum', 'pyoderma', 'PSC'] },
  calprotectin: { title: 'Fecal calprotectin interpreter', module: 'ibd', kind: 'calculator', description: 'Rule out IBD in IBS-like symptoms and monitor disease activity.', keywords: ['calprotectin', 'IBS'] },
} satisfies Record<string, T>;

export type ToolId = keyof typeof RAW;

export const TOOLS: ToolMeta[] = Object.entries(RAW).map(([id, t]) => ({ id, ...(t as T) }));
export const TOOL_BY_ID = Object.fromEntries(TOOLS.map((t) => [t.id, t])) as Record<ToolId, ToolMeta>;
export const toolsFor = (m: ModuleId) => TOOLS.filter((t) => t.module === m);
export const isToolId = (id: string): id is ToolId => id in RAW;
