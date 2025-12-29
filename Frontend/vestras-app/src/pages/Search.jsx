import React, { useState } from 'react';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';

const Search = ({ user, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="app-container">
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTab="search"
        setActiveTab={() => {}}
        user={user}
        onLogout={onLogout}
      />

      <main className="main-content">
        <Header 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onMenuClick={() => setIsSidebarOpen(true)}
          onUploadClick={() => {}}
        />

        <div className="content-area">
          <div className="content-container">
            <h1>Search</h1>
            <p>Search functionality will be implemented here</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Search;