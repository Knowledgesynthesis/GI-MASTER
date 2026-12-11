import { Link } from 'react-router';
import { Compass } from 'lucide-react';
import { buttonClass } from '@/components/ui/styles';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <title>Not found · GI Master</title>
      <Compass className="h-12 w-12 text-muted-foreground" aria-hidden />
      <h1 className="text-2xl font-bold">This page does not exist</h1>
      <p className="text-muted-foreground">The link may be outdated. Search with Ctrl/⌘ K, or start from the learning path.</p>
      <div className="flex gap-2">
        <Link to="/" className={buttonClass('outline')}>
          Home
        </Link>
        <Link to="/modules" className={buttonClass('primary')}>
          Learning path
        </Link>
      </div>
    </div>
  );
}
