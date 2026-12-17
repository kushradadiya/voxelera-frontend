import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';

/**
 * Fallback 404 page rendered for unmatched routes.
 */
export function NotFoundPage() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Card
        style={{
          maxWidth: '460px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--space-4)',
        }}
      >
        <Compass size={36} color="var(--color-primary)" />
        <h1 className="h-page">Page Not Found</h1>
        <p className="text-supporting" style={{ margin: 0 }}>
          The VOXELERA route you requested does not exist or has been moved.
        </p>
        <Link to="/">
          <Button size="sm">Return to Home</Button>
        </Link>
      </Card>
    </div>
  );
}
