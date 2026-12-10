import { Link } from 'react-router';
import { Compass } from 'lucide-react';
import { Container, EmptyState } from '@/components/ui/page';
import { buttonClass } from '@/components/ui/styles';

export default function NotFound() {
  return (
    <Container className="py-16">
      <title>Not found · GI Master</title>
      <EmptyState icon={<Compass className="h-10 w-10" />} title="This page does not exist">
        <p>The link may be outdated. Try search (Ctrl/⌘ K) or start from the learning path.</p>
        <div className="mt-4 flex justify-center gap-2">
          <Link to="/" className={buttonClass('primary')}>
            Home
          </Link>
          <Link to="/modules" className={buttonClass('outline')}>
            Learning path
          </Link>
        </div>
      </EmptyState>
    </Container>
  );
}
