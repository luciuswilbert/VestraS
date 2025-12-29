import React from 'react';
import '../../styles/FileCard.css';
import { 
  Image as ImageIcon, 
  FileText, 
  MoreVertical, 
  LayoutGrid,
  Video
} from 'lucide-react';

const FileCard = ({ file, onFileClick, onMenuClick }) => {
  return (
    <div className="file-card" onClick={() => onFileClick?.(file)}>
      {/* Preview/Icon Area */}
      <div style={{ height: '140px', width: '100%' }} className="file-preview">
        {file.preview ? (
          <img src={file.preview} alt={file.name} />
        ) : (
          <div className="file-icon-container">
             <FileIcon type={file.type} />
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="file-content">
        <div className="file-header">
          <h3 className="file-name" title={file.name}>
            {file.name}
          </h3>
          <button 
            className="file-menu"
            onClick={(e) => {
              e.stopPropagation();
              onMenuClick?.(file);
            }}
          >
            <MoreVertical size={14} />
          </button>
        </div>
        
        <p className="file-size">{file.size}</p>

        {/* Tags */}
        <div className="file-tags">
          {file.tags?.slice(0, 2).map((tag, i) => (
            <span key={i} className="file-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const FileIcon = ({ type }) => {
  const iconClass = `file-icon ${type || 'default'}`;
  
  switch(type) {
    case 'pdf': return <FileText size={18} className={iconClass} />;
    case 'image': return <ImageIcon size={18} className={iconClass} />;
    case 'slide': return <LayoutGrid size={18} className={iconClass} />;
    case 'video': return <Video size={18} className={iconClass} />;
    default: return <FileText size={18} className={iconClass} />;
  }
};

export { FileCard, FileIcon };