import React, { useState } from 'react';
import { 
  Search, 
  Cpu, 
  Folder,
  FolderOpen, 
  MessageSquare, 
  Settings, 
  Image as ImageIcon, 
  FileText, 
  MoreVertical, 
  Sparkles,
  Zap,
  Clock,
  Cloud,
  Menu,
  X,
  ChevronRight,
  HardDrive,
  Star,
  Trash2,
  Users,
  Plus,
  Filter,
  LayoutGrid,
  List as ListIcon,
  Video,
  Music,
  Presentation,
  File
} from 'lucide-react';

const AiVaultDashboard = () => {
  const [activeTab, setActiveTab] = useState('documents');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  // Mock Data - Restored to General File Types
  const smartCollections = [
    { id: 1, title: 'Q4 Financials', count: 12, color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    { id: 2, title: 'Marketing Assets', count: 128, color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    { id: 3, title: 'Legal Contracts', count: 8, color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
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
      owner: 'Lucius'
    },
    { 
      id: 3, 
      name: 'Final_Thesis_Draft_v3.docx', 
      size: '840 KB',
      type: 'doc', 
      tags: ['Research', 'Urgent'],
      date: 'Modified yesterday',
      owner: 'Lucius'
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
      owner: 'Lucius'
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

  return (
    <div className="flex h-screen bg-black text-zinc-300 font-sans overflow-hidden selection:bg-indigo-500/30">
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Zinc Gray */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-72 
        bg-zinc-900 border-r border-zinc-800 flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Header - No Logo, Just Text */}
        <div className="h-16 flex items-center px-6 border-b border-zinc-800">
          <span className="text-xl font-bold text-zinc-100 tracking-tight">
            VestraS
          </span>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden ml-auto text-zinc-400">
            <X size={20} />
          </button>
        </div>

        {/* Navigation - File Type Focused */}
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8 scrollbar-thin scrollbar-thumb-zinc-700">
          
          {/* File Types Group */}
          <div className="space-y-1">
            <NavHeader>Library</NavHeader>
            <NavItem icon={<HardDrive size={18} />} label="All Files" active={activeTab === 'all'} onClick={() => setActiveTab('all')} />
            <NavItem icon={<FileText size={18} />} label="Documents" active={activeTab === 'documents'} onClick={() => setActiveTab('documents')} />
            <NavItem icon={<ImageIcon size={18} />} label="Images" active={activeTab === 'images'} onClick={() => setActiveTab('images')} />
            <NavItem icon={<Music size={18} />} label="Audio" active={activeTab === 'audio'} onClick={() => setActiveTab('audio')} />
            <NavItem icon={<Video size={18} />} label="Video" active={activeTab === 'video'} onClick={() => setActiveTab('video')} />
            <NavItem icon={<Presentation size={18} />} label="Slides" active={activeTab === 'slides'} onClick={() => setActiveTab('slides')} />
          </div>

          {/* Utility Group */}
          <div className="space-y-1">
            <NavHeader>Organize</NavHeader>
            <NavItem icon={<Clock size={18} />} label="Recent" />
            <NavItem icon={<Star size={18} />} label="Starred" />
            <NavItem icon={<Trash2 size={18} />} label="Trash" />
          </div>

          {/* AI Group */}
          <div className="space-y-1">
            <NavHeader>Intelligence</NavHeader>
            <NavItem icon={<Sparkles size={18} />} label="Vestra Chat" hasIndicator />
            <NavItem icon={<FolderOpen size={18} />} label="Smart Collections" />
          </div>

          {/* Storage Meter */}
          <div className="mt-8 p-4 bg-zinc-950/50 rounded-xl border border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-zinc-400">Storage</span>
              <span className="text-xs font-medium text-zinc-300">4.2 GB</span>
            </div>
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full rounded-full w-[25%]"></div>
            </div>
            <p className="text-[10px] text-zinc-500 mt-2">Student Plan (20 GB Limit)</p>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-zinc-800 bg-zinc-900">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 cursor-pointer transition-colors group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-zinc-600 to-zinc-500 flex items-center justify-center text-sm text-white font-medium border border-zinc-600">
              LU
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-zinc-200 truncate group-hover:text-white">Lucius</p>
              <p className="text-xs text-zinc-500 truncate">Student Workspace</p>
            </div>
            <Settings size={16} className="text-zinc-500 group-hover:text-zinc-300" />
          </div>
        </div>
      </aside>

      {/* Main Content Area - Pure Black */}
      <main className="flex-1 flex flex-col min-w-0 bg-black">
        
        {/* Top Navigation Bar - Zinc Gray */}
        <header className="h-16 flex items-center justify-between px-4 lg:px-8 border-b border-zinc-800 bg-zinc-900/90 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4 lg:hidden">
            <button onClick={() => setIsSidebarOpen(true)} className="text-zinc-400 hover:text-white">
              <Menu size={24} />
            </button>
            <span className="font-semibold text-zinc-100">VestraS</span>
          </div>

          {/* Search Bar - Central */}
          <div className="hidden lg:flex flex-1 max-w-2xl mx-auto">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-zinc-500 group-focus-within:text-indigo-400 transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="Find lecture notes, definitions, or ask AI..." 
                className="block w-full pl-10 pr-3 py-2 border border-zinc-700 rounded-lg leading-5 bg-zinc-950 text-zinc-300 placeholder-zinc-500 focus:outline-none focus:bg-zinc-950 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-xs text-zinc-600 border border-zinc-700 rounded px-1.5 py-0.5">⌘K</span>
              </div>
            </div>
          </div>

          {/* Header Actions - Added Search Icon Button */}
          <div className="flex items-center gap-3 lg:gap-4 ml-4">
             {/* New Search Icon Button */}
             <button className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors" aria-label="Search">
                <Search size={20} />
             </button>

             <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
              <Plus size={16} />
              <span className="hidden sm:inline">New Upload</span>
            </button>
          </div>
        </header>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-black">
          <div className="max-w-7xl mx-auto space-y-8">

            {/* Welcome / Context */}
            <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center gap-4">
              <div>
                <h1 className="text-2xl font-semibold text-white">Welcome back, Lucius</h1>
                <p className="text-zinc-500 text-sm mt-1">Ready to continue your studies?</p>
              </div>
              <div className="flex items-center gap-2 bg-zinc-900 p-1 rounded-lg border border-zinc-800">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
                >
                  <LayoutGrid size={16} />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
                >
                  <ListIcon size={16} />
                </button>
              </div>
            </div>

            {/* Smart Collections (Education Focused) */}
            <section>
              <h2 className="text-sm font-semibold text-zinc-400 mb-4 uppercase tracking-wider">Recommended Materials</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {smartCollections.map((col) => (
                  <div key={col.id} className="group p-5 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-zinc-600 transition-all cursor-pointer">
                    <div className="flex justify-between items-start mb-3">
                      <div className={`p-2 rounded-lg ${col.color} border`}>
                        <Folder size={20} />
                      </div>
                      <MoreVertical size={16} className="text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="font-medium text-zinc-200 mb-1">{col.title}</h3>
                    <p className="text-xs text-zinc-500">{col.count} items • AI Curated</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Files List */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Course Materials</h2>
                <button className="flex items-center gap-1 text-xs text-zinc-500 hover:text-indigo-400 transition-colors">
                  <Filter size={14} />
                  Filter
                </button>
              </div>

              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {files.map((file) => (
                    <FileCard 
                      key={file.id} 
                      file={file} 
                      onFileClick={(file) => console.log('File clicked:', file)}
                      onMenuClick={(file) => console.log('File menu clicked:', file)}
                    />
                  ))}
                  {/* Empty State / Upload Card */}
                  <div className="border border-dashed border-zinc-800 rounded-xl flex flex-col items-center justify-center min-h-[160px] text-zinc-500 hover:text-indigo-400 hover:border-indigo-500/50 hover:bg-zinc-900/30 transition-all cursor-pointer">
                     <Cloud size={24} className="mb-2" />
                     <span className="text-sm font-medium">Upload Notes</span>
                  </div>
                </div>
              ) : (
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-sm text-zinc-400">
                    <thead className="bg-zinc-900 border-b border-zinc-800 font-medium text-zinc-300">
                      <tr>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Source</th>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3">Size</th>
                        <th className="px-4 py-3 w-10"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800">
                      {files.map((file) => (
                        <tr key={file.id} className="hover:bg-zinc-800/50 transition-colors group">
                          <td className="px-4 py-3 flex items-center gap-3 text-zinc-200">
                            <FileIcon type={file.type} />
                            {file.name}
                          </td>
                          <td className="px-4 py-3">{file.owner}</td>
                          <td className="px-4 py-3">{file.date}</td>
                          <td className="px-4 py-3">{file.size}</td>
                          <td className="px-4 py-3">
                            <button className="text-zinc-500 hover:text-white opacity-0 group-hover:opacity-100">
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

// --- Sub Components ---

const NavHeader = ({ children }) => (
  <h3 className="px-3 mb-2 mt-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
    {children}
  </h3>
);

const NavItem = ({ icon, label, active, onClick, hasIndicator }) => (
  <button 
    onClick={onClick}
    className={`
      w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group
      ${active 
        ? 'bg-indigo-500/10 text-indigo-400' 
        : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'}
    `}
  >
    <span className={active ? 'text-indigo-400' : 'text-zinc-500 group-hover:text-zinc-300'}>{icon}</span>
    <span className="flex-1 text-left">{label}</span>
    {hasIndicator && (
      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]"></span>
    )}
  </button>
);

const LabelItem = ({ color, label }) => (
  <button className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-sm text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30 transition-colors">
    <div className={`w-2 h-2 rounded-full ${color}`} />
    {label}
  </button>
);

const FileIcon = ({ type }) => {
  switch(type) {
    case 'pdf': return <FileText size={18} className="text-red-400" />;
    case 'image': return <ImageIcon size={18} className="text-purple-400" />;
    case 'slide': return <LayoutGrid size={18} className="text-orange-400" />;
    case 'video': return <FileText size={18} className="text-pink-400" />;
    default: return <FileText size={18} className="text-blue-400" />;
  }
};

const FileCard = ({ file, onFileClick, onMenuClick }) => (
  <div className="group relative bg-zinc-900 rounded-xl border border-zinc-800 hover:border-indigo-500/30 overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-200 cursor-pointer" onClick={() => onFileClick?.(file)}>
    {/* Preview/Icon Area */}
    <div className="h-32 w-full bg-black relative flex items-center justify-center overflow-hidden border-b border-zinc-800/50">
      {file.preview ? (
        <img src={file.preview} alt={file.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
      ) : (
        <div className="transform group-hover:scale-110 transition-transform duration-300">
           <div className="p-4 rounded-full bg-zinc-800/50">
             <FileIcon type={file.type} />
           </div>
        </div>
      )}
    </div>

    {/* Content Area */}
    <div className="p-3">
      <div className="flex justify-between items-start mb-1">
        <h3 className="text-sm font-medium text-zinc-200 truncate pr-2 flex-1" title={file.name}>
          {file.name}
        </h3>
        <button 
          className="text-zinc-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation();
            onMenuClick?.(file);
          }}
        >
          <MoreVertical size={14} />
        </button>
      </div>
      
      <p className="text-xs text-zinc-500 mb-2">{file.size}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1">
        {file.tags?.slice(0, 2).map((tag, i) => (
          <span 
            key={i} 
            className="text-[10px] px-1.5 py-0.5 rounded border bg-zinc-800 border-zinc-700 text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default AiVaultDashboard;