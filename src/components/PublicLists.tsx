import { useSupabaseQuery } from '../hooks/useSupabaseQuery';
import { fetchOrganizations, fetchSupporters } from '../lib/api';
import type { InterestedOrganization, ProjectSupporter } from '../lib/types';
import content from '../content';

const ROLE_EMOJI: Record<string, string> = {
  'Bar': '🍺',
  'Restaurant': '🍽️',
  'Event': '🎉',
  'Verein': '⚽',
  'Organisation': '🏛️',
  'Unternehmen': '🏢',
  'Informatiker:in': '💻',
  'BWLer:in': '📊',
  'Influencer:in': '📱',
  'Marketing': '📣',
  'Investor:in': '💰',
  'Designer:in': '🎨',
  'Sonstiges': '✨',
};

interface Props {
  refreshKey: number; // increment to trigger refetch
}

export default function PublicLists({ refreshKey }: Props) {
  const {
    data: organizations,
    loading: orgsLoading,
  } = useSupabaseQuery<InterestedOrganization[]>(fetchOrganizations, [refreshKey]);

  const {
    data: supporters,
    loading: supLoading,
  } = useSupabaseQuery<ProjectSupporter[]>(fetchSupporters, [refreshKey]);

  return (
    <div className="public-lists">
      {/* Organizations */}
      <div className="public-list">
        <h3>{content.lists.organizations.title}</h3>
        {orgsLoading ? (
          <p className="loading-text">{content.lists.organizations.loading}</p>
        ) : !organizations?.length ? (
          <p className="empty-text">{content.lists.organizations.empty}</p>
        ) : (
          <ul className="name-list">
            {organizations.map((org) => (
              <li key={org.id} className="name-item">
                <span className="name-emoji">{ROLE_EMOJI[org.type] ?? '📍'}</span>
                <span className="name-label">{org.name}</span>
                <span className="name-tag">{org.type}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="list-count">
          {organizations?.length ?? 0} Interessent{(organizations?.length ?? 0) !== 1 ? 'en' : ''}
        </p>
      </div>

      {/* Supporters */}
      <div className="public-list">
        <h3>{content.lists.supporters.title}</h3>
        {supLoading ? (
          <p className="loading-text">{content.lists.supporters.loading}</p>
        ) : !supporters?.length ? (
          <p className="empty-text">{content.lists.supporters.empty}</p>
        ) : (
          <ul className="name-list">
            {supporters.map((sup) => (
              <li key={sup.id} className="name-item">
                <span className="name-emoji">{ROLE_EMOJI[sup.role] ?? '✨'}</span>
                <span className="name-label">{sup.name}</span>
                <span className="name-tag">{sup.role}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="list-count">
          {supporters?.length ?? 0} Unterstützer:in{(supporters?.length ?? 0) !== 1 ? 'nen' : ''}
        </p>
      </div>
    </div>
  );
}
