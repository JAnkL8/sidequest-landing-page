import { useSupabaseQuery } from '../hooks/useSupabaseQuery';
import { fetchQuests } from '../lib/api';
import type { Quest } from '../lib/types';
import content from '../content';

const CATEGORY_EMOJI: Record<string, string> = {
  sport: '🏃',
  kultur: '🎭',
  natur: '🌿',
  social: '🤝',
  food: '🍕',
  nightlife: '🌙',
  adventure: '🗺️',
  creative: '🎨',
};

export default function QuestBrowser() {
  const {
    data: quests,
    loading,
    error,
  } = useSupabaseQuery<Quest[]>(fetchQuests, []);

  if (loading) {
    return (
      <div className="quest-browser">
        <h3>{content.questBrowser.title}</h3>
        <p className="loading-text">{content.questBrowser.loading}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="quest-browser">
        <h3>{content.questBrowser.title}</h3>
        <p className="error-text">{content.questBrowser.error}</p>
      </div>
    );
  }

  if (!quests?.length) {
    return (
      <div className="quest-browser">
        <h3>{content.questBrowser.title}</h3>
        <p className="empty-text">{content.questBrowser.empty}</p>
      </div>
    );
  }

  return (
    <div className="quest-browser">
      <h3>{content.questBrowser.title}</h3>
      <p className="quest-browser-subtitle">
        {quests.length} Quest{quests.length !== 1 ? 's' : ''} warten auf dich
      </p>
      <div className="quest-grid">
        {quests.map((quest) => (
          <div key={quest.id} className="quest-card">
            <div className="quest-card-header">
              <span className="quest-emoji">
                {quest.emoji || CATEGORY_EMOJI[quest.category] || '📍'}
              </span>
              {quest.is_certified && <span className="quest-badge" title="Verifiziert">✓</span>}
            </div>
            <h4 className="quest-title">{quest.title}</h4>
            {quest.address && (
              <p className="quest-address">📍 {quest.address}</p>
            )}
            <div className="quest-meta">
              <span className="quest-category">{quest.category}</span>
              <span className="quest-participants">
                {quest.participant_count} Teilnehmer
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
