import { WorkspaceScaffold, type WorkspaceModule } from '../../../components/common/WorkspaceScaffold';

const INFLUENCER_MODULES: WorkspaceModule[] = [
  {
    title: 'Creator & Virtual Persona Profile',
    srsRef: 'FR-INF-001..003',
    status: 'Placeholder Ready',
    description:
      'Maintain creator bio, categories, channels, languages, rate preferences, availability, and authorised virtual-influencer personas.',
  },
  {
    title: 'Campaign Invitations',
    srsRef: 'FR-INF-004..005',
    status: 'Placeholder Ready',
    description:
      'View campaign requirements, deliverables, deadlines, usage rights, and accept, decline, or request clarification.',
  },
  {
    title: 'Draft Content Submissions',
    srsRef: 'FR-INF-006..007',
    status: 'Placeholder Ready',
    description:
      'Upload or link draft content, track revision requests, approval status, and publication instructions.',
  },
  {
    title: 'Creator Performance Insights',
    srsRef: 'FR-INF-008',
    status: 'Placeholder Ready',
    description:
      'View permitted creator-side campaign analytics and audience engagement trends.',
  },
];

/**
 * Influencer / Creator Portal workspace placeholder mapped to SRS Section 4.3 (FR-INF-001..008).
 */
export function InfluencerWorkspacePage() {
  return (
    <WorkspaceScaffold
      roleBadge="Influencer Portal"
      title="Influencer / Creator Workspace"
      subtitle="Manage your creator profile, campaign invitations, draft submissions, and insights."
      modules={INFLUENCER_MODULES}
    />
  );
}
