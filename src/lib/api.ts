import { supabase } from './supabase';
import type {
  InterestedOrganization,
  ProjectSupporter,
  OrganizationType,
  SupporterRole,
  Quest,
} from './types';

// ── Fetch Lists (public read) ───────────────────

export async function fetchOrganizations(): Promise<InterestedOrganization[]> {
  const { data, error } = await supabase
    .from('interested_organizations')
    .select('id, name, type, email, created_at')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function fetchSupporters(): Promise<ProjectSupporter[]> {
  const { data, error } = await supabase
    .from('project_supporters')
    .select('id, name, role, email, created_at')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

// ── Submit Registration ─────────────────────────

export async function registerOrganization(payload: {
  name: string;
  type: OrganizationType;
  email: string;
  website?: string;
}): Promise<InterestedOrganization> {
  const { data, error } = await supabase
    .from('interested_organizations')
    .insert(payload)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function registerSupporter(payload: {
  name: string;
  role: SupporterRole;
  email: string;
}): Promise<ProjectSupporter> {
  const { data, error } = await supabase
    .from('project_supporters')
    .insert(payload)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// ── Fetch Quests (read-only from app data) ──────

export async function fetchQuests(): Promise<Quest[]> {
  const { data, error } = await supabase
    .from('quests')
    .select('id, title, description, category, emoji, address, x, y, participant_count, is_certified, created_at')
    .eq('visibility', 'public')
    .order('participant_count', { ascending: false })
    .limit(50);

  if (error) throw error;
  return data ?? [];
}
