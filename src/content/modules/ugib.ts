import type { ModuleContent } from '../types';

const content: ModuleContent = {
  id: 'ugib',
  keyPoints: [
    'Resuscitate first, then transfuse restrictively: Hb <7 g/dL, or ≤8 g/dL with cardiovascular disease. [@villanueva2013,esge2026]',
    '**GBS ≤1** can be managed as an outpatient; everyone else gets endoscopy **within 24 h**, after resuscitation. [@stanley2017,esge2026,lau2020]',
    'IV erythromycin before endoscopy helps. **Tranexamic acid, NG lavage and octreotide (for nonvariceal bleeding) do not.** [@esge2026,haltit2020]',
    'Treat Forrest Ia, Ib and IIa endoscopically (never epinephrine alone), then give high-dose PPI for 72 h. [@laine1994,acg2021ugib]',
    'Suspected varices: vasoactive drug + ceftriaxone before endoscopy, band ligation within 12 h, **pre-emptive TIPS** for high-risk patients. [@baveno7,garciapagan2010]',
    'Keep secondary-prevention aspirin going, and test every ulcer for H. pylori. [@sung2010,acgcag2022,acg2021ugib]',
  ],
  sections: [
    {
      id: 'first-hour',
      title: 'The first hour: how sick, and is it upper?',
      blocks: [
        {
          type: 'p',
          text: 'Upper GI bleeding arises proximal to the ligament of Treitz. **Hematemesis** (red blood or coffee grounds) localizes it, **melena** usually does, and a brisk upper bleed can present as **hematochezia with shock**. Assess severity and source in parallel — resuscitation never waits for a diagnosis.',
        },
        {
          type: 'steps',
          items: [
            { title: 'Airway and access', text: 'Two large-bore IVs, monitoring, nil by mouth. Consider intubation before endoscopy for massive hematemesis or a depressed level of consciousness.' },
            { title: 'Measure shock', text: 'Heart rate, blood pressure, postural change, urine output, lactate. A **shock index** (HR ÷ SBP) ≥1 signals major blood loss.' },
            { title: 'Focused history', text: 'NSAIDs or aspirin, anticoagulants and antiplatelets, alcohol or known cirrhosis, previous ulcer or bleed, retching before hematemesis (Mallory–Weiss), aortic graft (aortoenteric fistula), malignancy.' },
            { title: 'Examine', text: 'Rectal examination for melena, stigmata of chronic liver disease, peritonism (perforation).' },
            { title: 'Labs', text: 'CBC, BUN and creatinine, INR, liver tests and albumin, group and crossmatch, lactate. The first hemoglobin can look falsely reassuring before hemodilution.' },
          ],
        },
        { type: 'widget', id: 'upper-or-lower' },
        {
          type: 'table',
          caption: 'Which findings point upstairs?',
          head: ['Finding', 'LR for an upper source', 'Interpretation'],
          rows: [
            ['Melena on rectal examination', '25', 'Strongly favors an upper source'],
            ['Blood or coffee grounds in a nasogastric aspirate', '9.6', 'Favors upper — but a clear aspirate does not exclude it'],
            ['BUN:creatinine ratio >30', '7.5', 'Digested blood protein raises the BUN'],
            ['Patient reports black stools', '5.1–5.9', 'Moderately useful'],
            ['Blood clots in the stool', '0.05', 'Points away from an upper source'],
          ],
        },
        { type: 'p', text: 'Likelihood ratios from a systematic review of bedside findings. [@srygley2012]' },
        {
          type: 'callout',
          tone: 'pitfall',
          title: 'Skip the nasogastric tube',
          text: 'Lavage is uncomfortable, misses duodenal bleeding behind a closed pylorus, and does not change outcomes. It is not recommended. [@esge2026]',
        },
        {
          type: 'reveal',
          q: 'A 70-year-old on apixaban has three maroon stools. HR 118, SBP 92 mmHg, BUN 58 mg/dL, creatinine 0.9 mg/dL. Where do you look first?',
          a: 'Upper endoscopy. Hematochezia with shock and a BUN:creatinine ratio of ~64 suggests an upper source — 10–15% of severe hematochezia comes from above. If it is negative and bleeding continues, go to CT angiography. [@acg2023lgib,srygley2012]',
        },
      ],
    },
    {
      id: 'risk',
      title: 'Risk stratification: who can go home?',
      blocks: [
        {
          type: 'p',
          text: 'Each score answers a different question. Before endoscopy, the **Glasgow–Blatchford score (GBS)** best identifies patients who will need no intervention — it outperformed AIMS65 and the pre-endoscopy Rockall score in a prospective international study of 3,012 patients. [@stanley2017]',
        },
        {
          type: 'callout',
          tone: 'evidence',
          title: 'GBS ≤1',
          text: 'Missed very few patients who needed intervention or died (sensitivity 98.6%), so these patients can be discharged for outpatient endoscopy. [@stanley2017,icon2019,esge2026]',
        },
        { type: 'widget', id: 'gbs' },
        {
          type: 'table',
          caption: 'Which score, when?',
          head: ['Score', 'Timing', 'Predicts', 'Use it to'],
          rows: [
            ['Glasgow–Blatchford [@blatchford2000]', 'Before endoscopy', 'Need for intervention or death', 'Discharge GBS ≤1; prioritize the rest'],
            ['AIMS65 [@saltzman2011]', 'Before endoscopy', 'In-hospital mortality', 'Flag patients for higher-level care (≥2 = high risk)'],
            ['Rockall (complete) [@rockall1996]', 'After endoscopy', 'Rebleeding and death', 'Support early discharge (≤2) and counseling'],
          ],
        },
        { type: 'widget', id: 'aims65' },
        {
          type: 'reveal',
          q: 'A 35-year-old has one episode of coffee-ground vomiting after a night of binge drinking. Normal vital signs, Hb 14.2 g/dL, BUN 14 mg/dL, no melena or comorbidity. Admit?',
          a: 'No. The GBS is 0: discharge with outpatient endoscopy. Low-risk patients gain nothing from admission. [@stanley2017,esge2026]',
        },
      ],
    },
    {
      id: 'resuscitation',
      title: 'Resuscitation and transfusion',
      blocks: [
        {
          type: 'p',
          text: 'Restore perfusion with balanced crystalloid, then transfuse to a **restrictive threshold**. Liberal transfusion increases rebleeding and, in cirrhosis, raises portal pressure. [@villanueva2013,esge2026]',
        },
        {
          type: 'compare',
          columns: [
            { title: 'No cardiovascular disease', tone: 'good', items: ['Transfuse at **Hb <7 g/dL**', 'Target 7–9 g/dL', 'One unit at a time, then reassess'] },
            { title: 'Acute or chronic cardiovascular disease', tone: 'neutral', items: ['Transfuse at **Hb ≤8 g/dL**', 'Target ≥10 g/dL [@esge2026]', 'Low threshold for monitored care'] },
            { title: 'Exsanguinating bleeding', tone: 'bad', items: ['Transfuse without waiting for a hemoglobin', 'Activate the massive transfusion protocol', 'Hemoglobin lags behind blood loss'] },
          ],
        },
        { type: 'trials', ids: ['villanueva2013'] },
        {
          type: 'callout',
          tone: 'pitfall',
          title: 'Coagulation numbers mislead',
          text: 'Do not delay endoscopy to correct an INR, and do not give FFP to “fix” the INR of cirrhosis: it adds volume and portal pressure without preventing bleeding. [@esge2026,baveno7]',
        },
        {
          type: 'callout',
          tone: 'pearl',
          text: 'Platelet transfusion does not help bleeding on antiplatelet drugs and is not recommended. [@acgcag2022]',
        },
        {
          type: 'reveal',
          q: 'Hb 7.6 g/dL in a stable 45-year-old with no heart disease and a bleeding duodenal ulcer. Transfuse?',
          a: 'No. Without cardiovascular disease the threshold is <7 g/dL. Recheck after endoscopy. [@villanueva2013,esge2026]',
        },
      ],
    },
    {
      id: 'before-endoscopy',
      title: 'Before endoscopy: drugs and timing',
      blocks: [
        {
          type: 'p',
          text: 'Most of the first-hour “cocktail” in older protocols has been tested and dropped. Build the order set yourself, then check it against the evidence:',
        },
        { type: 'widget', id: 'ugib-orders' },
        {
          type: 'table',
          caption: 'Pre-endoscopy medications',
          head: ['Drug', 'Verdict', 'Why'],
          rows: [
            ['IV erythromycin 250 mg, 30–120 min before', '**Give** (check the QT)', 'Empties the stomach: better views, fewer repeat endoscopies [@esge2026]'],
            ['High-dose IV PPI', 'Optional; never delay endoscopy for it', 'Downstages stigmata but does not reduce rebleeding, surgery or death [@esge2026,acg2021ugib]'],
            ['Octreotide or terlipressin', '**Give** only if varices are suspected', 'Start before endoscopy in cirrhosis [@baveno7]'],
            ['Ceftriaxone', '**Give** in cirrhosis', 'Fewer infections, less rebleeding, lower mortality [@cochrane2010,baveno7]'],
            ['Tranexamic acid', '**Avoid**', 'No effect on death; more venous thromboembolism [@haltit2020]'],
          ],
        },
        {
          type: 'callout',
          tone: 'action',
          title: 'Timing',
          text: 'Endoscopy **within 24 h** of presentation, after resuscitation, for every admitted patient — within 12 h for suspected varices. Emergency endoscopy is for instability that persists despite resuscitation, not for a high score alone. [@esge2026,lau2020,baveno7]',
        },
        { type: 'trials', ids: ['lau2020', 'haltit2020'] },
        {
          type: 'myths',
          items: [
            { myth: 'Scoping a high-risk patient within 6 hours saves lives.', fact: 'With GBS ≥12, endoscopy within 6 h did not lower 30-day mortality (8.9% vs 6.6% at 6–24 h). [@lau2020]' },
            { myth: 'Tranexamic acid is a cheap win in GI bleeding.', fact: 'In 12,009 patients it did not reduce death from bleeding and doubled venous thromboembolism. [@haltit2020]' },
            { myth: 'A clear nasogastric aspirate rules out an upper source.', fact: 'Duodenal bleeding often leaves the gastric aspirate clear. [@srygley2012,esge2026]' },
          ],
        },
      ],
    },
    {
      id: 'endoscopy',
      title: 'At endoscopy: read the stigmata, treat the dangerous ones',
      blocks: [
        {
          type: 'p',
          text: 'The appearance of the ulcer base — the **Forrest classification** — predicts rebleeding without endoscopic therapy, and therefore who needs it. [@laine1994,esge2026]',
        },
        { type: 'widget', id: 'forrest' },
        {
          type: 'table',
          caption: 'Forrest class, risk and action',
          head: ['Stigma', 'Rebleeding without therapy', 'Action'],
          rows: [
            ['Ia spurting · Ib oozing', '~55%', '**Endoscopic hemostasis**'],
            ['IIa non-bleeding visible vessel', '~43%', '**Endoscopic hemostasis**'],
            ['IIb adherent clot', '~22%', 'Try to remove the clot (irrigation, cold snare) and treat the stigma beneath'],
            ['IIc flat pigmented spot', '~10%', 'No endoscopic therapy; oral PPI'],
            ['III clean base', '~5%', 'No endoscopic therapy; oral PPI; feed and discharge if otherwise low risk'],
          ],
        },
        { type: 'p', text: 'Rebleeding figures from the classic pooled series. [@laine1994]' },
        {
          type: 'list',
          items: [
            '**Never use epinephrine injection alone** — combine it with a thermal or mechanical method. [@esge2026,acg2021ugib]',
            'Contact thermal probes and through-the-scope clips are first-line; over-the-scope clips are an option for large, fibrotic or recurrently bleeding ulcers. [@esge2026]',
            'Hemostatic powder is a bridge — useful for diffuse or tumor bleeding, not as definitive therapy for a visible vessel. [@esge2026]',
            'After hemostasis: high-dose PPI (bolus plus infusion, or intermittent high-dose boluses) for 72 h, then oral PPI twice daily to day 14, then once daily. [@acg2021ugib,icon2019]',
            'Routine second-look endoscopy is not recommended. [@esge2026,acg2021ugib]',
          ],
        },
        {
          type: 'callout',
          tone: 'action',
          title: 'If it rebleeds',
          text: 'Repeat endoscopic therapy first. If that fails, **transcatheter arterial embolization**; surgery when embolization is unavailable or fails. [@esge2026]',
        },
        { type: 'widget', id: 'rockall' },
        {
          type: 'reveal',
          q: 'Duodenal ulcer with a non-bleeding visible vessel. Treat endoscopically?',
          a: 'Yes. Forrest IIa rebleeds in ~43% without therapy. Use thermal or mechanical therapy (± epinephrine), then 72 h of high-dose PPI. [@laine1994,acg2021ugib]',
        },
      ],
    },
    {
      id: 'variceal',
      title: 'Variceal bleeding: the bundle',
      blocks: [
        {
          type: 'p',
          text: 'Suspect varices in anyone with known or likely cirrhosis — alcohol use, stigmata of chronic liver disease, thrombocytopenia. Death after a variceal bleed comes from rebleeding, infection and liver or kidney failure; each element of the bundle targets one of them.',
        },
        {
          type: 'steps',
          items: [
            { title: 'Vasoactive drug now', text: 'Octreotide (50 µg bolus, then 50 µg/h), terlipressin or somatostatin as soon as varices are suspected — before endoscopy — for 2–5 days. [@baveno7,aasld2024ph]' },
            { title: 'Antibiotic prophylaxis', text: 'Ceftriaxone 1 g/day for up to 7 days: fewer infections, less rebleeding, lower mortality. [@cochrane2010,fernandez2006,baveno7]' },
            { title: 'Restrictive transfusion', text: 'Transfuse at Hb <7 g/dL, target 7–8 g/dL. No FFP for the INR. Protect the airway if consciousness is impaired. [@villanueva2013,baveno7]' },
            { title: 'Endoscopy within 12 h', text: 'Band ligation for esophageal varices; cyanoacrylate injection (or TIPS/BRTO) for isolated gastric or GOV2 varices. Erythromycin first. [@baveno7,aasld2024ph]' },
            { title: 'Pre-emptive TIPS for high-risk patients', text: 'Within 72 h, ideally <24 h: Child–Pugh C <14 points, or Child–Pugh B >7 with active bleeding at endoscopy. [@baveno7,garciapagan2010]' },
            { title: 'If bleeding is uncontrolled', text: 'Balloon tamponade or an esophageal stent as a bridge to rescue TIPS. [@baveno7]' },
            { title: 'Prevent the next bleed', text: 'Non-selective beta-blocker plus band ligation once stable; lactulose to prevent or treat encephalopathy. [@baveno7]' },
          ],
        },
        { type: 'trials', ids: ['garciapagan2010', 'fernandez2006'] },
        {
          type: 'callout',
          tone: 'pitfall',
          text: 'Hold beta-blockers during the acute bleed (hypotension) and start them once stable. A PPI started before endoscopy should be stopped once a variceal source is confirmed, unless there is another indication. [@baveno7]',
        },
        {
          type: 'reveal',
          q: 'Child–Pugh B (9 points) with an actively spurting esophageal varix, controlled with band ligation. What else beyond drugs and antibiotics?',
          a: 'Pre-emptive TIPS within 72 h: Child–Pugh B >7 with active bleeding at endoscopy qualifies, and early TIPS improves survival in high-risk patients. [@baveno7,garciapagan2010]',
        },
      ],
    },
    {
      id: 'antithrombotics',
      title: 'Antiplatelets and anticoagulants',
      blocks: [
        {
          type: 'p',
          text: 'Every decision balances bleeding against thrombosis — and in secondary prevention, thrombosis usually kills more. Restarting the right drug at the right time matters as much as stopping it. [@acgcag2022,sung2010]',
        },
        { type: 'widget', id: 'antithrombotics' },
        {
          type: 'table',
          caption: 'At a glance',
          head: ['Drug', 'During the bleed', 'After hemostasis'],
          rows: [
            ['Aspirin for secondary prevention', 'Continue — do not interrupt', 'If held, restart as soon as hemostasis is secure [@sung2010,acgcag2022]'],
            ['Aspirin for primary prevention', 'Stop', 'Usually do not restart [@acgcag2022]'],
            ['P2Y12 inhibitor (± aspirin)', 'Hold only if needed, with cardiology; keep aspirin', 'Restart within ~5 days [@esge2026,acgcag2022]'],
            ['Warfarin', 'Hold; no FFP or routine vitamin K; PCC only for life-threatening bleeding', 'Restart once hemostasis is secure [@acgcag2022]'],
            ['DOAC', 'Hold; reversal agents only for life-threatening bleeding', 'Restart once hemostasis is secure [@acgcag2022]'],
          ],
        },
        { type: 'trials', ids: ['sung2010'] },
        {
          type: 'callout',
          tone: 'pitfall',
          text: 'Never stop dual antiplatelet therapy on your own after a recent coronary stent — stent thrombosis is often fatal. Decide with cardiology. [@esge2026,acgcag2022]',
        },
        {
          type: 'reveal',
          q: 'A drug-eluting stent was placed 4 months ago. The patient bleeds from a Forrest Ia ulcer on aspirin + ticagrelor; hemostasis is achieved. Plan?',
          a: 'Keep aspirin going. If ticagrelor was paused, restart it within ~5 days in agreement with cardiology. High-dose PPI, and test for H. pylori. [@esge2026,acgcag2022]',
        },
      ],
    },
    {
      id: 'after',
      title: 'After the bleed: prevent the next one',
      blocks: [
        {
          type: 'list',
          items: [
            '**Test every ulcer for H. pylori** and treat it. Biopsy tests can be falsely negative during acute bleeding — retest later if negative. [@acg2021ugib,acg2024hp]',
            '**PPI**: a full healing course, and long term while aspirin, other antithrombotics or NSAIDs continue. [@acg2021ugib]',
            '**Avoid NSAIDs.** If one is unavoidable, use a COX-2 inhibitor plus a PPI. [@lanza2009,concern2017]',
            '**Gastric ulcers**: biopsy if the appearance is suspicious, and re-scope to confirm healing when malignancy has not been excluded.',
            '**Low-risk stigmata** (Forrest IIc or III) in a stable patient: feed and discharge after endoscopy. [@esge2026]',
          ],
        },
        {
          type: 'callout',
          tone: 'pearl',
          text: 'Ulcers without H. pylori or NSAID exposure (“idiopathic” ulcers) rebleed more often and warrant long-term PPI. [@lanas2017]',
        },
        {
          type: 'reveal',
          q: 'Which patients should stay on a PPI indefinitely after an ulcer bleed?',
          a: 'Those who must continue aspirin, other antiplatelets, anticoagulants or NSAIDs, and those with idiopathic ulcers. [@acg2021ugib,lanas2017]',
        },
      ],
    },
  ],
};

export default content;
