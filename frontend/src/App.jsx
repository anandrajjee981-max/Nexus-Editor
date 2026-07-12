import React, { useState } from 'react';
import { LayoutGrid, FolderTree, Search, GitBranch, Cpu, BookOpen, ShieldCheck } from 'lucide-react';
import Navbar from './components/Navbar';
import ActivityBar from './components/ActivityBar';
import PrimarySidebar from './components/Primary';
import DashboardView from './components/DashboardView';
import CodeArea from './components/Code';
import './style/global.scss';

const App = () => {
  // Shuruat mein 'Workspace' (Code View) active rakhenge
  const [activeTab, setActiveTab] = useState('Workspace');
  const [topNav, setTopNav] = useState('Project');

  const menuItems = [
    { id: 'Workspace', label: 'Workspace', icon: LayoutGrid },
    { id: 'Explorer', label: 'Explorer', icon: FolderTree },
    { id: 'Search', label: 'Search', icon: Search },
    { id: 'Source Control', label: 'Source Control', icon: GitBranch },
    { id: 'AI Assistant', label: 'AI Assistant', icon: Cpu },
    { id: 'Documentation', label: 'Documentation', icon: BookOpen },
    { id: 'Recruiter Review', label: 'Recruiter Review', icon: ShieldCheck },
  ];

  // LOGIC: Jab 'Workspace' (Pure Code Editor mode) khula ho, 
  // tab left ki patli strip (ActivityBar) ko hide rakhenge taaki do-do icons na dikhein.
  // Jab user Explorer click karega ya kisi aur tab par jayega, tab strip wapas aa jayegi.
  const showActivityBar = activeTab !== 'Workspace';

return (
  <div className="nexus-app-container">
    <Navbar topNav={topNav} setTopNav={setTopNav} />

    <div className="nexus-main-shell">
      {/* 1. Hamesha sabse pehle ActivityBar hona chahiye bina kisi condition ke */}
      <ActivityBar menuItems={menuItems} activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* 2. Uske baad dynamic sidebar */}
      <PrimarySidebar menuItems={menuItems} activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 3. Main content viewport */}
      <div className="main-viewport-content">
        <div className={`view-layer ${activeTab !== 'Workspace' ? 'visible' : 'hidden'}`}>
          <DashboardView />
        </div>
        <div className={`view-layer ${activeTab === 'Workspace' ? 'visible' : 'hidden'}`}>
          <CodeArea />
        </div>
      </div>
    </div>
  </div>
);
};

export default App;