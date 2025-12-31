// API Service for VestraS
import mockFilesData from '../data/mockFiles.json';

const API_BASE_URL = 'http://localhost:3001/api';

// Mock file data - load from JSON and make it mutable
let mockFiles = [...mockFilesData];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// File API Service
export const fileService = {
  // Get all files
  async getFiles(userId, filters = {}) {
    await delay(500);
    
    let filteredFiles = mockFiles;
    
    // Filter by status if specified
    if (filters.status) {
      filteredFiles = mockFiles.filter(file => file.status === filters.status);
    } else if (filters.excludeTrash) {
      // Exclude trash files for normal tabs
      filteredFiles = mockFiles.filter(file => file.status !== 'trash');
    }
    
    return {
      success: true,
      data: filteredFiles,
      total: filteredFiles.length
    };
  },

  // Upload file
  async uploadFile(fileData) {
    await delay(1500); // Simulate upload time
    
    const newFile = {
      id: Date.now().toString(),
      file_url: `https://vertrasstorage.blob.core.windows.net/vertras/Ken/${fileData.type}s/${fileData.name}`,
      file_name: fileData.name,
      file_type: fileData.type,
      size: fileData.size,
      tags: fileData.tags || [],
      date: 'Modified just now',
      owner: 'Ken',
      content: `AI-generated content description for ${fileData.name}...`,
      preview: fileData.preview || null,
      status: 'normal'
    };

    mockFiles.unshift(newFile);
    
    return {
      success: true,
      data: newFile,
      message: 'File uploaded successfully'
    };
  },

  // Search files
  async searchFiles(query, filters = {}) {
    await delay(800);
    
    const searchResults = mockFiles.filter(file => {
      const matchesQuery = query ? (
        file.file_name.toLowerCase().includes(query.toLowerCase()) ||
        file.content.toLowerCase().includes(query.toLowerCase()) ||
        file.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      ) : true;

      const matchesType = filters.type ? file.file_type === filters.type : true;
      
      return matchesQuery && matchesType;
    });

    // Add accuracy scores for search results
    const resultsWithScores = searchResults.map(file => ({
      ...file,
      accuracy_score: Math.random() * 0.3 + 0.7 // Random score between 0.7-1.0
    }));

    return {
      success: true,
      data: resultsWithScores,
      query,
      total: resultsWithScores.length,
      message: `Found ${resultsWithScores.length} results for "${query}"`
    };
  },

  // Delete file
  async deleteFile(fileId) {
    await delay(300);
    
    const index = mockFiles.findIndex(file => file.id === fileId);
    if (index > -1) {
      const deletedFile = mockFiles.splice(index, 1)[0];
      return {
        success: true,
        data: deletedFile,
        message: 'File deleted successfully'
      };
    }
    
    return {
      success: false,
      message: 'File not found'
    };
  },

  // Update file status (star, trash, recent)
  async updateFileStatus(fileId, statusUpdate) {
    await delay(300);
    
    const file = mockFiles.find(f => f.id === fileId);
    if (file) {
      file.status = statusUpdate.status;
      return {
        success: true,
        data: file,
        message: `File ${statusUpdate.status === 'starred' ? 'starred' : statusUpdate.status === 'trash' ? 'moved to trash' : 'updated'} successfully`
      };
    }
    
    return {
      success: false,
      message: 'File not found'
    };
  }
};

// Search API Service
export const searchService = {
  // AI-powered search with natural language
  async aiSearch(query, options = {}) {
    await delay(1200); // Simulate AI processing time
    
    // Mock AI search logic
    const aiResults = mockFiles.filter(file => {
      // Simulate AI understanding of natural language queries
      const queryLower = query.toLowerCase();
      
      if (queryLower.includes('chart') || queryLower.includes('diagram')) {
        return file.content.includes('diagram') || file.content.includes('chart');
      }
      
      if (queryLower.includes('presentation') || queryLower.includes('slide')) {
        return file.file_type === 'slide' || file.content.includes('presentation');
      }
      
      if (queryLower.includes('algorithm') || queryLower.includes('cs')) {
        return file.content.includes('algorithm') || file.tags.includes('CS101');
      }
      
      // Default search
      return file.file_name.toLowerCase().includes(queryLower) ||
             file.content.toLowerCase().includes(queryLower);
    });

    // Add AI confidence scores
    const aiResultsWithScores = aiResults.map(file => ({
      ...file,
      ai_confidence: Math.random() * 0.2 + 0.8, // 0.8-1.0 confidence
      relevance_score: Math.random() * 0.3 + 0.7,
      match_reason: `Matched based on content analysis and semantic understanding`
    }));

    return {
      success: true,
      data: aiResultsWithScores,
      query,
      ai_processed: true,
      total: aiResultsWithScores.length,
      processing_time: '1.2s',
      message: `AI found ${aiResultsWithScores.length} relevant results`
    };
  },

  // Timeline-based search
  async timelineSearch(timeRange, userId) {
    await delay(600);
    
    const now = new Date();
    const filteredFiles = mockFiles.filter(file => {
      // Mock timeline filtering
      if (timeRange === 'today') return file.date.includes('hrs ago');
      if (timeRange === 'week') return file.date.includes('days ago') || file.date.includes('hrs ago');
      if (timeRange === 'month') return !file.date.includes('week ago');
      return true;
    });

    return {
      success: true,
      data: filteredFiles,
      timeRange,
      total: filteredFiles.length
    };
  }
};

export default { fileService, searchService };