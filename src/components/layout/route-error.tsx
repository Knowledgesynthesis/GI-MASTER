import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { RotateCcw, SearchX } from 'lucide-react';
import { buttonClass } from '@/components/ui/styles';

export function RouteError() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  const chunk = error instanceof Error && /dynamically imported module|Importing a module script failed|Failed to fetch/i.test(error.message);
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center gap-4 px-6 text-center">
      <SearchX className="h-12 w-12 text-muted-foreground" aria-hidden />
      <h1 className="text-2xl font-bold">{notFound ? 'Page not found' : chunk ? 'A new version is available' : 'Something went wrong'}</h1>
      <p className="text-muted-foreground">
        {notFound
          ? 'That page does not exist. It may have moved in the latest update.'
          : chunk
            ? 'The app was updated while this page was open. Reload to get the latest version.'
            : 'An unexpected error occurred. Reloading usually fixes it.'}
      </p>
      <div className="flex gap-2">
        <Link to="/" className={buttonClass('outline')}>
          Home
        </Link>
        <button type="button" onClick={() => window.location.reload()} className={buttonClass('primary')}>
          <RotateCcw className="h-4 w-4" /> Reload
        </button>
      </div>
    </div>
  );
}
