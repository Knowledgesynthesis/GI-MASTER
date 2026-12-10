import type { ModuleContent } from '../types';

const content: ModuleContent = {
  id: 'pancreatitis',
  keyPoints: [
    'Diagnose with 2 of 3: typical pain, lipase or amylase ≥3× the upper limit, imaging. No CT when the first two are present. [@atlanta2012,acg2024ap]',
    'Severity is organ failure: transient (<48 h) = moderately severe, persistent (>48 h) = severe. [@atlanta2012]',
    'Fluids: **moderate, goal-directed lactated Ringer’s** — aggressive volumes caused overload without benefit. [@waterfall2022,acg2024ap]',
    'Feed by mouth early. **No prophylactic antibiotics**, even for necrosis. [@acg2024ap,iap2025]',
    'Biliary AP: ERCP only for cholangitis or persistent obstruction; same-admission cholecystectomy when mild. [@apec2020,poncho2015]',
    'Infected necrosis: antibiotics, then **delay and step up** — drain after walling-off, endoscopically where possible. [@pointer2021,tension2018,panter2010]',
  ],
  sections: [
    {
      id: 'diagnosis',
      title: 'Diagnosis and cause',
      blocks: [
        {
          type: 'p',
          text: 'Acute pancreatitis (AP) needs **2 of 3**: typical epigastric pain (often radiating to the back), serum lipase or amylase **≥3× the upper limit of normal**, and characteristic imaging. Lipase stays elevated longer and is preferred. [@atlanta2012,acg2024ap]',
        },
        {
          type: 'table',
          caption: 'Find the cause on day 1',
          head: ['Cause', 'Clue', 'Test'],
          rows: [
            ['Gallstones', 'Most common; ALT >150 U/L early suggests it', '**Ultrasound in every patient**'],
            ['Alcohol', 'Heavy, prolonged use', 'History; collateral history'],
            ['Hypertriglyceridemia', 'Diabetes, obesity, pregnancy, drugs; usually TG >1,000 mg/dL', 'Triglycerides (early — levels fall with fasting)'],
            ['Post-ERCP', 'Pain within hours of ERCP', 'Clinical'],
            ['Drugs, hypercalcemia, trauma', 'Azathioprine, valproate and others; hyperparathyroidism', 'Medication review; calcium'],
            ['Tumor (IPMN, adenocarcinoma)', 'Age >40 with no other cause', 'Contrast CT or MRI once recovered'],
            ['Idiopathic', 'No cause after the above', 'EUS (or MRCP); genetic testing if young or recurrent'],
          ],
        },
        { type: 'p', text: 'Diagnostic work-up per ACG 2024 and IAP 2025. [@acg2024ap,iap2025]' },
        {
          type: 'callout',
          tone: 'pitfall',
          text: '**Don’t trend lipase.** Enzyme levels do not track severity or guide feeding, and a higher lipase is not worse disease. [@acg2024ap]',
        },
        {
          type: 'callout',
          tone: 'pearl',
          text: 'Early CT (<72 h) underestimates necrosis and rarely changes management. Reserve it for diagnostic doubt or failure to improve after 48–72 h. [@acg2024ap,iap2025]',
        },
        {
          type: 'reveal',
          q: 'Epigastric pain radiating to the back and lipase 4× normal. The ED orders a contrast CT “to confirm”. Needed?',
          a: 'No. Two of three criteria are met, so the diagnosis is made. Order an abdominal ultrasound to look for gallstones instead. [@acg2024ap]',
        },
      ],
    },
    {
      id: 'severity',
      title: 'Severity is about organ failure',
      blocks: [
        {
          type: 'p',
          text: 'The **revised Atlanta classification** grades severity by organ failure (modified Marshall score ≥2 in the respiratory, renal or cardiovascular system) and by local or systemic complications. [@atlanta2012]',
        },
        { type: 'widget', id: 'ap-severity' },
        {
          type: 'table',
          caption: 'Revised Atlanta grades',
          head: ['Grade', 'Definition', 'Course'],
          rows: [
            ['Mild', 'No organ failure; no local or systemic complications', 'Usually resolves within a week; very low mortality'],
            ['Moderately severe', 'Transient organ failure (<48 h), and/or local complications, or exacerbation of comorbidity', 'Longer stay; mortality low'],
            ['Severe', '**Persistent organ failure >48 h**', 'Highest mortality — especially with infected necrosis'],
          ],
        },
        {
          type: 'list',
          items: [
            'Predictors of a severe course in the first 24–48 h: persistent SIRS, rising BUN, hematocrit >44%, age >60, obesity, comorbidity, BISAP ≥3. [@acg2024ap,bisap2008]',
            'Monitor closely in the first 48–72 h — organ failure usually declares itself early. Persistent SIRS or organ failure warrants a monitored bed.',
          ],
        },
        {
          type: 'reveal',
          q: 'Day 1: PaO₂/FiO₂ 260 that normalizes by 36 h; no collections. Atlanta grade?',
          a: 'Moderately severe — organ failure (respiratory, Marshall 2) that resolved within 48 h. Persistent beyond 48 h would make it severe. [@atlanta2012]',
        },
      ],
    },
    {
      id: 'fluids',
      title: 'Fluids: moderate and goal-directed',
      blocks: [
        {
          type: 'p',
          text: 'Use **lactated Ringer’s**. Give a 10 mL/kg bolus only if the patient is hypovolemic, then **1.5 mL/kg/h**, and reassess at 3, 12, 24, 48 and 72 h — urine output, heart rate, BUN, hematocrit, and signs of overload. Stop IV fluids once the patient is drinking. [@waterfall2022,acg2024ap]',
        },
        { type: 'widget', id: 'ap-fluids' },
        { type: 'trials', ids: ['waterfall2022'] },
        {
          type: 'callout',
          tone: 'myth',
          text: '**“Pour in fluids” is outdated.** Aggressive resuscitation (20 mL/kg bolus + 3 mL/kg/h) caused fluid overload in 20.5% vs 6.3% without improving outcomes; the trial stopped early for harm. [@waterfall2022]',
        },
        {
          type: 'reveal',
          q: '80-kg patient, mild AP, euvolemic, HR 96. Starting fluid order?',
          a: 'No bolus (not hypovolemic): lactated Ringer’s at 1.5 mL/kg/h = 120 mL/h, reassessed at 3, 12 and 24 h. [@waterfall2022]',
        },
      ],
    },
    {
      id: 'feeding',
      title: 'Feeding, pain and antibiotics',
      blocks: [
        {
          type: 'list',
          items: [
            '**Feed early by mouth** — a low-fat solid diet as soon as pain allows, usually within 24 h. No need to wait for normal lipase or zero pain. [@acg2024ap,iap2025]',
            'If oral intake fails, use **enteral** feeding (a nasogastric tube is as good as nasojejunal) rather than parenteral nutrition. [@acg2024ap]',
            'Treat pain properly — opioids are acceptable.',
            '**No prophylactic antibiotics**, even in severe or necrotizing pancreatitis. [@acg2024ap,iap2025]',
            'Antibiotics are for proven or strongly suspected infection: cholangitis, infected necrosis, pneumonia, line or urinary infection.',
          ],
        },
        { type: 'trials', ids: ['python2014'] },
        {
          type: 'reveal',
          q: 'Predicted severe AP: should you place a nasojejunal tube on day 1?',
          a: 'No. Early tube feeding was not better than an oral diet started at 72 h with tube feeding only if needed. Try oral feeding; use enteral (NG) feeding if it fails. [@python2014,acg2024ap]',
        },
      ],
    },
    {
      id: 'cause-specific',
      title: 'Treat the cause',
      blocks: [
        {
          type: 'table',
          caption: 'Cause-specific management',
          head: ['Cause', 'Management'],
          rows: [
            ['Gallstones', 'ERCP within 24 h only with cholangitis [@acg2024ap,apec2020]; same-admission cholecystectomy if mild [@poncho2015]'],
            ['Alcohol', 'Brief alcohol intervention during the admission; treat alcohol use disorder [@acg2024ap]'],
            ['Hypertriglyceridemia', 'Insulin (with dextrose) infusion, especially if hyperglycemic; long term: fibrate, glucose and weight control, stop offending drugs'],
            ['Post-ERCP', 'Prevent it: rectal NSAID for all, pancreatic stent in high-risk cases [@esge2020ercp]'],
            ['Idiopathic', 'EUS after the first unexplained attack; genetic testing if young or recurrent'],
          ],
        },
        { type: 'widget', id: 'ap-orders' },
        {
          type: 'reveal',
          q: 'Gallstone pancreatitis with bilirubin 2.4 mg/dL, no fever, improving pain. Urgent ERCP?',
          a: 'No — no cholangitis and no persistent obstruction. Watch the bilirubin; plan cholecystectomy this admission (with duct assessment if the bilirubin does not normalize). [@apec2020,acg2024ap,asge2019cbd]',
        },
      ],
    },
    {
      id: 'collections',
      title: 'Collections and necrosis',
      blocks: [
        {
          type: 'p',
          text: 'Collections are named by **time** (before or after 4 weeks) and **content** (fluid only, or necrosis). Most sterile collections resolve and need nothing. [@atlanta2012]',
        },
        { type: 'widget', id: 'ap-collections' },
        {
          type: 'table',
          caption: 'Revised Atlanta collections',
          head: ['', 'No necrosis', 'Necrosis'],
          rows: [
            ['<4 weeks', 'Acute peripancreatic fluid collection', 'Acute necrotic collection'],
            ['≥4 weeks, encapsulated', 'Pseudocyst', 'Walled-off necrosis'],
          ],
        },
        {
          type: 'steps',
          items: [
            { title: 'Suspect infection', text: 'Deterioration or fever after the first week, or gas in the collection on CT. Fine-needle aspiration is rarely needed.' },
            { title: 'Start antibiotics that penetrate necrosis', text: 'Carbapenem, or a quinolone with metronidazole.' },
            { title: 'Postpone intervention', text: 'If stable, wait until the collection is walled off (~4 weeks): immediate drainage did not improve outcomes. [@pointer2021]' },
            { title: 'Step up', text: 'Percutaneous or endoscopic transluminal drainage first; necrosectomy only if drainage fails. [@panter2010,iap2025]' },
            { title: 'Prefer the endoscopic route', text: 'Same major complications as surgery, with fewer pancreatic fistulas and shorter stays. [@tension2018]' },
          ],
        },
        { type: 'trials', ids: ['panter2010', 'tension2018', 'pointer2021'] },
        {
          type: 'list',
          items: [
            'Other complications: splanchnic vein thrombosis, pseudoaneurysm (sudden bleeding into a collection), abdominal compartment syndrome, gastric outlet obstruction.',
          ],
        },
        {
          type: 'reveal',
          q: 'Day 18: fever and gas in an acute necrotic collection; the patient is stable on a ward. Drain now?',
          a: 'Start antibiotics and postpone drainage until the collection is walled off (~4 weeks), unless the patient deteriorates despite antibiotics. Then step up — endoscopic drainage first. [@pointer2021,tension2018]',
        },
      ],
    },
    {
      id: 'after',
      title: 'After the attack',
      blocks: [
        {
          type: 'list',
          items: [
            'Screen for **diabetes** in follow-up — new-onset diabetes is common after AP, especially after necrosis.',
            'Support **alcohol abstinence** and **smoking cessation** — both drive recurrence and progression to chronic pancreatitis.',
            'Necrotizing pancreatitis: follow collections clinically, image if symptoms; delay cholecystectomy until collections resolve or ~6 weeks. [@acg2024ap]',
            'Recurrent idiopathic AP: EUS, MRCP, genetic testing.',
          ],
        },
        {
          type: 'myths',
          items: [
            { myth: 'Keep patients nil by mouth until lipase normalizes.', fact: 'Early oral feeding is safe and shortens the stay. [@acg2024ap]' },
            { myth: 'Prophylactic carbapenems prevent infected necrosis.', fact: 'Not recommended: no consistent reduction in infection or death. [@acg2024ap,iap2025]' },
            { myth: 'Infected necrosis needs immediate surgery.', fact: 'Antibiotics, then delayed step-up drainage, do better. [@pointer2021,panter2010]' },
            { myth: 'More fluid is safer in the first 24 hours.', fact: 'Aggressive fluids tripled fluid overload with no benefit. [@waterfall2022]' },
          ],
        },
      ],
    },
  ],
};

export default content;
