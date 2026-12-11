import type { ReactNode } from 'react';
import { Eraser, FlaskConical } from 'lucide-react';
import { Segmented } from '@/components/ui/fields';
import { RichText } from '@/components/content/rich-text';
import { useSettings } from '@/stores/settings';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

/** Two-column calculator layout: inputs left, live result right (stacked on mobile). */
export function CalcShell({ inputs, result, footer, className }: { inputs: ReactNode; result: ReactNode; footer?: ReactNode; className?: string }) {
  return (
    <div className={cn('grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]', className)}>
      <div className="min-w-0 space-y-4">{inputs}</div>
      <div className="min-w-0 space-y-3 lg:sticky lg:top-24 lg:self-start">
        {result}
        {footer && <div className="text-xs leading-relaxed text-muted-foreground">{footer}</div>}
      </div>
    </div>
  );
}

export function FieldGrid({ children, cols = 2 }: { children: ReactNode; cols?: 2 | 3 }) {
  return <div className={cn('grid gap-3', cols === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>{children}</div>;
}

export function CalcActions({ onExample, onReset, children }: { onExample?: () => void; onReset?: () => void; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {onExample && (
        <Button variant="secondary" size="sm" onClick={onExample}>
          <FlaskConical className="h-4 w-4" /> Example
        </Button>
      )}
      {onReset && (
        <Button variant="ghost" size="sm" onClick={onReset}>
          <Eraser className="h-4 w-4" /> Clear
        </Button>
      )}
      {children}
    </div>
  );
}

export function UnitToggle() {
  const units = useSettings((s) => s.units);
  const setUnits = useSettings((s) => s.setUnits);
  return (
    <Segmented
      size="sm"
      className="w-36"
      value={units}
      onChange={setUnits}
      options={[
        { value: 'US', label: 'US units', hint: 'mg/dL, g/dL' },
        { value: 'SI', label: 'SI', hint: 'µmol/L, g/L, mmol/L' },
      ]}
    />
  );
}

export function SourceLine({ text }: { text: string }) {
  return (
    <p className="text-xs leading-relaxed text-muted-foreground">
      <RichText text={text} />
    </p>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{children}</p>;
}
