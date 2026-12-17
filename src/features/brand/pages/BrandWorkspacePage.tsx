import { WorkspaceScaffold, type WorkspaceModule } from '../../../components/common/WorkspaceScaffold';

const BRAND_MODULES: WorkspaceModule[] = [
  {
    title: 'Campaign Briefs & Launches',
    srsRef: 'FR-BRD-001..004',
    status: 'Placeholder Ready',
    description:
      'Create, validate, and submit influencer marketing or product launch briefs with target audience, budget range, and deliverables.',
  },
  {
    title: 'AI Creator Recommendations',
    srsRef: 'FR-BRD-005..006',
    status: 'Placeholder Ready',
    description:
      'Review explainable AI creator shortlists with fit factors and data freshness indicators (subject to human review).',
  },
  {
    title: 'Content Review & Approvals',
    srsRef: 'FR-BRD-008',
    status: 'Placeholder Ready',
    description:
      'Review creator draft submissions and approve, reject, or request revisions with structured comments.',
  },
  {
    title: 'Campaign Performance Reports',
    srsRef: 'FR-BRD-009',
    status: 'Placeholder Ready',
    description:
      'Track attributed reach, impressions, engagement, clicks, and deliverable completion with metric source labels.',
  },
];

/**
 * Brand Portal workspace placeholder mapped to SRS Section 4.2 (FR-BRD-001..009).
 */
export function BrandWorkspacePage() {
  return (
    <WorkspaceScaffold
      roleBadge="Brand Portal"
      title="Brand Workspace"
      subtitle="Manage campaign briefs, creator shortlists, content approvals, and performance reporting."
      modules={BRAND_MODULES}
    />
  );
}
