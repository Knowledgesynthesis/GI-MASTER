import type { ModuleContent } from '../types';

const content: ModuleContent = {
  id: 'ibd',
  keyPoints: [
    'UC: continuous mucosal inflammation from the rectum upward. Crohn’s: patchy, transmural, mouth to anus — fistulas, abscesses, strictures.',
    'Rule out infection (C. difficile) in every flare; fecal calprotectin separates IBD from IBS. [@menees2015,acg2025uc]',
    'Treat to target: clinical and biomarker remission early, endoscopic healing long term. [@stride2,calm2017]',
    'Moderate–severe disease: effective advanced therapy early — not a slow climb up a steroid ladder. [@profile2024,acg2025cd,aga2024uc]',
    'Acute severe UC: IV steroids, day-3 reassessment, rescue with infliximab or ciclosporin, surgeon involved early. [@truelove1955,travis1996,construct2016]',
    'Uveitis, PSC and axial arthritis run independently of bowel activity. [@ecco2024eim]',
  ],
  sections: [
    {
      id: 'uc-vs-cd',
      title: 'Ulcerative colitis or Crohn’s disease?',
      blocks: [
        {
          type: 'compare',
          columns: [
            {
              title: 'Ulcerative colitis',
              items: ['Rectum always involved; continuous proximal spread', 'Mucosal inflammation only', 'Bloody diarrhea, urgency, tenesmus', 'Proctocolectomy removes the disease', 'Strongest link with PSC'],
            },
            {
              title: 'Crohn’s disease',
              items: ['Anywhere from mouth to anus; terminal ileum most often; skip lesions', 'Transmural inflammation → fistulas, abscesses, strictures', 'Pain, diarrhea, weight loss; perianal disease', 'Recurs after resection', 'Smoking worsens it'],
            },
          ],
        },
        { type: 'widget', id: 'uc-vs-cd' },
        { type: 'widget', id: 'montreal-map' },
        {
          type: 'reveal',
          q: 'Ileocolonoscopy shows continuous inflammation from the rectum to the splenic flexure with a normal terminal ileum except for mild erythema. Crohn’s?',
          a: 'More likely UC with “backwash ileitis” — mild terminal ileal inflammation in extensive colitis. Rectal sparing, skip lesions, fistulas or granulomas would favor Crohn’s.',
        },
      ],
    },
    {
      id: 'diagnosis',
      title: 'Diagnosis and baseline work-up',
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'History', text: 'Duration, nocturnal symptoms, blood, weight loss, perianal pain or discharge, extraintestinal symptoms, smoking, NSAIDs, travel, family history.' },
            { title: 'Stool', text: '**C. difficile in every flare**, enteric pathogens, fecal calprotectin. [@acg2025uc]' },
            { title: 'Blood', text: 'CBC, CRP, albumin, iron studies, B12 and folate, liver tests.' },
            { title: 'Endoscopy', text: 'Ileocolonoscopy with biopsies from every segment, including normal-looking mucosa.' },
            { title: 'Small bowel and perianal imaging (Crohn’s)', text: 'MR enterography or intestinal ultrasound; pelvic MRI for perianal fistulas. [@acg2025cd]' },
            { title: 'Before advanced therapy', text: 'Tuberculosis screening, hepatitis B serology, HIV, varicella status, vaccinations. [@acg2025cd,acg2025uc]' },
          ],
        },
        { type: 'widget', id: 'calprotectin' },
        {
          type: 'callout',
          tone: 'evidence',
          text: 'In patients with IBS-type symptoms, fecal calprotectin ≤40 µg/g or CRP ≤0.5 mg/dL leaves a ≤1% probability of IBD. [@menees2015]',
        },
        {
          type: 'reveal',
          q: 'A 26-year-old with 4 months of loose stools and bloating, no blood or weight loss; calprotectin 28 µg/g, CRP normal. Colonoscopy?',
          a: 'Not needed for IBD: with calprotectin ≤40 µg/g the probability of IBD is ≤1%. Treat as IBS (after excluding celiac disease) and reassess if alarm features appear. [@menees2015]',
        },
      ],
    },
    {
      id: 'targets',
      title: 'Severity and treatment targets',
      blocks: [
        {
          type: 'p',
          text: 'Symptoms and inflammation often disagree, so IBD is treated **to target** (STRIDE-II): you escalate therapy until objective goals are met, not until the patient feels better. [@stride2]',
        },
        {
          type: 'table',
          caption: 'STRIDE-II targets',
          head: ['Horizon', 'Target'],
          rows: [
            ['Short term', 'Clinical response'],
            ['Intermediate', 'Clinical remission; normal CRP; calprotectin down to an acceptable range (100–250 µg/g)'],
            ['Long term', '**Endoscopic healing**; normal quality of life; no disability (and normal growth in children)'],
            ['Adjuncts (not formal targets)', 'Histologic healing in UC; transmural healing in Crohn’s'],
          ],
        },
        { type: 'trials', ids: ['calm2017'] },
        {
          type: 'list',
          items: [
            '**High-risk Crohn’s**: young age at diagnosis, extensive or upper-GI disease, perianal disease, deep ulcers, stricturing or penetrating behavior, previous resection, smoking. [@acg2025cd]',
            '**High-risk UC**: extensive colitis, deep ulcers, high CRP, low albumin, hospitalization or repeated steroid need, young age. [@acg2025uc]',
          ],
        },
        {
          type: 'reveal',
          q: 'A patient with Crohn’s feels well on adalimumab, but calprotectin is 640 µg/g and CRP 18 mg/L. Continue as is?',
          a: 'No. The intermediate targets (normal CRP, calprotectin in range) are not met: optimize therapy — check drug levels and antibodies, then escalate or switch — and confirm with endoscopy or imaging. [@stride2,calm2017]',
        },
      ],
    },
    {
      id: 'uc-therapy',
      title: 'Treating ulcerative colitis',
      blocks: [
        {
          type: 'table',
          caption: 'Ulcerative colitis by activity and extent',
          head: ['Situation', 'Treatment'],
          rows: [
            ['Mild–moderate proctitis', 'Mesalamine suppository 1 g daily'],
            ['Mild–moderate left-sided or extensive', 'Oral mesalamine (≥2 g/day) plus rectal mesalamine; budesonide MMX if needed'],
            ['Moderate–severe', 'Advanced therapy (biologic or small molecule); corticosteroids to induce only'],
            ['Maintenance', 'Continue what induced remission (never steroids)'],
          ],
        },
        { type: 'p', text: 'Per ACG 2025 and the AGA 2024 living guideline. [@acg2025uc,aga2024uc]' },
        { type: 'widget', id: 'ibd-therapy' },
        { type: 'trials', ids: ['varsity2019'] },
        {
          type: 'callout',
          tone: 'pitfall',
          title: 'Steroids induce, never maintain',
          text: 'Two steroid courses within a year signals the need for advanced therapy. In a flare that does not respond, check for C. difficile and CMV. [@acg2025uc]',
        },
        {
          type: 'list',
          items: [
            'Infliximab works better combined with a thiopurine (less immunogenicity).',
            'JAK inhibitors carry boxed warnings for thrombosis and major cardiovascular events — weigh age and risk factors.',
            'S1P modulators: check heart rate/ECG before starting, and an eye exam in diabetes or uveitis (macular edema).',
          ],
        },
        {
          type: 'reveal',
          q: 'Moderate–severe UC, never treated with a biologic, asks for “the first-line injection” (adalimumab). What does the 2024 AGA guideline suggest?',
          a: 'A higher- or intermediate-efficacy option (e.g., infliximab, vedolizumab, an IL-23 antibody, ozanimod/etrasimod or upadacitinib) rather than adalimumab, which ranks lower in advanced-therapy-naive patients. [@aga2024uc,varsity2019]',
        },
      ],
    },
    {
      id: 'cd-therapy',
      title: 'Treating Crohn’s disease',
      blocks: [
        {
          type: 'p',
          text: 'Crohn’s disease is progressive — inflammation becomes strictures and fistulas. Starting effective therapy early, especially in high-risk patients, changes its course. [@acg2025cd,profile2024]',
        },
        {
          type: 'table',
          caption: 'Crohn’s disease by phenotype',
          head: ['Situation', 'Treatment'],
          rows: [
            ['Mild ileocecal disease', 'Budesonide 9 mg for induction'],
            ['Moderate–severe or high-risk', 'Anti-TNF (infliximab, adalimumab) — ideally with an immunomodulator — or an IL-12/23 or IL-23 antibody, vedolizumab, or upadacitinib'],
            ['Perianal fistula', 'Drain sepsis first (examination under anesthesia, setons), then infliximab ± immunomodulator'],
            ['Stricture', 'Distinguish inflammatory from fibrotic; balloon dilation for short strictures (<5 cm); surgery if refractory'],
            ['After resection', 'Colonoscopy at 6–12 months; postoperative prophylaxis if high risk'],
          ],
        },
        { type: 'p', text: 'Per the ACG 2025 Crohn’s guideline. [@acg2025cd]' },
        { type: 'trials', ids: ['profile2024', 'sonic2010', 'seavue2022'] },
        {
          type: 'callout',
          tone: 'pitfall',
          text: 'Mesalamine does not work in Crohn’s disease. Smoking accelerates it — cessation is a disease-modifying intervention. [@acg2025cd]',
        },
        {
          type: 'reveal',
          q: 'Newly diagnosed ileocolonic Crohn’s with deep ulcers and a perianal abscess. Step-up therapy?',
          a: 'No — high-risk features. Drain the abscess (EUA ± seton), then start infliximab with an immunomodulator early. Top-down therapy produced far more sustained steroid- and surgery-free remission (79% vs 15%). [@profile2024,acg2025cd]',
        },
      ],
    },
    {
      id: 'asuc',
      title: 'Acute severe ulcerative colitis',
      blocks: [
        {
          type: 'p',
          text: '**Truelove & Witts**: ≥6 bloody stools per day **plus** at least one of heart rate >90, temperature >37.8 °C, hemoglobin <10.5 g/dL or ESR >30 mm/h (CRP >30 mg/L is commonly used). This is a medical emergency. [@truelove1955,acg2025uc]',
        },
        { type: 'widget', id: 'asuc' },
        {
          type: 'steps',
          items: [
            { title: 'Day 0', text: 'Admit; IV methylprednisolone 60 mg/day (or hydrocortisone 100 mg every 6 h). Stool C. difficile; flexible sigmoidoscopy with biopsies for CMV; VTE prophylaxis (bleeding is not a contraindication); abdominal X-ray; stop NSAIDs, opioids and anticholinergics; involve the surgeons.' },
            { title: 'Day 3', text: 'Reassess: stool frequency >8/day, or 3–8/day with CRP >45 mg/L predicts ~85% colectomy without rescue. [@travis1996]' },
            { title: 'Rescue', text: 'Infliximab or ciclosporin — similar outcomes; infliximab is usually chosen. [@construct2016]' },
            { title: 'No response in 5–7 days', text: 'Colectomy. Delayed surgery increases complications.' },
          ],
        },
        { type: 'trials', ids: ['construct2016'] },
        {
          type: 'callout',
          tone: 'pitfall',
          title: 'Toxic megacolon',
          text: 'Colonic dilatation (transverse colon >5.5–6 cm) with systemic toxicity needs urgent surgical review. Opioids, anticholinergics and antidiarrheals can precipitate it.',
        },
        {
          type: 'reveal',
          q: 'Day 3 of IV steroids: 6 bloody stools/day, CRP 62 mg/L. Next step?',
          a: 'Oxford criteria met (3–8 stools with CRP >45): start rescue therapy (infliximab or ciclosporin) and plan with the surgeons. [@travis1996,construct2016]',
        },
      ],
    },
    {
      id: 'beyond-gut',
      title: 'Beyond the gut',
      blocks: [
        { type: 'widget', id: 'eim-sort' },
        {
          type: 'table',
          caption: 'Extraintestinal manifestations',
          head: ['Course', 'Examples', 'Management'],
          rows: [
            ['Parallels bowel activity', 'Type 1 peripheral arthritis, erythema nodosum, episcleritis, oral ulcers', 'Control the bowel disease'],
            ['Independent', 'Axial spondyloarthritis, uveitis, primary sclerosing cholangitis, type 2 arthritis', 'Specific treatment; uveitis needs same-day ophthalmology'],
            ['Variable', 'Pyoderma gangrenosum', 'Avoid debridement (pathergy); systemic therapy'],
          ],
        },
        { type: 'p', text: 'Per ECCO 2024. [@ecco2024eim]' },
        {
          type: 'list',
          items: [
            '**Cancer surveillance**: colonoscopy from 8 years after onset of colitis (annually from diagnosis with PSC), with chromoendoscopy or high-definition imaging and targeted biopsies. [@acg2025uc,scenic2015]',
            '**Vaccines**: inactivated vaccines on any therapy; avoid live vaccines on immunosuppression; recombinant zoster vaccine.',
            '**Bone health**: calcium and vitamin D with steroids; bone density testing when at risk.',
            '**Skin**: annual skin checks on thiopurines.',
            '**Anemia**: check iron regularly; IV iron when disease is active or oral iron fails.',
            '**Pregnancy**: conceive in remission; continue most therapies; stop methotrexate ≥3 months before conception and avoid JAK inhibitors and S1P modulators.',
          ],
        },
        {
          type: 'myths',
          items: [
            { myth: 'People with IBD should avoid vaccines.', fact: 'Inactivated vaccines are safe and important; only live vaccines are avoided during immunosuppression.' },
            { myth: 'Mesalamine is first-line for Crohn’s disease.', fact: 'It is not effective for Crohn’s disease. [@acg2025cd]' },
            { myth: 'No symptoms means remission.', fact: 'Target endoscopic healing — symptoms underestimate inflammation. [@stride2]' },
            { myth: 'Colectomy cures PSC in UC.', fact: 'PSC runs an independent course, even after colectomy. [@ecco2024eim]' },
          ],
        },
      ],
    },
  ],
};

export default content;
