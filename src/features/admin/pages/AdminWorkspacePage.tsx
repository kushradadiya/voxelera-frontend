import { WorkspaceScaffold, type WorkspaceModule } from '../../../components/common/WorkspaceScaffold';

const ADMIN_MODULES: WorkspaceModule[] = [
  {
    title: 'Brief Triage & Coordination',
    srsRef: 'FR-OPS-001, 003',
    status: 'Placeholder Ready',
    description:
      'Triage submitted brand briefs, coordinate creator invitations, content reviews, and campaign tasks.',
  },
  {
    title: 'AI Recommendation Review',
    srsRef: 'FR-OPS-002',
    status: 'Placeholder Ready',
    description:
      'Review, reorder, exclude, or override AI creator recommendations with recorded reasons.',
  },
  {
    title: 'Live Event & Moderation Controls',
    srsRef: 'FR-OPS-004, 006',
    status: 'Placeholder Ready',
    description:
      'Monitor upcoming/live events, pause or cancel events if needed, and moderate reported audience interactions.',
  },
  {
    title: 'RBAC, Settings & Audit Logs',
    srsRef: 'FR-OPS-005, 007',
    status: 'Placeholder Ready',
    description:
      'Manage platform roles, reference categories, and search auditable history for privileged actions.',
  },
];

/**
 * Super Admin & Operations Portal workspace placeholder mapped to SRS Section 4.9 (FR-OPS-001..007).
 */
export function AdminWorkspacePage() {
  return (
    <WorkspaceScaffold
      roleBadge="Admin & Operations Portal"
      title="Super Admin & Operations"
      subtitle="Coordinate campaigns, review AI matches, monitor live events, and audit platform operations."
      modules={ADMIN_MODULES}
    />
  );
}
