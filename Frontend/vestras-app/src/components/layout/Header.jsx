import React from 'react';
import { Search, Menu, Plus } from 'lucide-react';
import '../../styles/Header.css';

const Header = ({ 
  searchQuery, 
  setSearchQuery, 
  onMenuClick, 
  onUploadClick,
  showMobileMenu = true 
}) => {
  return (
    <header className="main-header">
      {showMobileMenu && (
        <div className="mobile-header">
          <button onClick={onMenuClick} className="icon-btn menu-btn">
            <Menu size={24} />
          </button>
          <span className="mobile-brand">VestraS</span>
        </div>
      )}

      {/* Search Bar */}
      <div className="search-container">
        <div className="search-icon">
          <Search size={16} />
        </div>
        <input 
          type="text" 
          placeholder="Find lecture notes, definitions, or ask AI..." 
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="search-shortcut">⌘K</div>
      </div>

      {/* Header Actions */}
      <div className="header-actions">
         <button className="icon-btn search-btn" aria-label="Search">
            <Search size={20} />
         </button>

         <button className="upload-btn" onClick={onUploadClick}>
          <Plus size={16} />
          <span className="upload-text">New Upload</span>
        </button>
      </div>
    </header>
  );
};

export default Header;