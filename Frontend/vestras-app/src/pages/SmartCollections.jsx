import React, { useState } from 'react';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';
import { 
  FolderOpen, 
  BarChart3, 
  FileText, 
  Video, 
  Music,
  Image as ImageIcon,
  Calendar,
  TrendingUp,
  Users,
  Clock
} from 'lucide-react';
import '../styles/SmartCollections.css';

const SmartCollections = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('smart-collections');

  const collections = [
    {
      id: 1,
      name: 'Charts & Graphs',
      icon: <BarChart3 size={24} />,
      count: 12,
      description: 'Data visualizations and analytical charts',
      lastUpdated: '2 hours ago',
      colorClass: 'blue'
    },
    {
      id: 2,
      name: 'Study Notes',
      icon: <FileText size={24} />,
      count: 8,
      description: 'Academic documents and research papers',
      lastUpdated: '1 day ago',
      colorClass: 'emerald'
    },
    {
      id: 3,
      name: 'Lecture Videos',
      icon: <Video size={24} />,
      count: 5,
      description: 'Educational videos and recorded lectures',
      lastUpdated: '3 days ago',
      colorClass: 'amber'
    },
    {
      id: 4,
      name: 'Audio Recordings',
      icon: <Music size={24} />,
      count: 15,
      description: 'Voice memos and audio notes',
      lastUpdated: '1 week ago',
      colorClass: 'red'
    },
    {
      id: 5,
      name: 'Project Images',
      icon: <ImageIcon size={24} />,
      count: 23,
      description: 'Screenshots and project visuals',
      lastUpdated: '2 days ago',
      colorClass: 'purple'
    },
    {
      id: 6,
      name: 'Meeting Materials',
      icon: <Users size={24} />,
      count: 7,
      description: 'Presentations and meeting documents',
      lastUpdated: '5 days ago',
      colorClass: 'cyan'
    }
  ];

  return (
    <div className="app-container">
      <Sidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={onLogout}
      />

      <main className="main-content">
        <Header 
          onMenuClick={() => setSidebarOpen(true)}
          user={user}
          onLogout={onLogout}
        />

        <div className="content-area">
          <div className="smart-collections-container">
            <div className="page-header">
              <div className="header-content">
                <FolderOpen size={32} className="page-icon" />
                <div>
                  <h1>Smart Collections</h1>
                  <p>AI-organized content groups based on your usage patterns</p>
                </div>
              </div>
              <div className="header-stats">
                <div className="stat-item">
                  <TrendingUp size={20} />
                  <span>6 Active Collections</span>
                </div>
                <div className="stat-item">
                  <Clock size={20} />
                  <span>Last updated 2h ago</span>
                </div>
              </div>
            </div>

            <div className="collections-grid">
              {collections.map(collection => (
                <div key={collection.id} className="collection-card">
                  <div className="collection-header">
                    <div className={`collection-icon ${collection.colorClass}`}>
                      {collection.icon}
                    </div>
                    <div className="collection-info">
                      <h3>{collection.name}</h3>
                      <p className="collection-count">{collection.count} items</p>
                    </div>
                  </div>
                  
                  <p className="collection-description">{collection.description}</p>
                  
                  <div className="collection-footer">
                    <span className="last-updated">
                      <Calendar size={14} />
                      {collection.lastUpdated}
                    </span>
                    <button className="view-collection-btn">
                      View Collection
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="collections-info">
              <div className="info-card">
                <h3>How Smart Collections Work</h3>
                <ul>
                  <li>AI automatically groups your content based on similarity and usage patterns</li>
                  <li>Collections update dynamically as you add new files</li>
                  <li>Find related content faster with intelligent categorization</li>
                  <li>Collections are personalized to your workflow and preferences</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SmartCollections;