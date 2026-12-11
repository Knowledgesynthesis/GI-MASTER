import { useEffect } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useNavigation } from 'react-router';
import { Menu, Search, X } from 'lucide-react';
import { useSettings } from '@/stores/settings';
import { useUi } from '@/stores/ui';
import { useHotkey } from '@/hooks/useHotkey';
import { cn } from '@/lib/utils';
import { Kbd } from '@/components/ui/kbd';
import { Dialog } from '@/components/ui/dialog';
import { CommandPalette } from '@/components/search/command-palette';
import { Logo } from './logo';
import { ThemeToggle } from './theme-toggle';
import { MOBILE_NAV, NAV, SECONDARY_NAV } from './nav-items';

function useThemeSync() {
  const theme = useSettings((s) => s.theme);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches);
      document.documentElement.classList.toggle('dark', dark);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0a101d' : '#f5f7fb');
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);
}

export function AppShell() {
  useThemeSync();
  const navigation = useNavigation();
  const setPalette = useUi((s) => s.setPalette);
  const menuOpen = useUi((s) => s.menuOpen);
  const setMenu = useUi((s) => s.setMenu);
  useHotkey('mod+k', (e) => {
    e.preventDefault();
    setPalette(true);
  });
  useHotkey('/', (e) => {
    e.preventDefault();
    setPalette(true);
  });

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-[80] rounded-lg bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <div
        className={cn(
          'pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-gradient-to-r from-teal-400 via-primary to-fuchsia-500 transition-all duration-500',
          navigation.state === 'loading' ? 'scale-x-75 opacity-100' : 'scale-x-100 opacity-0',
        )}
        aria-hidden
      />
      <header className="no-print sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="mr-2 flex items-center gap-2.5 rounded-xl font-bold tracking-tight" aria-label="GI Master home">
            <Logo className="h-8 w-8" />
            <span className="text-[17px]">GI Master</span>
          </Link>
          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  cn('rounded-lg px-3 py-2 text-sm font-medium transition', isActive ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground')
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPalette(true)}
              className="flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-3 text-sm text-muted-foreground transition hover:text-foreground sm:w-56"
              aria-label="Search (Ctrl+K)"
            >
              <Search className="h-4 w-4" />
              <span className="hidden flex-1 text-left sm:inline">Search…</span>
              <Kbd className="hidden sm:inline-flex">⌘K</Kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground"
              onClick={() => setMenu(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1 pb-24 md:pb-10">
        <Outlet />
      </main>

      <footer className="no-print hidden border-t border-border py-6 text-sm text-muted-foreground md:block">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <p>For learning — confirm decisions against current guidelines and local protocols.</p>
          <nav className="flex gap-4" aria-label="Footer">
            {SECONDARY_NAV.map((n) => (
              <Link key={n.to} to={n.to} className="hover:text-foreground">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>

      <nav
        className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
        aria-label="Mobile"
      >
        <div className="grid grid-cols-5">
          {MOBILE_NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                cn('flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium transition', isActive ? 'text-link' : 'text-muted-foreground')
              }
            >
              <n.icon className="h-5 w-5" aria-hidden />
              {n.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <Dialog open={menuOpen} onClose={() => setMenu(false)} label="Menu" position="right">
        <div className="flex h-full flex-col p-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2 font-bold">
              <Logo className="h-7 w-7" /> GI Master
            </span>
            <button type="button" onClick={() => setMenu(false)} className="rounded-lg p-2 hover:bg-muted" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1" aria-label="All pages">
            {[{ to: '/', label: 'Home', icon: MOBILE_NAV[0].icon }, ...NAV, ...SECONDARY_NAV].map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                onClick={() => setMenu(false)}
                className={({ isActive }) =>
                  cn('flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium transition', isActive ? 'bg-primary/10 text-link' : 'hover:bg-muted')
                }
              >
                <n.icon className="h-5 w-5" aria-hidden />
                {n.label}
              </NavLink>
            ))}
          </nav>
          <p className="mt-auto pt-6 text-xs leading-relaxed text-muted-foreground">For learning — confirm decisions against current guidelines and local protocols.</p>
        </div>
      </Dialog>

      <CommandPalette />
      {/* A fresh page load has key "default"; key it by path so one page's scroll position never leaks into another. */}
      <ScrollRestoration getKey={(location) => (location.key === 'default' ? location.pathname : location.key)} />
    </div>
  );
}
