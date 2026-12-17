/** Supported VOXELERA user roles matching the SRS portal breakdown. */
export type UserRole = 'customer' | 'brand' | 'influencer' | 'super_admin';

/** Metadata describing a role workspace route and purpose. */
export interface RoleMeta {
  id: UserRole;
  label: string;
  route: string;
  tagline: string;
}

/** Registry of role workspaces used for navigation and role routing. */
export const ROLES: Record<UserRole, RoleMeta> = {
  customer: {
    id: 'customer',
    label: 'Customer / Audience',
    route: '/customer',
    tagline: 'Discover live events, creators, drops, and trending products',
  },
  brand: {
    id: 'brand',
    label: 'Brand',
    route: '/brand',
    tagline: 'Manage campaign briefs, AI creator shortlists, approvals, and reports',
  },
  influencer: {
    id: 'influencer',
    label: 'Influencer / Creator',
    route: '/influencer',
    tagline: 'Manage creator profile, campaign invitations, drafts, and insights',
  },
  super_admin: {
    id: 'super_admin',
    label: 'Super Admin',
    route: '/admin',
    tagline: 'Operations coordination, moderation, AI review, and audit logs',
  },
};

/** Live commerce stream summary displayed on Home and Explore feeds. */
export interface LiveStreamItem {
  id: string;
  title: string;
  creatorName: string;
  creatorHandle: string;
  category: string;
  viewerCount: number;
  isLive: boolean;
  scheduledLabel?: string;
}

/** Featured or trending product card data (prices in INR). */
export interface ProductItem {
  id: string;
  name: string;
  priceInr: number;
  rating: number;
  sellerName: string;
  category: string;
}

/** Standard error payload shape returned by the backend API. */
export interface ApiErrorPayload {
  message: string;
  code?: string;
  status: number;
  details?: Record<string, string[]>;
}
