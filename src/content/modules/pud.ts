import type { ModuleContent } from '../types';

const content: ModuleContent = {
  id: 'pud',
  keyPoints: [
    'H. pylori and NSAIDs (including low-dose aspirin) cause most peptic ulcers — find and remove both. [@lanas2017]',
    'Test with a urea breath test, stool antigen or biopsy — never serology — after 2 weeks off PPIs and 4 weeks off antibiotics and bismuth. [@acg2024hp]',
    'Susceptibility unknown? **14-day optimized bismuth quadruple therapy** first. [@acg2024hp]',
    'No empiric clarithromycin triple therapy. Rifabutin triple or vonoprazan–amoxicillin dual are alternatives when there is no penicillin allergy. [@acg2024hp,graham2020,phalcon2022]',
    '**Every treated patient gets a test of cure**, ≥4 weeks after therapy. [@acg2024hp]',
    'High GI-risk NSAID users: COX-2 inhibitor + PPI — or no NSAID at all. [@lanza2009,concern2017]',
  ],
  sections: [
    {
      id: 'causes',
      title: 'Why ulcers form',
      blocks: [
        {
          type: 'p',
          text: 'A peptic ulcer is a mucosal break that extends through the muscularis mucosae. Acid is necessary, but the cause is a failure of mucosal defense — overwhelmingly from **H. pylori** or **NSAIDs and aspirin**, whose effects add up. [@lanas2017]',
        },
        {
          type: 'table',
          caption: 'Causes to check',
          head: ['Cause', 'How it hurts', 'What to do'],
          rows: [
            ['H. pylori', 'Chronic gastritis; antral infection raises acid output', 'Test, treat, confirm cure'],
            ['NSAIDs and aspirin', 'COX-1 inhibition depletes protective prostaglandins', 'Stop, switch, or protect with a PPI'],
            ['Zollinger–Ellison syndrome', 'Gastrinoma → massive acid secretion', 'Fasting gastrin (off PPI) when ulcers are multiple, distal or refractory'],
            ['Other', 'Critical illness, smoking, cocaine, ischemia, Crohn’s, CMV, malignancy', 'Biopsy atypical or refractory ulcers'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Bleeding** is the most common complication — see the UGIB module.',
            '**Perforation**: sudden severe pain and peritonism; free air on CT; usually surgery.',
            '**Gastric outlet obstruction**: early satiety, vomiting, succussion splash; treat H. pylori, then dilate or operate.',
          ],
        },
        {
          type: 'reveal',
          q: 'Why are gastric ulcers biopsied when duodenal ulcers usually are not?',
          a: 'A gastric ulcer can be an ulcerated adenocarcinoma or lymphoma; duodenal malignancy is rare. Biopsy suspicious gastric ulcers and confirm healing when cancer has not been excluded. [@lanas2017]',
        },
      ],
    },
    {
      id: 'testing',
      title: 'Who to test, and how to avoid false negatives',
      blocks: [
        {
          type: 'p',
          text: 'Indications for testing listed by the 2024 ACG guideline include: [@acg2024hp]',
        },
        {
          type: 'list',
          items: [
            'Active or past peptic ulcer disease (unless cure was documented)',
            'Gastric MALT lymphoma; after endoscopic resection of early gastric cancer',
            'Dyspepsia (uninvestigated or functional)',
            'Starting long-term NSAIDs; long-term aspirin with ulcer risk',
            'Unexplained iron-deficiency anemia; immune thrombocytopenia in adults',
            'Increased gastric cancer risk: family history of gastric cancer, atrophic gastritis or intestinal metaplasia, origin from a high-incidence region',
            '**Adult household members** of people with H. pylori (non-serologic test)',
          ],
        },
        { type: 'trials', ids: ['choi2020'] },
        { type: 'widget', id: 'hp-test' },
        {
          type: 'table',
          caption: 'Choosing the test',
          head: ['Test', 'Use', 'Caveat'],
          rows: [
            ['Urea breath test', 'Diagnosis and test of cure', 'PPI off 2 weeks; antibiotics and bismuth off 4 weeks'],
            ['Stool antigen (monoclonal)', 'Diagnosis and test of cure', 'Same washouts'],
            ['Biopsy: rapid urease, histology', 'At endoscopy', 'Biopsy antrum and body; PPIs and acute bleeding cause false negatives'],
            ['Culture or molecular resistance testing', 'Guides therapy (clarithromycin, levofloxacin)', 'Preferred after treatment failure where available'],
            ['Serology', 'Not for active infection', 'Stays positive after cure'],
          ],
        },
        { type: 'p', text: 'Washout periods and test choice per ACG and Maastricht VI. [@acg2024hp,maastricht6]' },
        {
          type: 'reveal',
          q: 'A patient on omeprazole 40 mg daily needs a urea breath test. What do you tell them?',
          a: 'Stop the PPI for 2 weeks before the test (an H2-receptor antagonist or antacids can cover symptoms), and make sure they have had no antibiotics or bismuth in the last 4 weeks. [@acg2024hp]',
        },
      ],
    },
    {
      id: 'first-line',
      title: 'First-line treatment',
      blocks: [
        {
          type: 'p',
          text: 'Clarithromycin resistance is now common, so **empiric clarithromycin triple therapy is out**. Treat for **14 days**, and choose by susceptibility (if known) and penicillin allergy. [@acg2024hp,maastricht6]',
        },
        { type: 'widget', id: 'hp-regimen' },
        {
          type: 'table',
          caption: 'Treatment-naive patients (ACG 2024) — all for 14 days',
          head: ['Regimen', 'Components', 'When'],
          rows: [
            ['**Optimized bismuth quadruple** (preferred)', 'PPI twice daily + bismuth + tetracycline 500 mg four times daily + metronidazole 500 mg three to four times daily', 'Susceptibility unknown; penicillin allergy'],
            ['Rifabutin triple', 'Omeprazole 40 mg + amoxicillin 1 g + rifabutin 50 mg, every 8 h', 'Alternative without penicillin allergy'],
            ['Vonoprazan dual', 'Vonoprazan 20 mg twice daily + amoxicillin 1 g three times daily', 'Alternative without penicillin allergy'],
            ['Clarithromycin-containing triple (vonoprazan or PPI)', 'Only for strains known to be clarithromycin-susceptible', 'Susceptibility-guided'],
          ],
        },
        { type: 'trials', ids: ['phalcon2022', 'graham2020'] },
        {
          type: 'callout',
          tone: 'pearl',
          title: 'Penicillin “allergy”',
          text: 'Most reported penicillin allergies are not true allergies — referral for allergy evaluation widens the options. Bismuth quadruple therapy contains no penicillin. [@acg2024hp]',
        },
        {
          type: 'reveal',
          q: 'A treatment-naive patient with a duodenal ulcer and true anaphylaxis to penicillin. Regimen?',
          a: '14-day optimized bismuth quadruple therapy: PPI, bismuth, tetracycline and metronidazole. [@acg2024hp]',
        },
      ],
    },
    {
      id: 'cure',
      title: 'Prove the cure, rescue the failures',
      blocks: [
        {
          type: 'p',
          text: 'Symptoms say nothing about eradication. Test every treated patient with a urea breath test, stool antigen or biopsy **at least 4 weeks after** finishing antibiotics and **2 weeks off PPI**. [@acg2024hp]',
        },
        {
          type: 'table',
          caption: 'After a failed regimen',
          head: ['What failed', 'Next step'],
          rows: [
            ['Clarithromycin-based therapy', 'Optimized bismuth quadruple therapy for 14 days; rifabutin triple is an alternative'],
            ['Bismuth quadruple therapy', 'Rifabutin triple therapy, or levofloxacin triple only if susceptibility is confirmed'],
            ['Two or more regimens', 'Susceptibility testing (culture or molecular) to choose the next one'],
          ],
        },
        { type: 'p', text: 'Never repeat clarithromycin or levofloxacin without proven susceptibility. [@acg2024hp]' },
        {
          type: 'callout',
          tone: 'action',
          title: 'Adherence is modifiable',
          text: 'Explain why all 14 days matter and what to expect: metallic taste and nausea (metronidazole), black stools (bismuth), loose stools. Missed doses drive failure and resistance. [@acg2024hp]',
        },
        {
          type: 'reveal',
          q: 'Breath test is positive 6 weeks after bismuth quadruple therapy. Next?',
          a: 'Rifabutin triple therapy (if no penicillin allergy), or susceptibility-guided therapy. Levofloxacin only if the strain is known to be susceptible. [@acg2024hp]',
        },
      ],
    },
    {
      id: 'nsaids',
      title: 'NSAIDs and aspirin: preventing ulcers',
      blocks: [
        {
          type: 'p',
          text: 'GI risk factors: age >65, previous ulcer (especially complicated), high-dose or multiple NSAIDs, and concurrent aspirin, anticoagulants or corticosteroids. Weigh them against cardiovascular risk — the need for aspirin. [@lanza2009]',
        },
        { type: 'widget', id: 'nsaid-risk' },
        {
          type: 'table',
          caption: 'Strategy by GI and cardiovascular risk',
          head: ['GI risk', 'Low cardiovascular risk', 'High cardiovascular risk (on aspirin)'],
          rows: [
            ['Low (no risk factors)', 'NSAID alone — least ulcerogenic, lowest effective dose', 'Naproxen + PPI'],
            ['Moderate (1–2 factors)', 'NSAID + PPI', 'Naproxen + PPI'],
            ['High (complicated ulcer or >2 factors)', 'Avoid NSAIDs; if essential, COX-2 inhibitor + PPI', '**Avoid NSAIDs and COX-2 inhibitors**'],
          ],
        },
        { type: 'p', text: 'Matrix from the ACG NSAID guideline. [@lanza2009]' },
        { type: 'trials', ids: ['concern2017'] },
        {
          type: 'callout',
          tone: 'action',
          text: 'Test and treat H. pylori before starting long-term NSAIDs, and in aspirin users with an ulcer history. [@acg2024hp,maastricht6]',
        },
        {
          type: 'reveal',
          q: 'A 72-year-old with a previous bleeding ulcer, on aspirin after a stent, needs anti-inflammatory therapy for knee arthritis. Plan?',
          a: 'High GI risk plus high cardiovascular risk: avoid NSAIDs and COX-2 inhibitors. Use non-NSAID options (topical NSAIDs, acetaminophen, joint injection), keep aspirin with a PPI, and confirm H. pylori status. [@lanza2009]',
        },
      ],
    },
    {
      id: 'refractory',
      title: 'Refractory ulcers and common myths',
      blocks: [
        {
          type: 'p',
          text: 'An ulcer that has not healed after 8–12 weeks of PPI therapy is refractory. Work through the checklist before calling it idiopathic. [@lanas2017]',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Adherence to the PPI (and taking it 30–60 min before a meal)',
            'Persistent H. pylori — was cure actually confirmed?',
            'Hidden NSAID or aspirin use (over-the-counter products)',
            'Smoking',
            'Malignancy — repeat biopsies',
            'Gastrinoma — fasting gastrin off PPI, with gastric pH',
            'Crohn’s disease, infection (CMV, herpes), ischemia, cocaine',
          ],
        },
        {
          type: 'myths',
          items: [
            { myth: 'Stress and spicy food cause peptic ulcers.', fact: 'H. pylori and NSAIDs cause the vast majority; diet does not. [@lanas2017]' },
            { myth: 'Feeling better means H. pylori is gone.', fact: 'Only a test of cure proves eradication. [@acg2024hp]' },
            { myth: 'Enteric-coated aspirin is safe for the stomach.', fact: 'Coating does not prevent ulcer bleeding — the injury is systemic. Protect with a PPI when risk is high. [@lanas2017,lanza2009]' },
            { myth: 'Clarithromycin triple therapy is the standard first line.', fact: 'Not when susceptibility is unknown: resistance has made it unreliable. [@acg2024hp]' },
          ],
        },
      ],
    },
  ],
};

export default content;
