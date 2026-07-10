import React from 'react';
import FileTree from './FileTree';
import ProjectMenu from './ProjectMenu';
import '../style/sidebar.scss';

const PrimarySidebar = ({ activeTab, setActiveTab, menuItems }) => {
  return (
    <div className="primary-sidebar-column">
      {activeTab === 'Workspace' ? (
        <FileTree />
      ) : (
        <ProjectMenu menuItems={menuItems} activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
    </div>
  );
};

export default PrimarySidebar;