import { useRef, useState } from 'react';
import { Download, ExternalLink, RotateCcw, Upload } from 'lucide-react';
import { useSettings } from '@/stores/settings';
import { useProgress } from '@/stores/progress';
import { useFlashcards } from '@/stores/flashcards';
import { SOURCES } from '@/content/sources';
import { Container, PageHeader } from '@/components/ui/page';
import { Card, CardBody, CardHeader, CardTitle } from '@/components/ui/card';
import { Segmented } from '@/components/ui/fields';
import { Button } from '@/components/ui/button';
import { formatLab } from '@/lib/units';
import { EVIDENCE_REVIEWED } from '@/content/meta';

export default function SettingsPage() {
  const { theme, setTheme, units, setUnits } = useSettings();
  const progress = useProgress();
  const cards = useFlashcards((s) => s.cards);
  const importCards = useFlashcards((s) => s.importCards);
  const resetCards = useFlashcards((s) => s.reset);
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const sections = Object.values(progress.read).reduce((n, s) => n + s.length, 0);
  const answered = Object.keys(progress.quiz).length;
  const reviewed = Object.keys(cards).length;

  const exportData = () => {
    const payload = {
      app: 'gi-master',
      version: 2,
      exportedAt: new Date().toISOString(),
      progress: { read: progress.read, quiz: progress.quiz, cases: progress.cases, days: progress.days },
      flashcards: cards,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `gi-master-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importData = async (f: File) => {
    try {
      const json = JSON.parse(await f.text()) as { app?: string; progress?: unknown; flashcards?: unknown };
      if (json.app !== 'gi-master' || !progress.importState(json.progress)) throw new Error('bad file');
      if (json.flashcards) importCards(json.flashcards);
      setMsg({ ok: true, text: 'Progress restored.' });
    } catch {
      setMsg({ ok: false, text: 'That file is not a GI Master backup.' });
    }
  };

  return (
    <Container className="max-w-3xl pb-12">
      <title>Settings · GI Master</title>
      <PageHeader eyebrow="Preferences" title="Settings" />
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle as="h2">Appearance</CardTitle>
          </CardHeader>
          <CardBody>
            <Segmented
              value={theme}
              onChange={setTheme}
              options={[
                { value: 'system', label: 'System' },
                { value: 'light', label: 'Light' },
                { value: 'dark', label: 'Dark' },
              ]}
              label="Theme"
            />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle as="h2">Laboratory units</CardTitle>
            <p className="text-sm text-muted-foreground">
              Applies to every calculator. Example: bilirubin {formatLab('bilirubin', 2, 'US')} = {formatLab('bilirubin', 2, 'SI')}; creatinine {formatLab('creatinine', 1.5, 'US')} ={' '}
              {formatLab('creatinine', 1.5, 'SI')}.
            </p>
          </CardHeader>
          <CardBody>
            <Segmented
              value={units}
              onChange={setUnits}
              options={[
                { value: 'US', label: 'US conventional (mg/dL)' },
                { value: 'SI', label: 'SI (µmol/L, g/L)' },
              ]}
              label="Units"
            />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle as="h2">Your progress</CardTitle>
            <p className="text-sm text-muted-foreground">
              Stored only in this browser: {sections} sections read · {answered} questions answered · {reviewed} flashcards reviewed. Export a backup to move it to another device.
            </p>
          </CardHeader>
          <CardBody className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={exportData}>
              <Download className="h-4 w-4" /> Export backup
            </Button>
            <Button variant="outline" onClick={() => file.current?.click()}>
              <Upload className="h-4 w-4" /> Import backup
            </Button>
            <input
              ref={file}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void importData(f);
                e.target.value = '';
              }}
            />
            {confirmReset ? (
              <span className="flex flex-wrap items-center gap-2">
                <Button
                  variant="danger"
                  onClick={() => {
                    progress.reset();
                    resetCards();
                    setConfirmReset(false);
                    setMsg({ ok: true, text: 'Progress reset.' });
                  }}
                >
                  Yes, erase everything
                </Button>
                <Button variant="ghost" onClick={() => setConfirmReset(false)}>
                  Cancel
                </Button>
              </span>
            ) : (
              <Button variant="ghost" onClick={() => setConfirmReset(true)}>
                <RotateCcw className="h-4 w-4" /> Reset progress
              </Button>
            )}
            {msg && (
              <p role="status" className={msg.ok ? 'w-full text-sm text-emerald-700 dark:text-emerald-400' : 'w-full text-sm text-rose-700 dark:text-rose-400'}>
                {msg.text}
              </p>
            )}
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle as="h2">About</CardTitle>
          </CardHeader>
          <CardBody className="space-y-2 text-sm leading-relaxed text-muted-foreground">
            <p>
              Evidence last reviewed {EVIDENCE_REVIEWED} against {Object.keys(SOURCES).length} guidelines, trials and meta-analyses. For learning — confirm decisions against current guidelines and
              local protocols.
            </p>
            <p>Works offline once loaded, and can be installed as an app from your browser menu.</p>
            <a href="https://github.com/knowledgesynthesis/gi-master" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-medium text-link hover:underline">
              Source code <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </CardBody>
        </Card>
      </div>
    </Container>
  );
}
