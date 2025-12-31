import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/Sidebar.css';
import { 
  Folder,
  FolderOpen, 
  Settings, 
  Image as ImageIcon, 
  FileText, 
  Sparkles,
  Clock,
  X,
  HardDrive,
  Star,
  Trash2,
  Video,
  Music,
  Presentation
} from 'lucide-react';

const Sidebar = ({ 
  isOpen, 
  onClose, 
  activeTab, 
  setActiveTab, 
  user,
  onLogout 
}) => {
  const navigate = useNavigate();

  const handleNavigation = (tab, path) => {
    setActiveTab(tab);
    navigate(path);
    onClose(); // Close sidebar on mobile after navigation
  };
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="mobile-overlay"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand Header */}
        <div className="sidebar-header">
          <span className="brand-title">VestraS</span>
          <button onClick={onClose} className="icon-btn close-btn">
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="sidebar-nav">
          
          {/* File Types Group */}
          <div className="nav-section">
            <div className="nav-header">Library</div>
            <NavItem icon={<HardDrive size={18} />} label="All Files" active={activeTab === 'all'} onClick={() => handleNavigation('all', '/dashboard')} />
            <NavItem icon={<FileText size={18} />} label="Documents" active={activeTab === 'documents'} onClick={() => handleNavigation('documents', '/dashboard')} />
            <NavItem icon={<ImageIcon size={18} />} label="Images" active={activeTab === 'images'} onClick={() => handleNavigation('images', '/dashboard')} />
            <NavItem icon={<Music size={18} />} label="Audio" active={activeTab === 'audio'} onClick={() => handleNavigation('audio', '/dashboard')} />
            <NavItem icon={<Video size={18} />} label="Video" active={activeTab === 'video'} onClick={() => handleNavigation('video', '/dashboard')} />
            <NavItem icon={<Presentation size={18} />} label="Slides" active={activeTab === 'slides'} onClick={() => handleNavigation('slides', '/dashboard')} />
          </div>

          {/* Utility Group */}
          <div className="nav-section">
            <div className="nav-header">Organize</div>
            <NavItem icon={<Clock size={18} />} label="Recent" active={activeTab === 'recent'} onClick={() => handleNavigation('recent', '/dashboard')} />
            <NavItem icon={<Star size={18} />} label="Starred" active={activeTab === 'starred'} onClick={() => handleNavigation('starred', '/dashboard')} />
            <NavItem icon={<Trash2 size={18} />} label="Trash" active={activeTab === 'trash'} onClick={() => handleNavigation('trash', '/dashboard')} />
          </div>

          {/* AI Group */}
          <div className="nav-section">
            <div className="nav-header">Intelligence</div>
            <NavItem icon={<Sparkles size={18} />} label="Vestra Chat" hasIndicator active={activeTab === 'chat'} onClick={() => handleNavigation('chat', '/chat')} />
            <NavItem icon={<FolderOpen size={18} />} label="Smart Collections" active={activeTab === 'smart-collections'} onClick={() => handleNavigation('smart-collections', '/smart-collections')} />
          </div>

          {/* Storage Meter */}
          <div className="storage-meter">
            <div className="storage-header">
              <span className="storage-label">Storage</span>
              <span className="storage-amount">4.2 GB</span>
            </div>
            <div className="storage-bar">
              <div className="storage-progress"></div>
            </div>
            <p className="storage-plan">Student Plan (20 GB Limit)</p>
          </div>
        </div>

        {/* User Profile */}
        <div className="user-profile">
          <div className="user-info" onClick={onLogout}>
            <div className="user-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="user-details">
              <p className="user-name">{user?.name || 'User'}</p>
              <p className="user-role">Student Workspace</p>
            </div>
            <Settings size={16} />
          </div>
        </div>
      </aside>
    </>
  );
};

// Sub Component
const NavItem = ({ icon, label, active, onClick, hasIndicator }) => (
  <button 
    onClick={onClick}
    className={`nav-item ${active ? 'active' : ''}`}
  >
    <span className="icon">{icon}</span>
    <span>{label}</span>
    {hasIndicator && <span className="indicator"></span>}
  </button>
);

export default Sidebar;