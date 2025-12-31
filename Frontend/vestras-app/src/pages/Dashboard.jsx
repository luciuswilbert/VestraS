import React, { useState, useEffect } from 'react';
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
import { fileService, searchService } from '../services/api';

const Dashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('documents');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Load files when activeTab changes
  useEffect(() => {
    loadFiles();
  }, [activeTab]);

  // Filter files when activeTab changes
  useEffect(() => {
    if (searchQuery.trim()) {
      handleSearch();
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const loadFiles = async () => {
    try {
      setLoading(true);
      let filters = {};
      
      // For trash tab, include trash files
      if (activeTab === 'trash') {
        filters.status = 'trash';
      } else {
        // For all other tabs, exclude trash files
        filters.excludeTrash = true;
      }
      
      const response = await fileService.getFiles(user?.id, filters);
      if (response.success) {
        setFiles(response.data);
      }
    } catch (error) {
      console.error('Error loading files:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredFiles = () => {
    const baseFiles = searchQuery.trim() ? searchResults : files;
    
    // Status-based filtering
    if (activeTab === 'recent') {
      return baseFiles.filter(file => file.status === 'recent');
    }
    if (activeTab === 'starred') {
      return baseFiles.filter(file => file.status === 'starred');
    }
    if (activeTab === 'trash') {
      return baseFiles.filter(file => file.status === 'trash');
    }
    
    if (activeTab === 'all') return baseFiles;
    
    return baseFiles.filter(file => {
      switch (activeTab) {
        case 'documents':
          return ['pdf', 'doc', 'docx'].includes(file.file_type);
        case 'images':
          return file.file_type === 'image';
        case 'audio':
          return file.file_type === 'audio';
        case 'video':
          return file.file_type === 'video';
        case 'slides':
          return file.file_type === 'slide';
        default:
          return true;
      }
    });
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    try {
      setIsSearching(true);
      // Use AI search for natural language queries
      const response = await searchService.aiSearch(searchQuery);
      if (response.success) {
        setSearchResults(response.data);
      }
    } catch (error) {
      console.error('Error searching files:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleFileUpload = async (fileData) => {
    try {
      const response = await fileService.uploadFile(fileData);
      if (response.success) {
        setFiles(prev => [response.data, ...prev]);
        return response;
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  };

  // Mock Data
  const smartCollections = [
    { id: 1, title: 'Q4 Financials', count: 12, color: 'emerald' },
    { id: 2, title: 'Marketing Assets', count: 128, color: 'blue' },
    { id: 3, title: 'Legal Contracts', count: 8, color: 'amber' },
  ];

  const displayFiles = getFilteredFiles();

  const handleUploadClick = () => {
    navigate('/upload');
  };

  const handleFileClick = (file) => {
    console.log('File clicked:', file);
    // Handle file preview/open
  };

  const handleFileMenu = async (file, action) => {
    console.log('File menu action:', action, file);
    
    try {
      let response;
      switch (action) {
        case 'star':
          response = await fileService.updateFileStatus(file.id, {
            status: file.status === 'starred' ? 'normal' : 'starred'
          });
          break;
        case 'recent':
          response = await fileService.updateFileStatus(file.id, {
            status: 'recent'
          });
          break;
        case 'trash':
          response = await fileService.updateFileStatus(file.id, {
            status: 'trash'
          });
          setFiles(prev => prev.filter(f => f.id !== file.id));
          setSearchResults(prev => prev.filter(f => f.id !== file.id));
          return;
        case 'restore':
          response = await fileService.updateFileStatus(file.id, {
            status: 'normal'
          });
          setFiles(prev => prev.filter(f => f.id !== file.id));
          setSearchResults(prev => prev.filter(f => f.id !== file.id));
          return;
        case 'delete':
          await fileService.deleteFile(file.id);
          setFiles(prev => prev.filter(f => f.id !== file.id));
          setSearchResults(prev => prev.filter(f => f.id !== file.id));
          return;
        default:
          return;
      }
      
      if (response?.success) {
        setFiles(prev => prev.map(f => 
          f.id === file.id ? { ...f, status: response.data.status } : f
        ));
        setSearchResults(prev => prev.map(f => 
          f.id === file.id ? { ...f, status: response.data.status } : f
        ));
      }
    } catch (error) {
      console.error('Error updating file:', error);
    }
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
                <h2 className="section-header">
                  {activeTab === 'all' ? 'All Files' :
                   activeTab === 'documents' ? 'Documents' :
                   activeTab === 'images' ? 'Images' :
                   activeTab === 'audio' ? 'Audio Files' :
                   activeTab === 'video' ? 'Videos' :
                   activeTab === 'slides' ? 'Presentations' :
                   activeTab === 'recent' ? 'Recent Files' :
                   activeTab === 'starred' ? 'Starred Files' :
                   activeTab === 'trash' ? 'Trash' :
                   'Course Materials'}
                </h2>
                <button className="filter-btn">
                  <Filter size={14} />
                  Filter
                </button>
              </div>

              {viewMode === 'grid' ? (
                <div className="files-grid">
                  {loading ? (
                    <div className="loading-message">Loading files...</div>
                  ) : displayFiles.length > 0 ? (
                    <>
                      {displayFiles.map((file) => (
                        <FileCard 
                          key={file.id} 
                          file={{
                            ...file,
                            name: file.file_name,
                            type: file.file_type
                          }} 
                          onFileClick={handleFileClick}
                          onMenuClick={handleFileMenu}
                        />
                      ))}
                      {/* Upload Card - Hide for recent, starred, trash */}
                      {!['recent', 'starred', 'trash'].includes(activeTab) && (
                        <div className="upload-card" onClick={handleUploadClick}>
                           <Cloud size={24} className="icon" />
                           <span>Upload Notes</span>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="upload-card" onClick={handleUploadClick}>
                       <Cloud size={24} className="icon" />
                       <span>Upload Notes</span>
                    </div>
                  )}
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
                      {loading ? (
                        <tr><td colSpan="5">Loading files...</td></tr>
                      ) : displayFiles.length > 0 ? (
                        displayFiles.map((file) => (
                          <tr key={file.id} onClick={() => handleFileClick(file)}>
                            <td>
                              <div className="file-name-cell">
                                <FileIcon type={file.file_type} />
                                {file.file_name}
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
                        ))
                      ) : (
                        <tr><td colSpan="5">{searchQuery ? `No results found for "${searchQuery}"` : 'No files uploaded yet'}</td></tr>
                      )}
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