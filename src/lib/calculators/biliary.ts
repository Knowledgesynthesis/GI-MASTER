import type { Tone } from './types';

/* ------------------------------------------------------------------ */
/* Organ dysfunction shared by TG18 cholangitis & cholecystitis grade III */
/* ------------------------------------------------------------------ */
export interface OrganDysfunction {
  cardiovascular: boolean; // dopamine ≥5 µg/kg/min or any norepinephrine
  neurological: boolean; // disturbance of consciousness
  respiratory: boolean; // PaO2/FiO2 < 300
  renal: boolean; // oliguria or creatinine > 2.0 mg/dL
  hepatic: boolean; // PT-INR > 1.5
  hematological: boolean; // platelets < 100,000/mm³
}

export const anyOrganDysfunction = (o: OrganDysfunction) => Object.values(o).some(Boolean);

/* ------------------------------------------------------------------ */
/* TG18 acute cholangitis (Kiriyama 2018)                               */
/* ------------------------------------------------------------------ */
export interface Tg18CholangitisInput {
  // A. Systemic inflammation
  fever: boolean; // >38 °C and/or shaking chills
  labInflammation: boolean; // WBC <4 or >10 ×10³/µL, CRP ≥1 mg/dL
  // B. Cholestasis
  jaundice: boolean; // T-bil ≥2 mg/dL
  abnormalLfts: boolean; // ALP, GGT, AST, ALT >1.5× ULN
  // C. Imaging
  biliaryDilatation: boolean;
  etiologyOnImaging: boolean; // stricture, stone, stent
  // Grade II modifiers
  wbcAbnormalII: boolean; // >12,000 or <4,000
  highFever: boolean; // ≥39 °C
  age75: boolean;
  bili5: boolean; // T-bil ≥5 mg/dL
  hypoalbuminemia: boolean; // < 0.7 × lower limit of normal
  organs: OrganDysfunction;
}

export function tg18Cholangitis(i: Tg18CholangitisInput) {
  const A = i.fever || i.labInflammation;
  const B = i.jaundice || i.abnormalLfts;
  const C = i.biliaryDilatation || i.etiologyOnImaging;
  const diagnosis: 'Definite' | 'Suspected' | 'Not met' = A && B && C ? 'Definite' : A && (B || C) ? 'Suspected' : 'Not met';
  const gradeIICount = [i.wbcAbnormalII, i.highFever, i.age75, i.bili5, i.hypoalbuminemia].filter(Boolean).length;
  const grade: 'I' | 'II' | 'III' = anyOrganDysfunction(i.organs) ? 'III' : gradeIICount >= 2 ? 'II' : 'I';
  const tone: Tone = grade === 'III' ? 'critical' : grade === 'II' ? 'high' : 'moderate';
  const plan = {
    I: 'Grade I (mild): antibiotics; biliary drainage if no response within 24 h — and definitive treatment of the cause (e.g., ERCP for stones).',
    II: 'Grade II (moderate): antibiotics + early biliary drainage (ERCP preferred; ASGE suggests within 48 h).',
    III: 'Grade III (severe): resuscitate, organ support, antibiotics, then urgent biliary drainage as soon as the patient can tolerate it.',
  }[grade];
  return { A, B, C, diagnosis, grade, gradeIICount, tone, plan };
}

/* ------------------------------------------------------------------ */
/* TG18 acute cholecystitis (Yokoe 2018)                                */
/* ------------------------------------------------------------------ */
export interface Tg18CholecystitisInput {
  murphy: boolean;
  ruqMassPainTenderness: boolean;
  fever: boolean;
  elevatedCrp: boolean;
  elevatedWbc: boolean;
  imaging: boolean;
  // Grade II
  wbcOver18: boolean;
  palpableMass: boolean;
  duration72h: boolean;
  markedLocalInflammation: boolean; // gangrenous, emphysematous, abscess, biliary peritonitis
  organs: OrganDysfunction;
}

export function tg18Cholecystitis(i: Tg18CholecystitisInput) {
  const A = i.murphy || i.ruqMassPainTenderness;
  const B = i.fever || i.elevatedCrp || i.elevatedWbc;
  const C = i.imaging;
  const diagnosis: 'Definite' | 'Suspected' | 'Not met' = A && B && C ? 'Definite' : A && B ? 'Suspected' : 'Not met';
  const gradeII = i.wbcOver18 || i.palpableMass || i.duration72h || i.markedLocalInflammation;
  const grade: 'I' | 'II' | 'III' = anyOrganDysfunction(i.organs) ? 'III' : gradeII ? 'II' : 'I';
  const tone: Tone = grade === 'III' ? 'critical' : grade === 'II' ? 'high' : 'moderate';
  const plan = {
    I: 'Grade I (mild): early laparoscopic cholecystectomy (ideally ≤72 h, acceptable within 7 days of onset) if fit for surgery.',
    II: 'Grade II (moderate): early laparoscopic cholecystectomy at an experienced center if fit; otherwise antibiotics ± gallbladder drainage, then delayed surgery.',
    III: 'Grade III (severe): organ support + antibiotics. Early cholecystectomy only at specialized centers when organ failure rapidly reverses and no negative predictors; otherwise urgent gallbladder drainage (percutaneous or EUS-guided).',
  }[grade];
  return { A, B, C, diagnosis, grade, tone, plan };
}

/* ------------------------------------------------------------------ */
/* ASGE 2019 choledocholithiasis risk stratification                    */
/* ------------------------------------------------------------------ */
export interface AsgeInput {
  cbdStoneOnImaging: boolean;
  cholangitis: boolean;
  bilirubinOver4: boolean;
  dilatedCbd: boolean; // >6 mm with gallbladder in situ
  abnormalLiverTests: boolean;
  ageOver55: boolean;
}

export function asgeCholedocholithiasis(i: AsgeInput) {
  const high = i.cbdStoneOnImaging || i.cholangitis || (i.bilirubinOver4 && i.dilatedCbd);
  const intermediate = !high && (i.abnormalLiverTests || i.ageOver55 || i.dilatedCbd || i.bilirubinOver4);
  const risk: 'High' | 'Intermediate' | 'Low' = high ? 'High' : intermediate ? 'Intermediate' : 'Low';
  const tone: Tone = high ? 'high' : intermediate ? 'moderate' : 'low';
  const plan = {
    High: 'Proceed to ERCP (or intraoperative cholangiography / laparoscopic CBD exploration at cholecystectomy, depending on local expertise).',
    Intermediate: 'Confirm first with EUS or MRCP (or intraoperative cholangiography/laparoscopic ultrasound). Avoid diagnostic ERCP — it carries pancreatitis and perforation risk.',
    Low: 'Cholecystectomy without additional bile-duct imaging.',
  }[risk];
  return { risk, tone, plan };
}
