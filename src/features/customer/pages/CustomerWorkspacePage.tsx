import { useSearchParams } from 'react-router-dom';
import { Badge } from '../../../components/ui/Badge';
import { WorkspaceScaffold, type WorkspaceModule } from '../../../components/common/WorkspaceScaffold';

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
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') ?? 'all';
  const activeCategory = searchParams.get('category');

  const tabs = [
    { id: 'all', label: 'Explore All' },
    { id: 'live', label: 'Live Events' },
    { id: 'categories', label: 'Categories' },
    { id: 'saved', label: 'Wishlist & Saved' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Tab Filter Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-2)' }}>
        {tabs.map((tab) => {
          const isCurrent = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSearchParams(tab.id === 'all' ? {} : { tab: tab.id })}
              style={{
                padding: '8px 14px',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: isCurrent ? 'var(--color-primary)' : 'var(--bg-surface)',
                border: `1px solid ${isCurrent ? 'var(--color-primary)' : 'var(--border-card)'}`,
                color: 'var(--text-primary)',
                fontSize: 'var(--text-supporting)',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          );
        })}
        {activeCategory && <Badge tone="primary">Category: {activeCategory}</Badge>}
      </div>

      <WorkspaceScaffold
        roleBadge="Audience & Customer Portal"
        title="Customer Explore & Live Commerce"
        subtitle="Discover creators, watch live commerce events, join drops, and manage saved items."
        modules={CUSTOMER_MODULES}
      />
    </div>
  );
}
