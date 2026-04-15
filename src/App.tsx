import { useState } from 'react';
import questIcon from './assets/quest_icon.png';
import titleImage from './assets/Überschrift.png';
import OrganizationForm from './components/OrganizationForm';
import SupporterForm from './components/SupporterForm';
import PublicLists from './components/PublicLists';
import QuestBrowser from './components/QuestBrowser';
import MapBackground from './components/MapBackground';
import content from './content';
import './App.css';

type Tab = 'organisation' | 'supporter';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('organisation');
  const [refreshKey, setRefreshKey] = useState(0);
  const [isMapReady, setIsMapReady] = useState(false);

  const handleRegistrationSuccess = () => {
    setRefreshKey((k) => k + 1);
  };

  return (
    <>
      {/* Loading Overlay */}
      <div className={`loading-screen ${isMapReady ? 'loaded' : ''}`}>
        <div className="loader"></div>
      </div>

      <MapBackground onReady={() => setIsMapReady(true)} />
      <div className={`app ${isMapReady ? 'app-loaded' : ''}`}>
        {/* Hero Section */}
        <header className="hero">
          <img src={questIcon} alt="Sidequest Logo" className="hero-logo" />
          <img src={titleImage} alt="Sidequest Regensburg" className="hero-title-image" />
          <div className="hero-content">
            <p className="hero-tagline">{content.hero.tagline}</p>
          </div>
      </header>

      {/* Registration Section */}
      <section className="section registration-section" id="mitmachen">
        <div className="section-header">
          <h2>{content.sections.mitmachen.title}</h2>
          <p className="section-subtitle">
            {content.sections.mitmachen.subtitle}
          </p>

          <div className="tab-bar">
            <button
              className={`tab ${activeTab === 'organisation' ? 'active' : ''}`}
              onClick={() => setActiveTab('organisation')}
            >
              {content.sections.mitmachen.tabs.organization}
            </button>
            <button
              className={`tab ${activeTab === 'supporter' ? 'active' : ''}`}
              onClick={() => setActiveTab('supporter')}
            >
              {content.sections.mitmachen.tabs.supporter}
            </button>
          </div>
        </div>

        <div className="form-container">
          {activeTab === 'organisation' ? (
            <OrganizationForm onSuccess={handleRegistrationSuccess} />
          ) : (
            <SupporterForm onSuccess={handleRegistrationSuccess} />
          )}
        </div>
      </section>

      {/* Public Lists */}
      <section className="section lists-section" id="community">
        <div className="section-header">
          <h2>{content.sections.community.title}</h2>
          <p className="section-subtitle">
            {content.sections.community.subtitle}
          </p>
        </div>
        <PublicLists refreshKey={refreshKey} />
      </section>

      {/* Quest Browser */}
      <section className="section quests-section" id="quests">
        <div className="section-header">
          <h2>{content.sections.quests.title}</h2>
          <p className="section-subtitle">
            {content.sections.quests.subtitle}
          </p>
        </div>
        <QuestBrowser />
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} {content.footer.text}</p>
      </footer>
      </div>
    </>
  );
}

export default App;
