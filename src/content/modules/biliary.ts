import type { ModuleContent } from '../types';

const content: ModuleContent = {
  id: 'biliary',
  keyPoints: [
    'Where the stone lodges defines the syndrome: cystic duct (colic, cholecystitis), common bile duct (choledocholithiasis, cholangitis), ampulla (pancreatitis).',
    'No single sign rules cholecystitis in or out — ultrasound first, HIDA when equivocal. [@trowbridge2003,kiewiet2012]',
    'Operate early: laparoscopic cholecystectomy within days beats “cool-off then operate”, even in high-risk patients. [@acdc2013,chocolate2018]',
    'Charcot’s triad misses ~3 in 4 cases of cholangitis — use TG18 criteria; grade III needs urgent drainage. [@tg18cholangitis,tg18initial]',
    'Suspected CBD stone: high probability → ERCP; intermediate → EUS or MRCP first. [@asge2019cbd]',
    'Gallstone pancreatitis: ERCP only for cholangitis or persistent obstruction; cholecystectomy in the same admission when mild. [@apec2020,poncho2015]',
  ],
  sections: [
    {
      id: 'map',
      title: 'One stone, many syndromes',
      blocks: [
        {
          type: 'p',
          text: 'Most gallstones never cause symptoms and do not need treatment. Once they do, the anatomy explains the presentation, the labs and the urgency. Tap each site:',
        },
        { type: 'widget', id: 'biliary-map' },
        {
          type: 'table',
          caption: 'Syndromes by stone position',
          head: ['Syndrome', 'Mechanism', 'Hallmarks', 'Treatment'],
          rows: [
            ['Biliary colic', 'Transient cystic duct obstruction', 'Steady RUQ/epigastric pain, usually <6 h; normal labs', 'Elective laparoscopic cholecystectomy'],
            ['Acute cholecystitis', 'Persistent cystic duct obstruction → inflammation', 'Pain >6 h, fever, Murphy sign, raised WBC/CRP', 'Antibiotics + early cholecystectomy'],
            ['Choledocholithiasis', 'Stone in the common bile duct', 'Pain with cholestatic liver tests ± jaundice', 'Stone clearance (ERCP or surgical)'],
            ['Acute cholangitis', 'Obstructed, infected bile duct', 'Fever, jaundice, pain; sepsis', 'Antibiotics + biliary drainage'],
            ['Gallstone pancreatitis', 'Stone at the ampulla', 'Epigastric pain, lipase ≥3× ULN', 'Supportive care; cholecystectomy'],
            ['Mirizzi syndrome', 'Stone in the gallbladder neck compresses the common hepatic duct', 'Jaundice without a CBD stone', 'Surgery (often complex)'],
            ['Gallstone ileus', 'Stone erodes into the bowel through a fistula', 'Small-bowel obstruction, pneumobilia', 'Surgical enterolithotomy'],
          ],
        },
        {
          type: 'reveal',
          q: 'Why is bilirubin usually normal in uncomplicated acute cholecystitis?',
          a: 'The obstruction is in the cystic duct; the common bile duct still drains. Marked jaundice should make you look for a CBD stone, Mirizzi syndrome or cholangitis.',
        },
      ],
    },
    {
      id: 'cholecystitis-dx',
      title: 'Diagnosing acute cholecystitis',
      blocks: [
        {
          type: 'p',
          text: 'History and examination alone are not enough: the Murphy sign has a positive likelihood ratio of only 2.8 and a negative one of 0.5. Combine local signs, systemic inflammation and imaging — exactly what the Tokyo criteria do. [@trowbridge2003,tg18cholecystitis]',
        },
        { type: 'widget', id: 'tg18-cholecystitis' },
        { type: 'widget', id: 'imaging-accuracy' },
        {
          type: 'table',
          caption: 'Imaging for suspected cholecystitis',
          head: ['Test', 'Sensitivity', 'Specificity', 'Role'],
          rows: [
            ['Ultrasound', '81%', '83%', 'First test: stones, wall thickening, pericholecystic fluid, sonographic Murphy sign'],
            ['HIDA scan', '96%', '90%', 'Most accurate; use when ultrasound is equivocal'],
            ['MRI / MRCP', '85%', '81%', 'Also shows duct stones; useful in pregnancy'],
            ['CT', 'Lower', '—', 'Complications (gangrene, perforation, gas) and alternative diagnoses'],
          ],
        },
        { type: 'p', text: 'Pooled accuracy from a meta-analysis of imaging studies. [@kiewiet2012]' },
        {
          type: 'callout',
          tone: 'pitfall',
          text: 'Older and diabetic patients may have no fever and no Murphy sign despite gangrenous cholecystitis. Image early when the story fits.',
        },
        {
          type: 'reveal',
          q: 'RUQ pain for 2 days, positive Murphy sign, temperature 38.4 °C, normal ultrasound apart from gallstones. Next test?',
          a: 'A HIDA scan: suspected cholecystitis with an equivocal ultrasound. Non-filling of the gallbladder confirms cystic duct obstruction. [@kiewiet2012,tg18cholecystitis]',
        },
      ],
    },
    {
      id: 'cholecystitis-rx',
      title: 'Treating cholecystitis by grade',
      blocks: [
        {
          type: 'table',
          caption: 'Tokyo 2018 grade and management',
          head: ['Grade', 'Defined by', 'Management'],
          rows: [
            ['I — mild', 'No features of grade II or III', 'Early laparoscopic cholecystectomy'],
            ['II — moderate', 'Any of: WBC >18,000/mm³, tender RUQ mass, symptoms >72 h, marked local inflammation (gangrene, abscess, emphysematous cholecystitis, biliary peritonitis)', 'Early cholecystectomy in an experienced center if the patient is fit; otherwise antibiotics ± drainage, delayed surgery'],
            ['III — severe', 'Organ dysfunction (cardiovascular, neurological, respiratory, renal, hepatic, hematological)', 'Organ support and antibiotics; early cholecystectomy only in advanced centers for fit patients whose organ failure reverses — otherwise urgent gallbladder drainage'],
          ],
        },
        { type: 'p', text: 'Severity grading and flowchart from Tokyo 2018. [@tg18cholecystitis,tg18flowchart]' },
        { type: 'trials', ids: ['acdc2013', 'chocolate2018'] },
        {
          type: 'callout',
          tone: 'evidence',
          title: 'Early surgery wins',
          text: 'Laparoscopic cholecystectomy within 24 h of admission had fewer complications than initial antibiotics with delayed surgery (11.8% vs 34.4%), plus shorter stays and lower costs. [@acdc2013]',
        },
        {
          type: 'list',
          items: [
            '“Early” means as soon as possible — ideally within 7 days of admission and 10 days of symptom onset. [@wses2020,acdc2013]',
            'Antibiotics cover enteric gram-negatives (and anaerobes in severe disease). After cholecystectomy for mild–moderate disease they can stop within 24 h.',
            'Unfit for surgery: percutaneous cholecystostomy or EUS-guided gallbladder drainage, then reassess. [@tg18flowchart]',
            'Acalculous cholecystitis (critically ill, burns, trauma, parenteral nutrition): high mortality — drain early if surgery is not possible.',
          ],
        },
        {
          type: 'reveal',
          q: 'An 81-year-old with moderate (grade II) cholecystitis but good functional status asks whether a drain is “safer” than surgery. What does the evidence say?',
          a: 'In high-risk patients, laparoscopic cholecystectomy caused far fewer major complications than percutaneous drainage (12% vs 65%). Fitness, not age alone, decides. [@chocolate2018,tg18flowchart]',
        },
      ],
    },
    {
      id: 'cbd-stones',
      title: 'Common bile duct stones',
      blocks: [
        {
          type: 'p',
          text: 'Before cholecystectomy, estimate the probability of a duct stone. It decides between going straight to ERCP, imaging first, or operating without further tests. [@asge2019cbd]',
        },
        { type: 'widget', id: 'asge-cbd' },
        {
          type: 'table',
          caption: 'ASGE 2019 risk strata',
          head: ['Probability', 'Any of', 'Next step'],
          rows: [
            ['High', 'Stone seen on ultrasound or cross-sectional imaging; bilirubin >4 mg/dL **and** a dilated duct; cholangitis', 'ERCP'],
            ['Intermediate', 'Abnormal liver tests; age >55; dilated duct (>6 mm with gallbladder in place)', 'EUS or MRCP (or intraoperative cholangiography / laparoscopic ultrasound)'],
            ['Low', 'None of the above', 'Cholecystectomy without further duct imaging'],
          ],
        },
        { type: 'p', text: 'Criteria from the ASGE choledocholithiasis guideline. [@asge2019cbd]' },
        {
          type: 'callout',
          tone: 'action',
          title: 'Prevent post-ERCP pancreatitis',
          text: 'Give rectal indomethacin or diclofenac 100 mg to everyone without a contraindication. In high-risk cases add a pancreatic stent, and consider periprocedural lactated Ringer’s if fluid overload is not a concern. [@esge2020ercp]',
        },
        {
          type: 'reveal',
          q: '62-year-old with biliary colic, ALT 180 U/L, bilirubin 1.8 mg/dL, CBD 5 mm on ultrasound, no stone seen. Next step?',
          a: 'Intermediate probability (abnormal liver tests, age >55): EUS or MRCP before deciding on ERCP. [@asge2019cbd]',
        },
      ],
    },
    {
      id: 'cholangitis',
      title: 'Acute cholangitis: drain the pus',
      blocks: [
        {
          type: 'p',
          text: 'Charcot’s triad (fever, jaundice, RUQ pain) is specific but present in only about 26% of patients; the Tokyo 2018 criteria pick up about 92%. Diagnose with the criteria, then grade severity to time drainage. [@tg18cholangitis]',
        },
        { type: 'widget', id: 'tg18-cholangitis' },
        {
          type: 'steps',
          items: [
            { title: 'Resuscitate and culture', text: 'Blood cultures, fluids, vasopressors as needed; antibiotics within an hour if septic, covering enteric gram-negatives (and anaerobes when severe or after biliary-enteric anastomosis).' },
            { title: 'Grade it', text: 'Grade III: organ dysfunction. Grade II: two of WBC >12,000 or <4,000/mm³, fever ≥39 °C, age ≥75, bilirubin ≥5 mg/dL, low albumin. Grade I: neither. [@tg18cholangitis]' },
            { title: 'Time the drainage', text: 'Grade III: urgent, as soon as the patient is stabilized. Grade II: early. Grade I: if there is no response to antibiotics within 24 h. [@tg18initial]' },
            { title: 'Drain endoscopically', text: 'ERCP is first-line (within 48 h at the latest, sooner when severe); EUS-guided or percutaneous drainage if ERCP fails. In unstable patients, place a stent and clear stones later. [@asge2021cholangitis,tg18initial]' },
            { title: 'Treat the cause', text: 'Clear the duct, then cholecystectomy if fit. Antibiotics typically continue 4–7 days after source control.' },
          ],
        },
        {
          type: 'reveal',
          q: 'Fever 39.4 °C, bilirubin 5.6 mg/dL, WBC 15,000/mm³, BP 118/70, alert. TG18 grade and plan?',
          a: 'Grade II (fever ≥39 °C, bilirubin ≥5 mg/dL, abnormal WBC — at least two criteria) without organ dysfunction: antibiotics and early biliary drainage by ERCP. [@tg18cholangitis,tg18initial]',
        },
      ],
    },
    {
      id: 'gallstone-pancreatitis',
      title: 'Gallstone pancreatitis',
      blocks: [
        {
          type: 'list',
          items: [
            '**ERCP within 24 h only with cholangitis**; persistent biliary obstruction also warrants ERCP. Routine urgent ERCP does not help — even in predicted severe disease. [@apec2020,acg2024ap]',
            '**Mild gallstone pancreatitis: cholecystectomy in the same admission** — recurrent gallstone complications 5% vs 17% with interval surgery. [@poncho2015]',
            '**Necrotizing pancreatitis**: defer cholecystectomy until collections resolve or for about 6 weeks. [@acg2024ap]',
            'Too frail for surgery: endoscopic sphincterotomy lowers the risk of recurrent pancreatitis.',
          ],
        },
        { type: 'trials', ids: ['apec2020', 'poncho2015'] },
        {
          type: 'reveal',
          q: 'Mild gallstone pancreatitis, improving on day 3, bilirubin normalizing. When should the gallbladder come out?',
          a: 'During this admission, once recovering — delaying surgery leaves 1 in 6 patients exposed to another gallstone event. [@poncho2015,acg2024ap]',
        },
      ],
    },
    {
      id: 'special',
      title: 'Special situations',
      blocks: [
        {
          type: 'table',
          caption: 'Less common but important',
          head: ['Situation', 'Key feature', 'Approach'],
          rows: [
            ['Gallbladder polyp', '≥10 mm or growing', 'Cholecystectomy (malignancy risk)'],
            ['Porcelain gallbladder', 'Calcified wall', 'Selective cholecystectomy; cancer risk lower than once thought'],
            ['Pregnancy', 'Symptomatic gallstones are common', 'Laparoscopic cholecystectomy is safe in any trimester, ideally the second'],
            ['Mirizzi syndrome', 'Extrinsic common hepatic duct compression', 'Map with MRCP/ERCP before surgery'],
            ['Gallstone ileus', 'Rigler triad: pneumobilia, small-bowel obstruction, ectopic stone', 'Enterolithotomy'],
          ],
        },
        {
          type: 'myths',
          items: [
            { myth: 'Fever, jaundice and RUQ pain are needed to diagnose cholangitis.', fact: 'Charcot’s triad misses about three in four cases; use TG18 criteria. [@tg18cholangitis]' },
            { myth: 'Cholecystitis should “cool off” for 6 weeks before surgery.', fact: 'Early cholecystectomy means fewer complications, shorter stays and lower costs. [@acdc2013]' },
            { myth: 'High-risk patients do better with a drain than with surgery.', fact: 'In CHOCOLATE, surgery caused far fewer major complications than percutaneous drainage. [@chocolate2018]' },
            { myth: 'Every patient with gallstone pancreatitis needs an early ERCP.', fact: 'Only those with cholangitis or persistent obstruction benefit. [@apec2020]' },
          ],
        },
      ],
    },
  ],
};

export default content;
