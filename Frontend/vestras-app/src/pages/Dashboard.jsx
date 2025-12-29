import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Dashboard.css';
import { 
  Folder,
  MoreVertical, 
  Cloud,
  Filter,
  LayoutGrid,
  List as ListIcon
} from 'lucide-react';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';
import { FileCard, FileIcon } from '../components/common/FileCard';

const Dashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('documents');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  // Mock Data
  const smartCollections = [
    { id: 1, title: 'Q4 Financials', count: 12, color: 'emerald' },
    { id: 2, title: 'Marketing Assets', count: 128, color: 'blue' },
    { id: 3, title: 'Legal Contracts', count: 8, color: 'amber' },
  ];

  const files = [
    { 
      id: 1, 
      name: 'Lecture_05_Algorithms.pdf', 
      size: '2.4 MB',
      type: 'pdf', 
      tags: ['CS101', 'Notes'],
      date: 'Modified 2 hrs ago',
      owner: 'Prof. Smith'
    },
    { 
      id: 2, 
      name: 'Whiteboard_Calculus_Session.jpg', 
      preview: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600',
      size: '4.1 MB',
      type: 'image', 
      tags: ['Math', 'Study Group'],
      date: 'Modified 5 hrs ago',
      owner: 'Ken'
    },
    { 
      id: 3, 
      name: 'Final_Thesis_Draft_v3.docx', 
      size: '840 KB',
      type: 'doc', 
      tags: ['Research', 'Urgent'],
      date: 'Modified yesterday',
      owner: 'Ken'
    },
    { 
      id: 4, 
      name: 'History_Presentation.pptx', 
      size: '12.5 MB',
      type: 'slide', 
      tags: ['History', 'Slides'],
      date: 'Modified 2 days ago',
      owner: 'Group 4'
    },
    { 
      id: 5, 
      name: 'Lab_Report_Chemistry.pdf', 
      size: '150 KB',
      type: 'pdf', 
      tags: ['Science', 'Assignment'],
      date: 'Modified 3 days ago',
      owner: 'Ken'
    },
     { 
      id: 6, 
      name: 'Recorded_Lecture_Week3.mp4', 
      size: '120 MB',
      type: 'video', 
      tags: ['AI Transcribed', 'Review'],
      date: 'Modified 1 week ago',
      owner: 'University'
    },
  ];

  const handleUploadClick = () => {
    navigate('/upload');
  };

  const handleFileClick = (file) => {
    console.log('File clicked:', file);
    // Handle file preview/open
  };

  const handleFileMenu = (file) => {
    console.log('File menu clicked:', file);
    // Handle file menu actions
  };

  return (
    <div className="app-container">
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={onLogout}
      />

      {/* Main Content Area */}
      <main className="main-content">
        <Header 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onMenuClick={() => setIsSidebarOpen(true)}
          onUploadClick={handleUploadClick}
        />

        {/* Content Scroll Area */}
        <div className="content-area">
          <div className="content-container">

            {/* Welcome / Context */}
            <div className="welcome-section">
              <div className="welcome-text">
                <h1>Welcome back, {user?.name || 'User'}</h1>
                <p>Ready to continue your studies?</p>
              </div>
              <div className="view-toggle">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                >
                  <LayoutGrid size={16} />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                >
                  <ListIcon size={16} />
                </button>
              </div>
            </div>

            {/* Smart Collections */}
            <section className="section">
              <h2 className="section-header">Recommended Materials</h2>
              <div className="collections-grid">
                {smartCollections.map((col) => (
                  <div key={col.id} className="collection-card">
                    <div className="collection-header">
                      <div className={`collection-icon ${col.color}`}>
                        <Folder size={20} />
                      </div>
                      <MoreVertical size={16} />
                    </div>
                    <h3 className="collection-title">{col.title}</h3>
                    <p className="collection-count">{col.count} items • AI Curated</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Files List */}
            <section className="section">
              <div className="files-header">
                <h2 className="section-header">Course Materials</h2>
                <button className="filter-btn">
                  <Filter size={14} />
                  Filter
                </button>
              </div>

              {viewMode === 'grid' ? (
                <div className="files-grid">
                  {files.map((file) => (
                    <FileCard 
                      key={file.id} 
                      file={file} 
                      onFileClick={handleFileClick}
                      onMenuClick={handleFileMenu}
                    />
                  ))}
                  {/* Upload Card */}
                  <div className="upload-card" onClick={handleUploadClick}>
                     <Cloud size={24} className="icon" />
                     <span>Upload Notes</span>
                  </div>
                </div>
              ) : (
                <div className="files-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Source</th>
                        <th>Date</th>
                        <th>Size</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {files.map((file) => (
                        <tr key={file.id} onClick={() => handleFileClick(file)}>
                          <td>
                            <div className="file-name-cell">
                              <FileIcon type={file.type} />
                              {file.name}
                            </div>
                          </td>
                          <td>{file.owner}</td>
                          <td>{file.date}</td>
                          <td>{file.size}</td>
                          <td>
                            <button 
                              className="file-menu"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleFileMenu(file);
                              }}
                            >
                              <MoreVertical size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;