import { Component, lazy, Suspense, type ComponentType, type LazyExoticComponent, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import type { ToolId } from '@/content/tools';
import { isToolId } from '@/content/tools';

type Lazy = LazyExoticComponent<ComponentType>;

const ugib = () => import('./ugib');
const lgib = () => import('./lgib');
const pud = () => import('./pud');
const biliary = () => import('./biliary');
const pancreas = () => import('./pancreas');
const liver = () => import('./liver');
const ibd = () => import('./ibd');

const pick = <M,>(loader: () => Promise<M>, key: keyof M): Lazy => lazy(() => loader().then((m) => ({ default: m[key] as ComponentType })));

/** Every tool id must map to a component — TypeScript enforces completeness. */
const WIDGETS: Record<ToolId, Lazy> = {
  gbs: pick(ugib, 'GbsCalculator'),
  aims65: pick(ugib, 'Aims65Calculator'),
  rockall: pick(ugib, 'RockallCalculator'),
  'upper-or-lower': pick(ugib, 'UpperOrLower'),
  forrest: pick(ugib, 'ForrestExplorer'),
  'ugib-orders': pick(ugib, 'UgibOrders'),
  antithrombotics: pick(ugib, 'Antithrombotics'),
  oakland: pick(lgib, 'OaklandCalculator'),
  'lgib-pathway': pick(lgib, 'LgibPathway'),
  'bleed-imaging': pick(lgib, 'BleedImaging'),
  'hp-test': pick(pud, 'HpTestReadiness'),
  'hp-regimen': pick(pud, 'HpRegimenSelector'),
  'nsaid-risk': pick(pud, 'NsaidPlanner'),
  'biliary-map': pick(biliary, 'BiliaryMap'),
  'tg18-cholecystitis': pick(biliary, 'Tg18CholecystitisCalc'),
  'tg18-cholangitis': pick(biliary, 'Tg18CholangitisCalc'),
  'asge-cbd': pick(biliary, 'AsgeCbdCalc'),
  'imaging-accuracy': pick(biliary, 'ImagingAccuracy'),
  'ap-severity': pick(pancreas, 'ApSeverity'),
  'ap-fluids': pick(pancreas, 'ApFluids'),
  'ap-collections': pick(pancreas, 'ApCollections'),
  'ap-orders': pick(pancreas, 'ApOrders'),
  'lft-pattern': pick(liver, 'LftPatternCalc'),
  meld: pick(liver, 'MeldCalc'),
  'child-pugh': pick(liver, 'ChildPughCalc'),
  'apap-nomogram': pick(liver, 'ApapNomogramWidget'),
  kings: pick(liver, 'KingsCalc'),
  'ah-scores': pick(liver, 'AhScores'),
  ascites: pick(liver, 'AscitesToolkit'),
  'hrs-aki': pick(liver, 'HrsAkiChecklist'),
  'west-haven': pick(liver, 'WestHaven'),
  'cirrhosis-stages': pick(liver, 'CirrhosisStages'),
  'uc-vs-cd': pick(ibd, 'UcVsCd'),
  'montreal-map': pick(ibd, 'MontrealMap'),
  asuc: pick(ibd, 'AsucCalc'),
  'ibd-therapy': pick(ibd, 'IbdTherapy'),
  'eim-sort': pick(ibd, 'EimSort'),
  calprotectin: pick(ibd, 'CalprotectinCalc'),
};

function Skeleton() {
  return (
    <div className="grid animate-pulse gap-3 lg:grid-cols-2" aria-label="Loading">
      <div className="space-y-3">
        <div className="h-11 rounded-xl bg-muted" />
        <div className="h-11 rounded-xl bg-muted" />
        <div className="h-11 rounded-xl bg-muted" />
      </div>
      <div className="h-40 rounded-2xl bg-muted" />
    </div>
  );
}

class WidgetBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed)
      return (
        <div className="flex flex-col items-start gap-2 rounded-2xl border border-dashed border-border p-4 text-sm">
          <p>This tool could not load (you may be offline or the app was just updated).</p>
          <button type="button" onClick={() => window.location.reload()} className="inline-flex items-center gap-1.5 font-medium text-link">
            <RotateCcw className="h-4 w-4" /> Reload
          </button>
        </div>
      );
    return this.props.children;
  }
}

export function Widget({ id }: { id: string }) {
  if (!isToolId(id)) return <p className="text-sm text-rose-700 dark:text-rose-400">Unknown tool: {id}</p>;
  const C = WIDGETS[id];
  return (
    <WidgetBoundary>
      <Suspense fallback={<Skeleton />}>
        <C />
      </Suspense>
    </WidgetBoundary>
  );
}
