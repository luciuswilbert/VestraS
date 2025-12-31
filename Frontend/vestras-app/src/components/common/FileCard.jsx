import React, { useState, useRef, useEffect } from 'react';
import '../../styles/FileCard.css';
import { 
  Image as ImageIcon, 
  FileText, 
  MoreVertical, 
  LayoutGrid,
  Video,
  Star,
  Trash2,
  Clock,
  RotateCcw,
  XCircle
} from 'lucide-react';
import { fileService } from '../../services/api';

const FileCard = ({ file, onFileClick, onMenuClick }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const menuRef = useRef(null);
  const confirmRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
      if (confirmRef.current && !confirmRef.current.contains(event.target)) {
        setShowConfirm(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuAction = (action) => {
    if (action === 'trash' || action === 'delete') {
      setShowMenu(false);
      setShowConfirm(action);
      return;
    }
    onMenuClick?.(file, action);
    setShowMenu(false);
  };

  const handleConfirmAction = async () => {
    try {
      if (showConfirm === 'trash') {
        await fileService.updateFileStatus(file.id, { status: 'trash' });
        onMenuClick?.(file, 'trash');
      } else if (showConfirm === 'delete') {
        await fileService.deleteFile(file.id);
        onMenuClick?.(file, 'delete');
      }
    } catch (error) {
      console.error('Error updating file status:', error);
    }
    setShowConfirm(false);
  };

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
          <div className="file-menu-container" ref={menuRef}>
            <button 
              className="file-menu"
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
            >
              <MoreVertical size={14} />
            </button>
            {showMenu && (
              <div className="file-menu-dropdown">
                {file.status === 'trash' ? (
                  <>
                    <button onClick={(e) => { e.stopPropagation(); handleMenuAction('restore'); }}>
                      <RotateCcw size={14} />
                      Restore
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); handleMenuAction('delete'); }}>
                      <XCircle size={14} />
                      Delete Permanently
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={(e) => { e.stopPropagation(); handleMenuAction('star'); }}>
                      <Star size={14} />
                      {file.status === 'starred' ? 'Unstar' : 'Star'}
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); handleMenuAction('recent'); }}>
                      <Clock size={14} />
                      Mark as Recent
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); handleMenuAction('trash'); }}>
                      <Trash2 size={14} />
                      Move to Trash
                    </button>
                  </>
                )}
              </div>
            )}
            {showConfirm && (
              <div className="confirm-popup" ref={confirmRef}>
                <p>{showConfirm === 'delete' ? 'Delete permanently?' : 'Move to trash?'}</p>
                <div className="confirm-buttons">
                  <button onClick={(e) => { e.stopPropagation(); handleConfirmAction(); }} className="confirm-yes">Yes</button>
                  <button onClick={(e) => { e.stopPropagation(); setShowConfirm(false); }} className="confirm-no">No</button>
                </div>
              </div>
            )}
          </div>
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