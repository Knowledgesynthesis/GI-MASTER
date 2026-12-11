import type { ModuleContent } from '../types';

const content: ModuleContent = {
  id: 'liver',
  keyPoints: [
    'Read liver tests by pattern: R ratio ≥5 hepatocellular, ≤2 cholestatic. ALT in the thousands: ischemia, acetaminophen, viral hepatitis or a passing stone. [@acg2017lft]',
    'Acute liver failure = INR ≥1.5 + any encephalopathy, no prior cirrhosis, illness <26 weeks — call a transplant center early. [@acg2023alf]',
    'Acetaminophen: plot a ≥4-h level against the 150 line; unknown timing, repeated ingestion or late presentation → treat when in doubt. [@dart2023]',
    'MELD 3.0 estimates 90-day mortality; a carvedilol-type beta-blocker for clinically significant portal hypertension prevents decompensation. [@meld3,predesci2019]',
    'Tap every admitted patient with ascites: PMN ≥250/mm³ = SBP → third-generation cephalosporin + albumin. [@aasld2021ascites,sort1999]',
    'HRS-AKI: no response 24 h after volume repletion and no other cause → terlipressin + albumin. [@adqi2024,confirm2021]',
    'Severe alcohol-associated hepatitis (MELD >20): prednisolone if no contraindication; stop at day 7 if Lille ≥0.45. [@acg2024ald,lille2007]',
  ],
  sections: [
    {
      id: 'patterns',
      title: 'Reading liver tests',
      blocks: [
        {
          type: 'p',
          text: 'Classify injury before chasing causes. The **R ratio** = (ALT ÷ ALT upper limit) ÷ (ALP ÷ ALP upper limit): **≥5 hepatocellular, ≤2 cholestatic, 2–5 mixed**. Then add bilirubin and INR to judge severity. [@acg2017lft,acg2021dili]',
        },
        { type: 'widget', id: 'lft-pattern' },
        {
          type: 'table',
          caption: 'ALT in the thousands',
          head: ['Cause', 'Clues'],
          rows: [
            ['Ischemic hepatitis', 'Shock or heart failure; very high LDH; ALT falls by half within days'],
            ['Acetaminophen', 'Often ALT >3,000 U/L — check a level in every patient, whatever the history'],
            ['Acute viral hepatitis', 'IgM anti-HAV, HBsAg + IgM anti-HBc, anti-HEV IgM'],
            ['Passing common duct stone', 'Pain; transient spike, then rapid fall with a cholestatic tail'],
            ['Autoimmune hepatitis', 'IgG, ANA and anti-smooth muscle antibody; biopsy'],
            ['Wilson disease (acute)', 'Young; hemolysis; ALP:bilirubin <4 and AST:ALT >2.2'],
            ['Budd–Chiari syndrome', 'Ascites, tender hepatomegaly; Doppler ultrasound'],
          ],
        },
        { type: 'p', text: 'Differential per the ACG guidelines on abnormal liver chemistries and acute liver failure. [@acg2017lft,acg2023alf]' },
        {
          type: 'callout',
          tone: 'pearl',
          title: 'Hy’s law',
          text: 'Drug-induced hepatocellular injury with jaundice (ALT >3× ULN and bilirubin >2× ULN, without cholestasis) carries about 10% mortality or need for transplant. Stop the drug and monitor closely. [@acg2021dili]',
        },
        {
          type: 'callout',
          tone: 'pearl',
          text: 'AST:ALT >2 points to alcohol. In alcohol-associated hepatitis, AST and ALT rarely exceed 400 U/L — higher values suggest another or an additional cause. [@acg2024ald]',
        },
        {
          type: 'reveal',
          q: 'ALT 620 U/L (ULN 40), ALP 180 U/L (ULN 120). Pattern?',
          a: 'R = (620/40) ÷ (180/120) = 15.5 ÷ 1.5 ≈ 10.3 → hepatocellular. [@acg2021dili]',
        },
      ],
    },
    {
      id: 'alf',
      title: 'Acute liver failure',
      blocks: [
        {
          type: 'p',
          text: '**ALF** = coagulopathy (INR ≥1.5) **plus any degree of encephalopathy** in a patient without pre-existing cirrhosis, with illness <26 weeks. Hyperacute presentations (encephalopathy within a week of jaundice) are typical of acetaminophen and carry the best spontaneous survival despite dramatic numbers. [@acg2023alf,ogrady1989]',
        },
        {
          type: 'steps',
          items: [
            { title: 'Recognize and transfer', text: 'Any encephalopathy with INR ≥1.5: ICU care and early contact with a transplant center.' },
            { title: 'Find and treat the cause', text: 'Acetaminophen level (always), viral serologies, autoimmune markers, Wilson work-up, pregnancy test, toxicology, Doppler ultrasound, mushroom history. NAC for acetaminophen; antivirals for hepatitis B; delivery for pregnancy-related liver failure.' },
            { title: 'NAC beyond acetaminophen', text: 'In non-acetaminophen ALF with early encephalopathy (grade I–II), IV NAC improved transplant-free survival. [@lee2009,acg2023alf]' },
            { title: 'Protect the brain', text: 'Grade III–IV encephalopathy: intubate, head of bed 30°, hypertonic saline to sodium 145–155 mmol/L, treat fever, avoid hypotension. [@acg2023alf]' },
            { title: 'Support the rest', text: 'Frequent glucose checks, infection surveillance, renal replacement for AKI or hyperammonemia; no prophylactic FFP.' },
            { title: 'Decide on listing', text: 'Apply King’s College criteria — and repeat them as the patient evolves. [@ogrady1989]' },
          ],
        },
        { type: 'widget', id: 'kings' },
        { type: 'trials', ids: ['lee2009'] },
        {
          type: 'callout',
          tone: 'pitfall',
          text: 'In ALF the INR measures synthetic failure, not bleeding risk. Do not correct it with FFP unless there is bleeding or a procedure — that erases your best prognostic marker. [@acg2023alf]',
        },
        {
          type: 'reveal',
          q: 'A 24-year-old with jaundice for 5 days is now confused; INR 2.6, ALT 3,400 U/L, acetaminophen undetectable. What now?',
          a: 'This is ALF (encephalopathy + INR ≥1.5). Start IV N-acetylcysteine — an undetectable level does not exclude acetaminophen taken days earlier, and NAC also helps early-grade non-acetaminophen ALF. Arrange ICU care and call the transplant center today. [@acg2023alf,lee2009,dart2023]',
        },
      ],
    },
    {
      id: 'acetaminophen',
      title: 'Acetaminophen poisoning',
      blocks: [
        {
          type: 'p',
          text: 'Acetaminophen is the leading cause of ALF in the US, and the injury is preventable: NAC started within 8 hours of ingestion nearly eliminates hepatotoxicity. [@dart2023]',
        },
        { type: 'widget', id: 'apap-nomogram' },
        {
          type: 'steps',
          items: [
            { title: 'Single acute ingestion, known time', text: 'Measure the level at ≥4 h and plot it: on or above the **150 µg/mL line at 4 h** → NAC. If a level will not be available within 8 h of ingestion, start NAC first. [@dart2023]' },
            { title: 'Unknown time, repeated or staggered ingestion, or >24 h', text: 'The nomogram does not apply. Unknown time → start NAC. Repeated/staggered or late presentation → NAC if acetaminophen >20 µg/mL or AST/ALT are abnormal. [@dart2023]' },
            { title: 'Dose', text: 'IV NAC totaling at least 300 mg/kg over the first ~20–24 h, with weight capped at 100 kg. Above the **300 line**, a higher dose may be warranted — involve toxicology. [@dart2023]' },
            { title: 'Massive ingestion', text: 'Hemodialysis if acetaminophen ≥900 µg/mL with acidosis or altered mental status, alongside NAC. [@dart2023]' },
            { title: 'Before stopping', text: 'Continue NAC until acetaminophen is undetectable, AST/ALT are normal or clearly falling, INR is <2 and the patient is well. [@dart2023]' },
          ],
        },
        {
          type: 'callout',
          tone: 'pitfall',
          text: 'A 2-hour level below the line means nothing — absorption is incomplete. Never use a level drawn before 4 h to rule out toxicity.',
        },
        {
          type: 'reveal',
          q: 'A patient took “a lot of Tylenol over the past two days”. Level 32 µg/mL, ALT 88 U/L. Treat?',
          a: 'Yes. Repeated supratherapeutic ingestion: the nomogram does not apply; acetaminophen >20 µg/mL (and an abnormal ALT) means NAC. [@dart2023]',
        },
      ],
    },
    {
      id: 'cirrhosis',
      title: 'Cirrhosis: staging and prognosis',
      blocks: [
        {
          type: 'p',
          text: 'Cirrhosis is two diseases. **Compensated** patients live for years; the first **decompensation** — ascites, variceal bleeding or encephalopathy — changes prognosis abruptly. One-year mortality climbs from about 1% (no varices or ascites) to 3.4% (varices), 20% (ascites) and 57% (bleeding). [@damico2006]',
        },
        { type: 'widget', id: 'cirrhosis-stages' },
        { type: 'widget', id: 'meld' },
        {
          type: 'list',
          items: [
            '**MELD 3.0** (bilirubin, INR, creatinine, sodium, albumin, sex) predicts 90-day mortality and is used for US transplant allocation. [@meld3] Refer for transplant evaluation at MELD ≥15 or at the first decompensation.',
            '**Child–Pugh** still guides drug dosing, TIPS candidacy and surgical risk. [@pugh1973]',
            '**Clinically significant portal hypertension (CSPH)** can be diagnosed without HVPG: liver stiffness ≥25 kPa rules it in; ≤15 kPa with platelets ≥150 ×10⁹/L rules it out. [@baveno7]',
            '**Carvedilol** (or another non-selective beta-blocker) for CSPH prevents decompensation; patients on it do not need screening endoscopy. [@predesci2019,baveno7,aasld2024ph]',
            'Hepatocellular carcinoma surveillance: ultrasound (± AFP) every 6 months.',
          ],
        },
        { type: 'widget', id: 'child-pugh' },
        { type: 'trials', ids: ['predesci2019'] },
        {
          type: 'reveal',
          q: 'Compensated cirrhosis, liver stiffness 31 kPa, platelets 98 ×10⁹/L, no ascites. Screening endoscopy or carvedilol?',
          a: 'Carvedilol. Stiffness ≥25 kPa establishes CSPH; a beta-blocker prevents decompensation, making screening endoscopy for varices unnecessary if it is tolerated. [@baveno7,predesci2019]',
        },
      ],
    },
    {
      id: 'ascites',
      title: 'Ascites',
      blocks: [
        {
          type: 'p',
          text: 'Do a diagnostic paracentesis in **new ascites** and in **every admitted patient with cirrhosis and ascites**. It is safe despite a raised INR or low platelets — no routine FFP or platelets. [@aasld2021ascites]',
        },
        { type: 'widget', id: 'ascites' },
        {
          type: 'table',
          caption: 'Reading the fluid',
          head: ['Result', 'Points to'],
          rows: [
            ['SAAG ≥1.1 g/dL, protein <2.5 g/dL', 'Cirrhosis'],
            ['SAAG ≥1.1 g/dL, protein ≥2.5 g/dL', 'Cardiac ascites, Budd–Chiari syndrome'],
            ['SAAG <1.1 g/dL', 'Peritoneal carcinomatosis, tuberculosis, pancreatic ascites, nephrotic syndrome'],
          ],
        },
        { type: 'p', text: 'Serum–ascites albumin gradient interpretation. [@runyon1992,aasld2021ascites]' },
        {
          type: 'steps',
          items: [
            { title: 'Sodium restriction', text: '2 g (88 mmol) per day — no fluid restriction unless sodium is <125 mmol/L.' },
            { title: 'Diuretics', text: 'Spironolactone 100 mg ± furosemide 40 mg each morning, increased together (100:40) to 400:160 mg as needed.' },
            { title: 'Avoid harm', text: 'No NSAIDs; avoid ACE inhibitors and ARBs in refractory ascites.' },
            { title: 'Large-volume paracentesis', text: 'Give albumin 6–8 g per liter removed when >5 L is drained.' },
            { title: 'Refractory ascites', text: 'Serial paracentesis or TIPS, and transplant referral.' },
          ],
        },
        { type: 'p', text: 'Management per AASLD 2021 guidance. [@aasld2021ascites]' },
        {
          type: 'reveal',
          q: 'Ascitic albumin 1.0 g/dL, serum albumin 2.8 g/dL, ascitic protein 1.2 g/dL. Interpretation?',
          a: 'SAAG = 1.8 g/dL (portal hypertension) with low protein: cirrhotic ascites. Low ascitic protein also means a higher SBP risk. [@runyon1992,aasld2021ascites]',
        },
      ],
    },
    {
      id: 'sbp',
      title: 'Spontaneous bacterial peritonitis',
      blocks: [
        {
          type: 'p',
          text: 'SBP is often silent. Tap anyone with ascites who is admitted or develops fever, abdominal pain, encephalopathy, AKI or GI bleeding. **Ascitic neutrophils ≥250 cells/mm³** = SBP. [@aasld2021ascites]',
        },
        {
          type: 'steps',
          items: [
            { title: 'Treat immediately', text: 'IV third-generation cephalosporin for community-acquired SBP; broader cover if nosocomial or after recent antibiotics. Inoculate blood-culture bottles at the bedside.' },
            { title: 'Give albumin', text: '1.5 g/kg on day 1 and 1 g/kg on day 3 when creatinine >1 mg/dL, BUN >30 mg/dL or bilirubin >4 mg/dL. [@sort1999,aasld2021ascites]' },
            { title: 'Think secondary peritonitis', text: 'Polymicrobial culture, ascitic protein >1 g/dL, glucose <50 mg/dL or LDH above the serum upper limit → CT for perforation or abscess.' },
            { title: 'Check the response', text: 'Repeat paracentesis at 48 h if not improving.' },
            { title: 'Prevent recurrence', text: 'Long-term prophylaxis after an episode of SBP.' },
          ],
        },
        { type: 'trials', ids: ['sort1999'] },
        {
          type: 'reveal',
          q: 'Ascitic PMN 610/mm³, creatinine 1.4 mg/dL, bilirubin 3.1 mg/dL. Treatment?',
          a: 'IV cefotaxime or ceftriaxone plus albumin 1.5 g/kg on day 1 and 1 g/kg on day 3 (creatinine >1 mg/dL). Albumin cut renal failure (10% vs 33%) and death (10% vs 29%). [@sort1999,aasld2021ascites]',
        },
      ],
    },
    {
      id: 'hrs-aki',
      title: 'AKI and hepatorenal syndrome',
      blocks: [
        {
          type: 'p',
          text: 'The 2024 ADQI–ICA consensus simplified the diagnosis. **HRS-AKI**: cirrhosis with ascites, KDIGO-defined AKI, **no improvement within 24 h of adequate volume resuscitation** (when indicated), and no strong evidence of another cause. The old 48-hour albumin challenge is gone. [@adqi2024]',
        },
        { type: 'widget', id: 'hrs-aki' },
        {
          type: 'steps',
          items: [
            { title: 'Stage it', text: 'KDIGO, using the lowest stable creatinine of the past 3 months as baseline. [@adqi2024]' },
            { title: 'Remove precipitants', text: 'Stop diuretics, NSAIDs and other nephrotoxins; review beta-blockers if hypotensive; screen for infection and GI bleeding.' },
            { title: 'Restore volume when indicated', text: 'Albumin (20–25%) for suspected hypovolemia; blood for bleeding. [@adqi2024,aasld2021ascites]' },
            { title: 'No response in 24 h → vasoconstrictor', text: 'Terlipressin + albumin 20–40 g/day first line; norepinephrine as the alternative; midodrine + octreotide only when neither is possible. [@adqi2024]' },
            { title: 'Monitor and stop', text: 'Increase terlipressin if creatinine has not fallen ≥25%; stop if no response after 48 h at the maximum dose; maximum 14 days. [@adqi2024]' },
            { title: 'Refer for transplant', text: 'Vasoconstrictors are a bridge: HRS-AKI marks very advanced disease.' },
          ],
        },
        { type: 'trials', ids: ['confirm2021'] },
        {
          type: 'callout',
          tone: 'pitfall',
          title: 'Terlipressin and the lungs',
          text: 'Respiratory failure was more frequent with terlipressin. Check oxygen saturation (avoid if <90%) and volume status before every dose, and be cautious with creatinine ≥5 mg/dL or ACLF grade 3. [@confirm2021]',
        },
        {
          type: 'reveal',
          q: 'Creatinine rose from 0.9 to 1.8 mg/dL over 2 days in a patient with ascites; diuretics stopped, albumin given; 24 h later creatinine is 1.9, urine sediment bland, no shock. Diagnosis and treatment?',
          a: 'HRS-AKI (no response 24 h after volume resuscitation, no alternative cause). Start terlipressin with albumin if oxygenation and volume status allow; refer for transplant evaluation. [@adqi2024,confirm2021]',
        },
      ],
    },
    {
      id: 'encephalopathy',
      title: 'Hepatic encephalopathy',
      blocks: [
        { type: 'widget', id: 'west-haven' },
        {
          type: 'steps',
          items: [
            { title: 'Exclude mimics', text: 'Hypoglycemia, sepsis, intracranial bleeding (falls, coagulopathy), intoxication, Wernicke encephalopathy, uremia.' },
            { title: 'Find the precipitant', text: 'Infection, GI bleeding, constipation, dehydration or overdiuresis, hypokalemia, hyponatremia, sedatives and opioids, AKI, recent TIPS — one is found in most episodes. [@he2014]' },
            { title: 'Lactulose', text: 'Titrate to 2–3 soft stools per day; by enema if the patient cannot swallow safely. [@he2014]' },
            { title: 'Rifaximin after a recurrence', text: 'Add rifaximin 550 mg twice daily as secondary prophylaxis. [@bass2010,he2014]' },
            { title: 'Feed', text: 'Do not restrict protein: 1.2–1.5 g/kg/day with a late-evening snack. [@he2014]' },
          ],
        },
        { type: 'trials', ids: ['bass2010'] },
        {
          type: 'callout',
          tone: 'pitfall',
          title: 'Don’t treat the ammonia',
          text: 'Ammonia levels do not diagnose, grade or monitor HE. A normal level in a confused patient should prompt a search for another cause. [@he2014]',
        },
        {
          type: 'reveal',
          q: 'A patient with cirrhosis is drowsy and has asterixis after starting furosemide; K⁺ 2.9 mmol/L, constipated for 3 days. Management?',
          a: 'Overt HE (West Haven II) with precipitants: stop the diuretic, replace potassium and fluid, lactulose to 2–3 stools/day, screen for infection and bleeding. Add rifaximin if this is a recurrence. [@he2014]',
        },
      ],
    },
    {
      id: 'alcohol-aclf',
      title: 'Alcohol-associated hepatitis and ACLF',
      blocks: [
        {
          type: 'p',
          text: '**Alcohol-associated hepatitis**: jaundice within 8 weeks of heavy drinking (>6 months, <60 days abstinent), AST >50 U/L, AST:ALT >1.5 with both <400 U/L, and bilirubin >3 mg/dL. Biopsy only when the diagnosis is uncertain. [@acg2024ald]',
        },
        { type: 'widget', id: 'ah-scores' },
        {
          type: 'steps',
          items: [
            { title: 'Grade it', text: 'MELD >20 (or Maddrey ≥32) = severe, with high 90-day mortality. [@acg2024ald,maddrey1978]' },
            { title: 'Screen before steroids', text: 'Infection, GI bleeding, AKI and uncontrolled diabetes.' },
            { title: 'Prednisolone 40 mg/day for 28 days', text: 'For severe disease without contraindications. Check the Lille score at day 7: **≥0.45 = non-response → stop**. [@acg2024ald,lille2007]' },
            { title: 'Nutrition', text: '35–40 kcal/kg and 1.2–1.5 g/kg of protein per day; enteral feeding if intake is poor. [@acg2024ald]' },
            { title: 'Treat the alcohol use disorder', text: 'Abstinence determines long-term survival; selected patients are candidates for early liver transplant. [@acg2024ald]' },
          ],
        },
        { type: 'trials', ids: ['stopah2015'] },
        {
          type: 'p',
          text: '**Acute-on-chronic liver failure (ACLF)** is acute decompensation with organ failure and high short-term mortality: 28-day mortality was about 22%, 32% and 77% for ACLF grades 1, 2 and 3. Treat precipitants, provide organ support in ICU, and assess for urgent transplantation. [@canonic2013,easl2023aclf]',
        },
        {
          type: 'reveal',
          q: 'Severe alcohol-associated hepatitis on prednisolone: day-7 Lille score 0.61. Next?',
          a: 'Non-response (Lille ≥0.45): stop prednisolone — continuing adds infection risk without benefit. Focus on nutrition, alcohol treatment and transplant assessment where appropriate. [@lille2007,acg2024ald]',
        },
      ],
    },
  ],
};

export default content;
