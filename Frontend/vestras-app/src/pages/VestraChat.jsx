import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/VestraChat.css';
import { Send, Sparkles, FileText, Image, Video } from 'lucide-react';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';

const VestraChat = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('chat');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: 'Hello! I\'m Vestra, your AI study assistant. I can help you analyze your documents, answer questions about your files, and assist with your studies. What would you like to know?',
      timestamp: new Date()
    }
  ]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        type: 'ai',
        content: 'I understand your question. Let me analyze your files and provide you with relevant information...',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleUploadClick = () => {
    navigate('/upload');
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

      <main className="main-content">
        <Header 
          onMenuClick={() => setIsSidebarOpen(true)}
          onUploadClick={handleUploadClick}
        />

        <div className="chat-container">
          <div className="chat-header">
            <div className="chat-title">
              <Sparkles size={24} />
              <h1>Vestra Chat</h1>
            </div>
            <p>Your AI-powered study assistant</p>
          </div>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`message ${msg.type}`}>
                <div className="message-content">
                  {msg.type === 'ai' && <Sparkles size={16} className="ai-icon" />}
                  <p>{msg.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="chat-input">
            <div className="input-container">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask me anything about your files..."
              />
              <button onClick={handleSendMessage} className="send-btn">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VestraChat;