import { useId, type KeyboardEvent, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { cn, parseNum } from '@/lib/utils';
import { fromCanonical, labDisplay, unitLabel, type LabKey, type LabValue } from '@/lib/units';
import { useSettings } from '@/stores/settings';
import { inputClass } from './styles';

interface NumberFieldProps {
  label: ReactNode;
  value: string;
  onChange: (raw: string) => void;
  unit?: ReactNode;
  hint?: ReactNode;
  placeholder?: string;
  /** plausible range — outside it we show a gentle warning (never block) */
  min?: number;
  max?: number;
  className?: string;
}

export function NumberField({ label, value, onChange, unit, hint, placeholder, min, max, className }: NumberFieldProps) {
  const id = useId();
  const n = parseNum(value);
  const invalid = value.trim() !== '' && n === undefined;
  const implausible = n !== undefined && ((min !== undefined && n < min) || (max !== undefined && n > max));
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-medium text-foreground/90">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          className={cn(inputClass, unit ? 'pr-20' : '', (invalid || implausible) && 'border-amber-500/70')}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={hint || invalid || implausible ? `${id}-hint` : undefined}
        />
        {unit && (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
            {unit}
          </span>
        )}
      </div>
      {(hint || invalid || implausible) && (
        <p id={`${id}-hint`} className={cn('text-xs', invalid || implausible ? 'text-amber-800 dark:text-amber-400' : 'text-muted-foreground')}>
          {invalid ? 'Enter a number.' : implausible ? 'Unusual value — double-check units.' : hint}
        </p>
      )}
    </div>
  );
}

/** Numeric lab input that follows the global US/SI setting. min/max are canonical (US) units. */
export function LabField({
  label,
  labKey,
  value,
  onChange,
  hint,
  min,
  max,
  className,
}: {
  label: ReactNode;
  labKey: LabKey;
  value: LabValue;
  onChange: (v: LabValue) => void;
  hint?: ReactNode;
  min?: number;
  max?: number;
  className?: string;
}) {
  const sys = useSettings((s) => s.units);
  const conv = (x?: number) => (x === undefined ? undefined : fromCanonical(labKey, x, sys));
  return (
    <NumberField
      label={label}
      value={labDisplay(labKey, value, sys)}
      onChange={(raw) => onChange({ raw, sys })}
      unit={unitLabel(labKey, sys)}
      hint={hint}
      min={conv(min)}
      max={conv(max)}
      className={className}
    />
  );
}

export function CheckRow({
  checked,
  onChange,
  label,
  description,
  points,
  className,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: ReactNode;
  description?: ReactNode;
  points?: ReactNode;
  className?: string;
}) {
  return (
    <label
      className={cn(
        'group flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition select-none',
        checked ? 'border-primary/50 bg-primary/[0.06]' : 'border-border bg-surface hover:bg-muted/60',
        className,
      )}
    >
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span
        aria-hidden
        className={cn(
          'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition peer-focus-visible:ring-2 peer-focus-visible:ring-ring',
          checked ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground/40 bg-card',
        )}
      >
        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium leading-snug">{label}</span>
        {description && <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{description}</span>}
      </span>
      {points !== undefined && <span className="text-xs font-semibold text-muted-foreground tabular">{points}</span>}
    </label>
  );
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
  className,
  size = 'md',
}: {
  value: T;
  onChange: (v: T) => void;
  options: readonly { value: T; label: ReactNode; hint?: string }[];
  label?: ReactNode;
  className?: string;
  size?: 'sm' | 'md';
}) {
  const id = useId();
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <span id={id} className="text-sm font-medium text-foreground/90">
          {label}
        </span>
      )}
      <div
        role="radiogroup"
        aria-labelledby={label ? id : undefined}
        className="flex flex-wrap gap-1 rounded-xl border border-border bg-muted/60 p-1"
      >
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={active}
              title={o.hint}
              onClick={() => onChange(o.value)}
              className={cn(
                'min-w-0 flex-1 rounded-lg px-3 font-medium transition',
                size === 'sm' ? 'py-1 text-xs' : 'py-1.5 text-sm',
                active ? 'bg-card text-foreground shadow-sm ring-1 ring-border' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Tabs<T extends string>({
  value,
  onChange,
  items,
  label,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  items: readonly { value: T; label: ReactNode }[];
  label: string;
  className?: string;
}) {
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const i = items.findIndex((x) => x.value === value);
    const next = items[(i + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length];
    onChange(next.value);
    const btn = e.currentTarget.querySelector<HTMLButtonElement>(`[data-value="${CSS.escape(next.value)}"]`);
    btn?.focus();
  };
  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={onKey}
      className={cn('scrollbar-thin -mx-1 flex gap-1 overflow-x-auto px-1 pb-1', className)}
    >
      {items.map((t) => {
        const active = t.value === value;
        return (
          <button
            key={t.value}
            type="button"
            role="tab"
            data-value={t.value}
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.value)}
            className={cn(
              'shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition',
              active
                ? 'border-transparent bg-foreground text-background'
                : 'border-border bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
