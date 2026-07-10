import React from 'react';
import { 
  LayoutGrid, 
  FolderTree, 
  Search, 
  GitBranch, 
  Cpu, 
  BookOpen, 
  ShieldCheck, 
  Settings, 
  HelpCircle, 
  MessageSquare,
  ChevronDown,
  File,
  Folder,
  FilePlus,
  FolderPlus,
  RotateCw,
  MoreHorizontal
} from 'lucide-react';
import '../style/sidebar.scss';

const Sidebar = ({ currentView, onViewChange }) => {
  
  // CONDITION 1: Jab user 'Workspace' par click karega (Photo 1 - Code Editor/Explorer Layer)
  const isWorkspaceMode = currentView === 'Workspace';

  const menuItems = [
    { id: 'Workspace', label: 'Workspace', icon: LayoutGrid },
    { id: 'Explorer', label: 'Explorer', icon: FolderTree },
    { id: 'Search', label: 'Search', icon: Search },
    { id: 'Source Control', label: 'Source Control', icon: GitBranch },
    { id: 'AI Assistant', label: 'AI Assistant', icon: Cpu },
    { id: 'Documentation', label: 'Documentation', icon: BookOpen },
    { id: 'Recruiter Review', label: 'Recruiter Review', icon: ShieldCheck },
    { id: 'Settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="nexus-sidebar-system">
      
      {/* LEFT PART: Slim Activity Icons Column (Dono modes mein common hai) */}
      <div className="activity-column">
        <div className="top-icons">
          {menuItems.slice(0, 6).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`icon-btn ${currentView === item.id ? 'active' : ''}`}
                onClick={() => onViewChange(item.id)}
                title={item.label}
              >
                <Icon size={20} strokeWidth={1.5} />
              </button>
            );
          })}
        </div>
        <div className="bottom-icons">
          <button 
            className={`icon-btn ${currentView === 'Settings' ? 'active' : ''}`} 
            onClick={() => onViewChange('Settings')}
          >
            <Settings size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* RIGHT PART: Dynamic Side Panel (Jo view ke hisab se apna content badlega) */}
      <div className="content-panel">
        
        {isWorkspaceMode ? (
          /* =========================================================
             PHOTO 1 VIEW: WORKSPACE MODE (File/Folder Structure View)
             ========================================================= */
          <div className="workspace-file-view">
            {/* Header with File/Folder creation tools */}
            <div className="panel-header">
              <span className="title">EXPLORER</span>
              <button className="header-action-btn"><MoreHorizontal size={14} /></button>
            </div>

            <div className="accordion-section">
              <div className="accordion-trigger">
                <ChevronDown size={14} />
                <span className="repo-name">NEXUS-APP</span>
                <div className="file-making-tools">
                  <FilePlus size={14} title="New File" />
                  <FolderPlus size={14} title="New Folder" />
                  <RotateCw size={14} title="Refresh" />
                </div>
              </div>

              {/* Exact File Tree from Photo 1 */}
              <div className="tree-container">
                <div className="tree-row folder"><ChevronDown size={14} /><Folder size={14} /> <span>src</span></div>
                <div className="tree-row folder indent-1"><ChevronDown size={14} /><Folder size={14} /> <span>components</span></div>
                <div className="tree-row folder indent-1"><ChevronDown size={14} /><Folder size={14} /> <span>hooks</span></div>
                <div className="tree-row file indent-2 active-file"><File size={14} /> <span>useAuth.ts</span></div>
                <div className="tree-row file indent-1"><File size={14} /> <span>index.tsx</span></div>
                <div className="tree-row file"><File size={14} /> <span>tailwind.config.js</span></div>
                <div className="tree-row file"><File size={14} /> <span>package.json</span></div>
              </div>
            </div>
          </div>
        ) : (
          /* =========================================================
             PHOTO 2 VIEW: PROJECT / DASHBOARD MODE (Plain Text Menu)
             ========================================================= */
          <div className="project-menu-view">
            {/* Top Profile block matching Photo 2 */}
            <div className="profile-header">
              <div className="avatar">N</div>
              <div className="meta">
                <span className="name">Nexus</span>
                <span className="tag">v1.0.4-stable</span>
              </div>
            </div>
            
            <hr className="menu-divider" />

            {/* Text menu list */}
            <div className="text-links-list">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button 
                    key={item.id} 
                    className={`text-nav-item ${currentView === item.id ? 'active' : ''}`}
                    onClick={() => onViewChange(item.id)}
                  >
                    <Icon size={16} />
                    <span className="label">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="footer-links">
              <hr className="menu-divider" />
              <button className="text-nav-item"><HelpCircle size={16} /> <span className="label">Help</span></button>
              <button className="text-nav-item"><MessageSquare size={16} /> <span className="label">Feedback</span></button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Sidebar;