import { describe, expect, it } from 'vitest';
import { asgeCholedocholithiasis, tg18Cholangitis, tg18Cholecystitis, type OrganDysfunction } from './biliary';

const noOrgans: OrganDysfunction = { cardiovascular: false, neurological: false, respiratory: false, renal: false, hepatic: false, hematological: false };
const cholangitisBase = {
  fever: false, labInflammation: false, jaundice: false, abnormalLfts: false, biliaryDilatation: false, etiologyOnImaging: false,
  wbcAbnormalII: false, highFever: false, age75: false, bili5: false, hypoalbuminemia: false, organs: noOrgans,
};

describe('TG18 cholangitis', () => {
  it('suspected = A + (B or C); definite = A + B + C', () => {
    expect(tg18Cholangitis({ ...cholangitisBase, fever: true, jaundice: true }).diagnosis).toBe('Suspected');
    expect(tg18Cholangitis({ ...cholangitisBase, fever: true, jaundice: true, biliaryDilatation: true }).diagnosis).toBe('Definite');
    expect(tg18Cholangitis({ ...cholangitisBase, jaundice: true, biliaryDilatation: true }).diagnosis).toBe('Not met');
  });
  it('grade II needs two modifiers; any organ dysfunction = grade III', () => {
    expect(tg18Cholangitis({ ...cholangitisBase, highFever: true }).grade).toBe('I');
    expect(tg18Cholangitis({ ...cholangitisBase, highFever: true, age75: true }).grade).toBe('II');
    expect(tg18Cholangitis({ ...cholangitisBase, organs: { ...noOrgans, hepatic: true } }).grade).toBe('III');
  });
});

describe('TG18 cholecystitis', () => {
  const base = {
    murphy: false, ruqMassPainTenderness: false, fever: false, elevatedCrp: false, elevatedWbc: false, imaging: false,
    wbcOver18: false, palpableMass: false, duration72h: false, markedLocalInflammation: false, organs: noOrgans,
  };
  it('diagnosis', () => {
    expect(tg18Cholecystitis({ ...base, murphy: true, elevatedWbc: true }).diagnosis).toBe('Suspected');
    expect(tg18Cholecystitis({ ...base, murphy: true, elevatedWbc: true, imaging: true }).diagnosis).toBe('Definite');
    expect(tg18Cholecystitis({ ...base, murphy: true, imaging: true }).diagnosis).toBe('Not met');
  });
  it('grading', () => {
    expect(tg18Cholecystitis({ ...base, duration72h: true }).grade).toBe('II');
    expect(tg18Cholecystitis({ ...base, organs: { ...noOrgans, renal: true } }).grade).toBe('III');
  });
});

describe('ASGE 2019 choledocholithiasis', () => {
  const base = { cbdStoneOnImaging: false, cholangitis: false, bilirubinOver4: false, dilatedCbd: false, abnormalLiverTests: false, ageOver55: false };
  it('high risk', () => {
    expect(asgeCholedocholithiasis({ ...base, cbdStoneOnImaging: true }).risk).toBe('High');
    expect(asgeCholedocholithiasis({ ...base, cholangitis: true }).risk).toBe('High');
    expect(asgeCholedocholithiasis({ ...base, bilirubinOver4: true, dilatedCbd: true }).risk).toBe('High');
  });
  it('bilirubin >4 without a dilated duct is only intermediate', () => {
    expect(asgeCholedocholithiasis({ ...base, bilirubinOver4: true, abnormalLiverTests: true }).risk).toBe('Intermediate');
  });
  it('low risk', () => {
    expect(asgeCholedocholithiasis(base).risk).toBe('Low');
  });
});
