import React, { useState, useCallback } from 'react';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';
import { Upload as UploadIcon, X, FileText, Image, Video, Music, Trash2 } from 'lucide-react';
import '../styles/Upload.css';

const Upload = ({ user, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [files, setFiles] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);

  const supportedFormats = {
    images: ['JPG', 'PNG', 'WebP', 'GIF'],
    videos: ['MP4', 'MOV', 'AVI'],
    documents: ['PDF', 'DOCX', 'PPTX'],
    audio: ['MP3', 'WAV', 'M4A']
  };

  const getFileType = (file) => {
    const extension = file.name.split('.').pop().toUpperCase();
    if (supportedFormats.images.includes(extension)) return 'image';
    if (supportedFormats.videos.includes(extension)) return 'video';
    if (supportedFormats.documents.includes(extension)) return 'document';
    if (supportedFormats.audio.includes(extension)) return 'audio';
    return 'other';
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  }, []);

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    addFiles(selectedFiles);
  };

  const addFiles = (newFiles) => {
    const processedFiles = newFiles.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      size: formatFileSize(file.size),
      type: getFileType(file),
      progress: 0,
      status: 'pending', // pending, uploading, completed, error
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null
    }));
    
    setFiles(prev => [...prev, ...processedFiles]);
  };

  const removeFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const clearAllFiles = () => {
    setFiles([]);
  };

  const simulateUpload = async (fileItem) => {
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          resolve();
        }
        setFiles(prev => prev.map(f => 
          f.id === fileItem.id 
            ? { ...f, progress: Math.round(progress), status: progress === 100 ? 'completed' : 'uploading' }
            : f
        ));
      }, 200);
    });
  };

  const startUpload = async () => {
    setUploading(true);
    
    for (const fileItem of files) {
      if (fileItem.status === 'pending') {
        setFiles(prev => prev.map(f => 
          f.id === fileItem.id ? { ...f, status: 'uploading' } : f
        ));
        
        try {
          await simulateUpload(fileItem);
        } catch (error) {
          setFiles(prev => prev.map(f => 
            f.id === fileItem.id ? { ...f, status: 'error' } : f
          ));
        }
      }
    }
    
    setUploading(false);
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'image': return <Image size={20} className="file-icon" />;
      case 'video': return <Video size={20} className="file-icon" />;
      case 'audio': return <Music size={20} className="file-icon" />;
      case 'document': return <FileText size={20} className="file-icon" />;
      default: return <FileText size={20} className="file-icon" />;
    }
  };

  const totalFiles = files.length;
  const completedFiles = files.filter(f => f.status === 'completed').length;
  const totalSize = files.reduce((acc, f) => acc + f.file.size, 0);

  return (
    <div className="app-container">
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTab="upload"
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
          <div className="upload-container">
            <div className="upload-header">
              <h1 className="upload-title">Upload Files</h1>
              <p className="upload-subtitle">Drag and drop files or click to browse</p>
            </div>

            {/* Drop Zone */}
            <div 
              className={`drop-zone ${dragOver ? 'drag-over' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById('file-input').click()}
            >
              <div className="drop-zone-content">
                <UploadIcon className="drop-zone-icon" />
                <div className="drop-zone-text">Drop files here or click to browse</div>
                <div className="drop-zone-subtext">Maximum file size: 100MB per file</div>
                <button className="upload-btn">Choose Files</button>
              </div>
              <input
                id="file-input"
                type="file"
                multiple
                className="file-input"
                onChange={handleFileSelect}
                accept=".jpg,.jpeg,.png,.webp,.gif,.mp4,.mov,.avi,.pdf,.docx,.pptx,.mp3,.wav,.m4a"
              />
            </div>

            {/* File List */}
            {files.length > 0 && (
              <div className="file-list">
                <div className="file-list-header">
                  <h3 className="file-list-title">Files ({files.length})</h3>
                  <button className="clear-all-btn" onClick={clearAllFiles}>
                    Clear All
                  </button>
                </div>

                {files.map(fileItem => (
                  <div key={fileItem.id} className="file-item">
                    <div className="file-preview">
                      {fileItem.preview ? (
                        <img src={fileItem.preview} alt={fileItem.name} />
                      ) : (
                        getFileIcon(fileItem.type)
                      )}
                    </div>

                    <div className="file-info">
                      <div className="file-name">{fileItem.name}</div>
                      <div className="file-details">
                        {fileItem.size} • {fileItem.type}
                      </div>
                    </div>

                    {fileItem.status !== 'pending' && (
                      <div className="file-progress">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${fileItem.progress}%` }}
                          />
                        </div>
                        <div className="progress-text">
                          {fileItem.status === 'completed' ? 'Completed' : 
                           fileItem.status === 'error' ? 'Error' : 
                           `${fileItem.progress}%`}
                        </div>
                      </div>
                    )}

                    <div className="file-actions">
                      <button 
                        className="action-btn remove"
                        onClick={() => removeFile(fileItem.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Upload Actions */}
                <div className="upload-actions">
                  <div className="upload-stats">
                    {completedFiles}/{totalFiles} files • {formatFileSize(totalSize)} total
                  </div>
                  <div className="upload-controls">
                    <button className="cancel-btn" onClick={clearAllFiles}>
                      Cancel
                    </button>
                    <button 
                      className="start-upload-btn"
                      onClick={startUpload}
                      disabled={uploading || files.every(f => f.status === 'completed')}
                    >
                      {uploading ? 'Uploading...' : 'Start Upload'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Supported Formats */}
            <div className="supported-formats">
              <div className="formats-title">Supported Formats</div>
              <div className="formats-list">
                {Object.entries(supportedFormats).map(([category, formats]) => 
                  formats.map(format => (
                    <span key={format} className="format-tag">{format}</span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Upload;