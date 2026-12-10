import type { ModuleContent } from '../types';

const content: ModuleContent = {
  id: 'lgib',
  keyPoints: [
    'Most lower GI bleeds stop on their own — but 10–15% of severe hematochezia is from an **upper** source. [@acg2023lgib]',
    '**Oakland ≤8** identifies patients who can be discharged for outpatient colonoscopy. [@oakland2017,acg2023lgib]',
    'Unstable or ongoing bleeding (shock index ≥1): **CT angiography first**, then catheter embolization. [@acg2023lgib,bsg2019]',
    'Colonoscopy within 24 h does not beat next-available colonoscopy after a proper prep. [@niikura2020,acg2023lgib]',
    'Restrictive transfusion (Hb <7 g/dL; <8 g/dL with cardiovascular disease) and no tranexamic acid. [@acg2023lgib,haltit2020]',
    'Stop primary-prevention aspirin for good; keep secondary-prevention aspirin. [@acg2023lgib,acgcag2022]',
  ],
  sections: [
    {
      id: 'causes',
      title: 'Who bleeds from below, and from what?',
      blocks: [
        {
          type: 'p',
          text: 'Acute lower GI bleeding (LGIB) presents with hematochezia or maroon stool. Most episodes **stop spontaneously**, and deaths usually come from comorbidity rather than exsanguination — so the job is to triage safely, find the source, and prevent recurrence. [@acg2023lgib,bsg2019]',
        },
        {
          type: 'table',
          caption: 'Common causes',
          head: ['Cause', 'Clues', 'Notes'],
          rows: [
            ['Diverticular bleeding', 'Painless, large-volume, older patient', 'Most common cause; usually stops; recurs in a minority'],
            ['Ischemic colitis', 'Crampy pain, then bloody diarrhea; vascular risk factors', 'Usually self-limited; right-sided disease does worse'],
            ['Hemorrhoids or fissure', 'Bright red blood on the paper or coating the stool', 'Still examine the colon when age or symptoms warrant'],
            ['Angioectasia', 'Older, recurrent, iron deficiency; CKD or aortic stenosis', 'Often also in the small bowel'],
            ['Post-polypectomy bleeding', 'Up to ~2 weeks after polyp removal', 'Clips usually control it'],
            ['Colitis (IBD, infection, radiation)', 'Diarrhea, urgency, systemic features', 'Stool tests; see the IBD module'],
            ['Colorectal cancer', 'Change in bowel habit, anemia, weight loss', 'Typically slow, intermittent bleeding'],
          ],
        },
        {
          type: 'callout',
          tone: 'pitfall',
          title: 'Hematochezia with shock may be upper GI',
          text: 'About 10–15% of severe hematochezia comes from an upper source. Do upper endoscopy first when the BUN:creatinine ratio is high, the patient takes NSAIDs, has cirrhosis or a previous ulcer. [@acg2023lgib]',
        },
        { type: 'widget', id: 'upper-or-lower' },
        {
          type: 'reveal',
          q: 'A 78-year-old on aspirin passes a large amount of painless red blood; HR 88, BP 132/76, BUN 16 mg/dL, creatinine 1.1 mg/dL. Most likely source?',
          a: 'Diverticular bleeding: painless, large-volume, elderly, on aspirin. The normal BUN:creatinine ratio and stable vitals make an upper source unlikely. [@acg2023lgib]',
        },
      ],
    },
    {
      id: 'triage',
      title: 'Triage with the Oakland score',
      blocks: [
        {
          type: 'p',
          text: 'Seven bedside variables — age, sex, previous LGIB admission, blood on rectal examination, heart rate, systolic blood pressure and hemoglobin — make up the **Oakland score**. A score **≤8** predicts a ~95% probability of safe discharge. [@oakland2017,acg2023lgib]',
        },
        { type: 'widget', id: 'oakland' },
        {
          type: 'compare',
          columns: [
            { title: 'Unstable (shock index ≥1)', tone: 'bad', items: ['Resuscitate', 'Consider an upper source', '**CT angiography** → embolization'] },
            { title: 'Stable, Oakland >8', tone: 'neutral', items: ['Admit', 'Restrictive transfusion', 'Next-available colonoscopy after prep'] },
            { title: 'Stable, Oakland ≤8', tone: 'good', items: ['Discharge', 'Outpatient colonoscopy', 'Review antithrombotics'] },
          ],
        },
        {
          type: 'callout',
          tone: 'pearl',
          text: 'A **shock index** (heart rate ÷ systolic BP) above 1 defines an unstable bleed and predicts active extravasation on CTA — image these patients early. [@bsg2019]',
        },
        {
          type: 'reveal',
          q: 'A 32-year-old woman has bright red blood after defecation, seen on rectal examination. HR 78, SBP 134 mmHg, Hb 13.4 g/dL, no previous admissions. Oakland score and plan?',
          a: 'Oakland 8: age <40 (0), female (0), no previous LGIB admission (0), blood on rectal exam (1), HR 70–89 (1), SBP 130–159 (2), Hb 13–15.9 (4). At the threshold — discharge with outpatient evaluation. Note how heavily blood pressure and hemoglobin weigh: an SBP of 128 would have scored 9. [@oakland2017]',
        },
      ],
    },
    {
      id: 'imaging',
      title: 'Ongoing bleeding: CT angiography first',
      blocks: [
        {
          type: 'p',
          text: 'When bleeding is ongoing and hemodynamically significant, **CTA** localizes it quickly — it detects bleeding at about 0.3–0.5 mL/min — and maps the vessel for the interventional radiologist. [@acg2023lgib]',
        },
        { type: 'widget', id: 'lgib-pathway' },
        { type: 'widget', id: 'bleed-imaging' },
        {
          type: 'list',
          items: [
            'Positive CTA → **catheter angiography with super-selective embolization** as soon as possible; bowel ischemia is uncommon. [@acg2023lgib,bsg2019]',
            'Negative CTA → bleeding has slowed or stopped: colonoscopy after a full prep. Repeat CTA if brisk bleeding recurs. [@acg2023lgib]',
            'Surgery is the last resort, after failed radiologic and endoscopic therapy — and only once the source is localized. [@acg2023lgib]',
          ],
        },
        {
          type: 'reveal',
          q: 'Why not go straight to a tagged red-cell scan?',
          a: 'It detects slower bleeding (0.05–0.1 mL/min) but localizes poorly and takes longer. CTA is faster, widely available and guides embolization. [@acg2023lgib]',
        },
      ],
    },
    {
      id: 'colonoscopy',
      title: 'Colonoscopy: timing and therapy',
      blocks: [
        {
          type: 'p',
          text: 'For stable patients, inpatient colonoscopy at the **next available opportunity after a full bowel preparation** (4–6 L of polyethylene glycol until the effluent is clear) is the standard. [@acg2023lgib]',
        },
        { type: 'trials', ids: ['niikura2020'] },
        {
          type: 'callout',
          tone: 'myth',
          text: '**Urgent colonoscopy (<24 h) is not better.** It did not reduce rebleeding, transfusion, length of stay or mortality compared with elective timing. [@niikura2020,acg2023lgib]',
        },
        {
          type: 'list',
          items: [
            'Diverticular bleeding with stigmata (active bleeding, visible vessel, adherent clot): clips or endoscopic band ligation; tattoo the site. [@acg2023lgib]',
            'Post-polypectomy bleeding: clips.',
            'Angioectasia: argon plasma coagulation.',
          ],
        },
        {
          type: 'reveal',
          q: 'A stable patient admitted with diverticular bleeding asks why colonoscopy is tomorrow and not tonight. Your answer?',
          a: 'A clean colon matters more than speed: in trials, colonoscopy within 24 h did not improve rebleeding, transfusion or survival. [@niikura2020]',
        },
      ],
    },
    {
      id: 'antithrombotics',
      title: 'Transfusion and antithrombotics',
      blocks: [
        {
          type: 'list',
          items: [
            'Transfuse at **Hb <7 g/dL**, or **<8 g/dL** with cardiovascular disease. [@acg2023lgib]',
            'No tranexamic acid. [@haltit2020]',
            '**Primary-prevention aspirin: stop**, and usually do not restart. [@acg2023lgib]',
            '**Secondary-prevention aspirin: continue**; if held, restart as soon as hemostasis is secure. [@acg2023lgib,acgcag2022]',
            'Anticoagulants: hold; reverse only life-threatening bleeding; restart after hemostasis. [@acgcag2022]',
            'NSAIDs raise the risk of diverticular rebleeding — avoid them. [@acg2023lgib]',
          ],
        },
        { type: 'widget', id: 'antithrombotics' },
        {
          type: 'reveal',
          q: 'A 70-year-old takes aspirin 81 mg “for prevention” — no coronary, cerebral or peripheral vascular disease — and is admitted with diverticular bleeding. Restart aspirin at discharge?',
          a: 'No. Primary-prevention aspirin should be stopped after LGIB; the bleeding risk outweighs the small benefit. [@acg2023lgib]',
        },
      ],
    },
    {
      id: 'special',
      title: 'When the source is elusive',
      blocks: [
        {
          type: 'table',
          caption: 'Situations',
          head: ['Situation', 'Approach'],
          rows: [
            ['Upper endoscopy and colonoscopy are negative', 'Suspected small-bowel bleeding: repeat endoscopy if needed, then capsule endoscopy (or CT enterography)'],
            ['Massive bleeding, CTA negative', 'Reconsider an upper source; repeat CTA when bleeding recurs; surgery only after localization'],
            ['Recurrent diverticular bleeding', 'Remove NSAIDs and unnecessary antithrombotics; consider segmental resection for localized recurrent bleeds'],
            ['Young patient, outlet-type bleeding', 'Anoscopy or flexible sigmoidoscopy; full colonoscopy if alarm features or age-appropriate'],
          ],
        },
        { type: 'p', text: 'Based on the ACG and BSG guidelines. [@acg2023lgib,bsg2019]' },
        {
          type: 'myths',
          items: [
            { myth: 'A tagged red-cell scan is the first test for active LGIB.', fact: 'CTA is faster, localizes precisely and guides embolization. [@acg2023lgib]' },
            { myth: 'Hematochezia always means a colonic source.', fact: '10–15% of severe hematochezia is from the upper GI tract. [@acg2023lgib]' },
            { myth: 'Blind segmental colectomy is a reasonable last resort.', fact: 'Unlocalized resection has high rebleeding and mortality — localize first. [@acg2023lgib]' },
          ],
        },
      ],
    },
  ],
};

export default content;
