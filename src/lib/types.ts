// ── Registration Types ──────────────────────────

export type OrganizationType =
  | 'Bar'
  | 'Restaurant'
  | 'Event'
  | 'Verein'
  | 'Organisation'
  | 'Unternehmen';

export type SupporterRole =
  | 'Informatiker:in'
  | 'BWLer:in'
  | 'Influencer:in'
  | 'Marketing'
  | 'Investor:in'
  | 'Designer:in'
  | 'Sonstiges'
  | (string & {});

export interface InterestedOrganization {
  id: string;
  name: string;
  type: OrganizationType;
  email: string;
  website?: string;
  created_at: string;
}

export interface ProjectSupporter {
  id: string;
  name: string;
  role: SupporterRole;
  email: string;
  created_at: string;
}

// ── Quest Types (read-only from app DB) ─────────

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: string;
  emoji: string;
  address: string;
  x: number;
  y: number;
  participant_count: number;
  is_certified: boolean;
  created_at: string;
}
