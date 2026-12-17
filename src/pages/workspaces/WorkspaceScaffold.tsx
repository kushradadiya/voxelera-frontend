import type { ReactNode } from 'react';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';

export interface WorkspaceModule {
  title: string;
  srsRef: string;
  status: string;
  description: string;
}

interface WorkspaceScaffoldProps {
  roleBadge: string;
  title: string;
  subtitle: string;
  modules: WorkspaceModule[];
  footerNote?: ReactNode;
}

/**
 * Shared layout scaffold for all 4 role workspaces (Brand, Influencer, Customer, Super Admin),
 * rendering SRS module cards consistently.
 */
export function WorkspaceScaffold({
  roleBadge,
  title,
  subtitle,
  modules,
  footerNote,
}: WorkspaceScaffoldProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <header style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        <div>
          <Badge tone="primary">{roleBadge}</Badge>
        </div>
        <h1 className="h-page">{title}</h1>
        <p className="text-supporting" style={{ margin: 0 }}>
          {subtitle}
        </p>
      </header>

      <div className="grid-2">
        {modules.map((mod) => (
          <Card key={mod.title} interactive style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <h2 className="h-section" style={{ fontSize: '1.125rem' }}>
                {mod.title}
              </h2>
              <Badge tone="neutral">{mod.srsRef}</Badge>
            </div>
            <p className="text-supporting" style={{ margin: 0 }}>
              {mod.description}
            </p>
            <div style={{ marginTop: 'var(--space-2)' }}>
              <Badge tone="primary">{mod.status}</Badge>
            </div>
          </Card>
        ))}
      </div>

      {footerNote && <Card>{footerNote}</Card>}
    </div>
  );
}
