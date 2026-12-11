export interface TestReadinessInput {
  purpose: 'diagnosis' | 'test-of-cure';
  ppiWithin2Weeks: boolean;
  antibioticsOrBismuthWithin4Weeks: boolean;
  endoscopyIndicated: boolean;
  activeBleeding: boolean;
  weeksSinceTreatment?: number;
}

export interface TestAdvice {
  recommended: string[];
  avoid: string[];
  warnings: string[];
  ready: boolean;
}

export function hpTestAdvice(i: TestReadinessInput): TestAdvice {
  const warnings: string[] = [];
  const avoid = ['Serology (IgG) — cannot distinguish active from past infection and stays positive after cure'];
  let ready = true;
  if (i.ppiWithin2Weeks) {
    ready = false;
    warnings.push('PPI in the last 2 weeks → false negatives on breath test, stool antigen, rapid urease test and histology. Hold PPI 2 weeks (an H2-receptor antagonist can bridge symptoms).');
  }
  if (i.antibioticsOrBismuthWithin4Weeks) {
    ready = false;
    warnings.push('Antibiotics or bismuth in the last 4 weeks → suppressed bacterial load. Wait 4 weeks before testing.');
  }
  if (i.purpose === 'test-of-cure') {
    if (i.weeksSinceTreatment !== undefined && i.weeksSinceTreatment < 4) {
      ready = false;
      warnings.push('Test of cure must be ≥4 weeks after finishing eradication therapy.');
    }
    return {
      recommended: [
        'Urea breath test (preferred)',
        'Monoclonal stool antigen test',
        'Biopsy-based tests only if endoscopy is needed anyway (e.g., gastric ulcer follow-up)',
      ],
      avoid,
      warnings,
      ready,
    };
  }
  if (i.activeBleeding)
    warnings.push('Acute bleeding lowers the sensitivity of biopsy-based tests: a negative result at the index endoscopy must be repeated (within ~4 weeks or after recovery).');
  const recommended = i.endoscopyIndicated
    ? ['Biopsies: histology (antrum + body) ± rapid urease test', 'Culture or molecular (PCR) susceptibility testing where available — it guides clarithromycin/levofloxacin use']
    : ['Urea breath test', 'Monoclonal stool antigen test', 'Stool PCR for H. pylori + clarithromycin resistance where available'];
  return { recommended, avoid, warnings, ready };
}

/* ------------------------------------------------------------------ */
/* ACG 2024 regimen selection                                          */
/* ------------------------------------------------------------------ */
export interface RegimenInput {
  history: 'naive' | 'experienced';
  priorBqt: boolean;
  priorClarithromycin: boolean;
  penicillinAllergy: boolean;
  clarithromycinSusceptibility: 'unknown' | 'susceptible' | 'resistant';
  levofloxacinSusceptible: boolean;
}

export interface Regimen {
  name: string;
  components: string;
  days: number;
  strength: 'Preferred' | 'Alternative' | 'Only if susceptible';
}

export const BQT: Regimen = {
  name: 'Optimized bismuth quadruple therapy',
  components: 'PPI standard dose twice daily + bismuth subcitrate 120–300 mg or subsalicylate 300 mg four times daily + tetracycline 500 mg four times daily + metronidazole 500 mg three to four times daily',
  days: 14,
  strength: 'Preferred',
};
const RIFABUTIN: Regimen = {
  name: 'Rifabutin triple therapy',
  components: 'Omeprazole 40 mg + amoxicillin 1 g + rifabutin 50 mg, every 8 hours (co-packaged in the US)',
  days: 14,
  strength: 'Alternative',
};
const VONO_DUAL: Regimen = {
  name: 'Vonoprazan–amoxicillin dual therapy',
  components: 'Vonoprazan 20 mg twice daily + amoxicillin 1 g three times daily',
  days: 14,
  strength: 'Alternative',
};
const CLARI_TRIPLE: Regimen = {
  name: 'Clarithromycin triple therapy (vonoprazan- or PPI-based)',
  components: 'Vonoprazan 20 mg or PPI twice daily + clarithromycin 500 mg twice daily + amoxicillin 1 g twice daily',
  days: 14,
  strength: 'Only if susceptible',
};
const LEVO_TRIPLE: Regimen = {
  name: 'Levofloxacin triple therapy',
  components: 'PPI twice daily + levofloxacin 500 mg daily + amoxicillin 1 g twice daily',
  days: 14,
  strength: 'Only if susceptible',
};

export function hpRegimen(i: RegimenInput) {
  const notes: string[] = [];
  let options: Regimen[] = [];
  if (i.history === 'naive') {
    options.push(BQT);
    if (!i.penicillinAllergy) options.push(RIFABUTIN, VONO_DUAL);
    if (i.clarithromycinSusceptibility === 'susceptible' && !i.penicillinAllergy) options.push(CLARI_TRIPLE);
    if (i.clarithromycinSusceptibility !== 'susceptible')
      notes.push('Do not use clarithromycin triple therapy empirically: resistance is common and it is reserved for documented susceptibility.');
  } else {
    if (!i.priorBqt) options.push({ ...BQT, strength: 'Preferred' });
    if (!i.penicillinAllergy) options.push({ ...RIFABUTIN, strength: i.priorBqt ? 'Preferred' : 'Alternative' });
    if (i.levofloxacinSusceptible && !i.penicillinAllergy) options.push(LEVO_TRIPLE);
    if (i.priorBqt && i.penicillinAllergy)
      notes.push('Prior BQT failure + penicillin allergy: obtain susceptibility testing and refer for penicillin-allergy evaluation; most labels are not true allergy.');
    notes.push('Never repeat clarithromycin or levofloxacin after failure; avoid repeating any regimen that failed.');
    if (options.length === 0) options = [{ ...BQT, strength: 'Alternative', name: 'Optimized BQT (if not previously optimized)' }];
  }
  if (i.penicillinAllergy)
    notes.push('Penicillin allergy: refer for allergy testing — delabeling opens amoxicillin-based options.');
  notes.push('Confirm eradication in everyone: urea breath test or stool antigen ≥4 weeks after therapy, off PPI for 2 weeks.');
  return { options, notes };
}
