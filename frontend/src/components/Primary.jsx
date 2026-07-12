import React from 'react';
import FileTree from './FileTree';
import ProjectMenu from './ProjectMenu';
import '../style/sidebar.scss';

const PrimarySidebar = ({ activeTab, setActiveTab, menuItems }) => {
  // Pure Editor view: Sirf Folder directory dikhao
  if (activeTab === 'Workspace') {
    return (
      <div className="primary-sidebar-column">
        <FileTree />
      </div>
    );
  }

  // Dashboard / Explorer view: Text links aur navigation menu dikhao
  return (
    <div className="primary-sidebar-column">
      <ProjectMenu menuItems={menuItems} activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default PrimarySidebar;