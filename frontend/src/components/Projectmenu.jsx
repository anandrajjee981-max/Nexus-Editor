import React from 'react';
import { HelpCircle, MessageSquare, Settings } from 'lucide-react';

const ProjectMenu = ({ menuItems, activeTab, setActiveTab }) => {
  return (
    <div className="project-menu-view">
      <div className="profile-header">
        <div className="avatar">N</div>
        <div className="meta">
          <span className="name">Nexus</span>
          <span className="tag">v1.0.4-stable</span>
        </div>
      </div>
      <hr className="menu-divider" />
      
      <div className="text-links-list">
        {menuItems.map((item) => {
          // CRITICAL FIX: Menu items ke text links ke aage se icon rendering hata di 
          // Taaki left navigation strip ke sath duplicate glitch na ho
          return (
            <button 
              key={item.id}
              className={`text-nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="label">{item.label}</span>
            </button>
          );
        })}
        <button 
          className={`text-nav-item ${activeTab === 'Settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('Settings')}
        >
          <span className="label">Settings</span>
        </button>
      </div>

      <div className="footer-links">
        <hr className="menu-divider" />
        <button className="text-nav-item"><span className="label">Help</span></button>
        <button className="text-nav-item"><span className="label">Feedback</span></button>
      </div>
    </div>
  );
};

export default ProjectMenu;