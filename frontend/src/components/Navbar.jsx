import React from 'react';
import { Search } from 'lucide-react';
import '../style/navbar.scss';

const Navbar = ({ topNav, setTopNav }) => {
  return (
    <header className="global-navbar">
      <div className="left-meta">
        <span className="brand-title">Nexus Editor</span>
        <div className="tab-links">
          {['Project', 'Branch', 'Sync'].map((link) => (
            <button 
              key={link}
              className={`nav-tab ${topNav === link ? 'active' : ''}`}
              onClick={() => setTopNav(link)}
            >
              {link}
            </button>
          ))}
        </div>
      </div>
      <div className="right-meta">
        <div className="search-box">
          <Search size={14} />
          <input type="text" placeholder="Search project or run commands..." />
          <kbd>⌘K</kbd>
        </div>
        <button className="ai-cmd-btn">✨ AI Command</button>
        <div className="profile-circle">👤</div>
      </div>
    </header>
  );
};

export default Navbar;