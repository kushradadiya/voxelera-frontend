import { WorkspaceScaffold, type WorkspaceModule } from './WorkspaceScaffold';

const CUSTOMER_MODULES: WorkspaceModule[] = [
  {
    title: 'Creator & Event Discovery',
    srsRef: 'FR-AUD-001..002',
    status: 'Placeholder Ready',
    description:
      'Browse published creator profiles, scheduled live events, product details, and participation eligibility.',
  },
  {
    title: 'Live Interaction & Q&A',
    srsRef: 'FR-AUD-003..004',
    status: 'Placeholder Ready',
    description:
      'Submit live questions and reactions during events with built-in moderation and reporting controls.',
  },
  {
    title: 'Limited Drops & Auctions',
    srsRef: 'FR-LIV-005..009',
    status: 'Placeholder Ready',
    description:
      'View drop inventory, auction rules, and complete checkout via approved brand/commerce provider hand-off.',
  },
  {
    title: 'Saved Creators & Reminders',
    srsRef: 'FR-AUD-006',
    status: 'Placeholder Ready',
    description:
      'Follow creators, save wishlist items, and receive reminders for upcoming live commerce drops.',
  },
];

/**
 * Customer / Audience Portal workspace placeholder mapped to SRS Sections 4.7 & 4.8.
 */
export function CustomerWorkspacePage() {
  return (
    <WorkspaceScaffold
      roleBadge="Audience & Customer Portal"
      title="Customer Explore & Live Commerce"
      subtitle="Discover creators, watch live commerce events, join drops, and manage saved items."
      modules={CUSTOMER_MODULES}
    />
  );
}
