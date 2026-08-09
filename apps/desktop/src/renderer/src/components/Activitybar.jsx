import React from 'react';
import { Settings } from 'lucide-react';

const ActivityBar = ({ menuItems, activeTab, setActiveTab }) => {
  return (
    <div className="activity-bar-column">
      <div className="top-icons">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`activity-icon-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
              title={item.label}
            >
              <Icon size={20} strokeWidth={1.5} />
            </button>
          );
        })}
      </div>
      <div className="bottom-icons">
        <button 
          className={`activity-icon-btn ${activeTab === 'Settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('Settings')}
        >
          <Settings size={20} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
};

export default ActivityBar;