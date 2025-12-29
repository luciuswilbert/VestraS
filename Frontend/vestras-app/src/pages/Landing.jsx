import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Landing.css';
import { 
  Search, 
  Upload, 
  Sparkles, 
  FileText, 
  Image, 
  Video, 
  Music,
  ArrowRight,
  Play,
  X,
  Shield,
  Zap,
  Users
} from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();
  const [showDemo, setShowDemo] = useState(false);

  const toggleDemo = () => {
    setShowDemo(!showDemo);
    // Scroll to demo video after it appears
    if (!showDemo) {
      setTimeout(() => {
        const demoElement = document.getElementById('demo-video-section');
        if (demoElement) {
          demoElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
          });
        }
      }, 100);
    }
  };

  const features = [
    {
      icon: <Upload size={24} />,
      title: "Smart Upload",
      description: "Drag & drop any file type. AI automatically categorizes and indexes your content."
    },
    {
      icon: <Search size={24} />,
      title: "Natural Search",
      description: "Find files using natural language. \"Show me charts from last week\" - it just works."
    },
    {
      icon: <Sparkles size={24} />,
      title: "AI-Powered",
      description: "Advanced AI understands your content, making everything searchable and organized."
    }
  ];

  const stats = [
    { icon: <Users size={20} />, number: "10K+", label: "Active Users" },
    { icon: <FileText size={20} />, number: "1M+", label: "Files Stored" },
    { icon: <Zap size={20} />, number: "99.9%", label: "Uptime" },
    { icon: <Shield size={20} />, number: "256-bit", label: "Encryption" }
  ];

  const fileTypes = [
    { icon: <FileText size={20} />, label: "Documents", color: "text-blue-400" },
    { icon: <Image size={20} />, label: "Images", color: "text-purple-400" },
    { icon: <Video size={20} />, label: "Videos", color: "text-red-400" },
    { icon: <Music size={20} />, label: "Audio", color: "text-green-400" }
  ];

  return (
    <div className="landing-container">
      {/* Header */}
      <header className="landing-header">
        <div className="landing-nav">
          <div className="brand-logo">
            <span className="brand-name">VestraS</span>
          </div>
          <div className="nav-actions">
            <button 
              className="nav-btn"
              onClick={() => navigate('/login')}
            >
              Sign In
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Your Smart Content
              <span className="gradient-text"> Storage Hub</span>
            </h1>
            <p className="hero-description">
              Upload, organize, and find your files instantly with AI-powered search. 
              No more digging through folders - just ask and find.
            </p>
            <div className="hero-actions">
              <button 
                className="cta-btn primary"
                onClick={() => navigate('/login')}
              >
                Get Started Free
                <ArrowRight size={20} />
              </button>
              <button 
                className="cta-btn secondary"
                onClick={toggleDemo}
              >
                <Play size={16} />
                {showDemo ? 'Hide Demo' : 'Watch Demo'}
              </button>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="demo-search">
              <div className="search-demo">
                <Search size={16} />
                <span>"Show me presentation slides from this month"</span>
              </div>
              <div className="file-types-demo">
                {fileTypes.map((type, i) => (
                  <div key={i} className="file-type-chip">
                    <span className={type.color}>{type.icon}</span>
                    <span>{type.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Demo Video Section */}
        {showDemo && (
          <div className="demo-video-section" id="demo-video-section">
            <div className="demo-video-container">
              <div className="demo-video-header">
                <h3>VestraS Demo - AI-Powered File Management</h3>
                <button 
                  className="demo-close-btn"
                  onClick={() => setShowDemo(false)}
                >
                  <X size={20} />
                </button>
              </div>
              <div className="demo-video-wrapper">
                <iframe
                  width="100%"
                  height="400"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title="VestraS Demo Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="demo-description">
                <p>See how VestraS transforms your file management experience with AI-powered search and smart organization.</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-content">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div key={i} className="stat-item">
                <div className="stat-icon">
                  {stat.icon}
                </div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-content">
          <h2 className="features-title">Why Choose VestraS?</h2>
          <div className="features-grid">
            {features.map((feature, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="info-section">
        <div className="info-content">
          <div className="info-grid">
            <div className="info-card">
              <h3>Enterprise Ready</h3>
              <p>Built for teams and organizations with advanced security, compliance, and collaboration features.</p>
              <ul>
                <li>SSO Integration</li>
                <li>Advanced Permissions</li>
                <li>Audit Logs</li>
                <li>API Access</li>
              </ul>
            </div>
            <div className="info-card">
              <h3>AI That Understands</h3>
              <p>Our advanced AI doesn't just store your files - it understands them, making search intuitive and powerful.</p>
              <ul>
                <li>OCR Text Recognition</li>
                <li>Image Content Analysis</li>
                <li>Audio Transcription</li>
                <li>Smart Categorization</li>
              </ul>
            </div>
            <div className="info-card">
              <h3>Always Available</h3>
              <p>Access your files anywhere, anytime with our cloud-first architecture and offline capabilities.</p>
              <ul>
                <li>99.9% Uptime SLA</li>
                <li>Global CDN</li>
                <li>Offline Access</li>
                <li>Mobile Apps</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to organize your digital life?</h2>
          <p className="cta-description">
            Join thousands of students and professionals who trust VestraS with their content.
          </p>
          <button 
            className="cta-btn primary large"
            onClick={() => navigate('/login')}
          >
            Start Your Free Account
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <span className="brand-name">VestraS</span>
              <p>Smart content storage for the modern world</p>
              <div className="footer-social">
                <span>Follow us for updates</span>
              </div>
            </div>
            
            <div className="footer-links-grid">
              <div className="footer-column">
                <h4>Product</h4>
                <ul>
                  <li><a href="#">Features</a></li>
                  <li><a href="#">Pricing</a></li>
                  <li><a href="#">API</a></li>
                  <li><a href="#">Integrations</a></li>
                </ul>
              </div>
              
              <div className="footer-column">
                <h4>Company</h4>
                <ul>
                  <li><a href="#">About</a></li>
                  <li><a href="#">Careers</a></li>
                  <li><a href="#">Blog</a></li>
                  <li><a href="#">Contact</a></li>
                </ul>
              </div>
              
              <div className="footer-column">
                <h4>Resources</h4>
                <ul>
                  <li><a href="#">Documentation</a></li>
                  <li><a href="#">Help Center</a></li>
                  <li><a href="#">Status</a></li>
                  <li><a href="#">Security</a></li>
                </ul>
              </div>
              
              <div className="footer-column">
                <h4>Legal</h4>
                <ul>
                  <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">Terms of Service</a></li>
                  <li><a href="#">Cookie Policy</a></li>
                  <li><a href="#">GDPR</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
            <div className="footer-bottom-center">
              <span>© 2024 VestraS. All rights reserved.</span>
            </div>
        </div>
        
      </footer>
    </div>
  );
};

export default Landing;