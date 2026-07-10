import React from 'react';
import { ChevronDown, File, Folder, FilePlus, FolderPlus, RotateCw, MoreHorizontal } from 'lucide-react';

const FileTree = () => {
  return (
    <div className="workspace-file-view">
      <div className="panel-header">
        <span className="title">EXPLORER</span>
        <button className="more-btn"><MoreHorizontal size={14} /></button>
      </div>
      <div className="accordion-section">
        <div className="accordion-trigger">
          <ChevronDown size={14} />
          <span className="repo-name">NEXUS-APP</span>
          <div className="file-making-tools">
            <FilePlus size={14} />
            <FolderPlus size={14} />
            <RotateCw size={14} />
          </div>
        </div>
        <div className="tree-container">
          <div className="tree-row folder"><ChevronDown size={14} /><Folder size={14} /> <span>src</span></div>
          <div className="tree-row folder indent-1"><ChevronDown size={14} /><Folder size={14} /> <span>components</span></div>
          <div className="tree-row folder indent-1"><ChevronDown size={14} /><Folder size={14} /> <span>hooks</span></div>
          <div className="tree-row file indent-2 active-file"><File size={14} /> <span>useAuth.ts</span></div>
          <div className="tree-row file indent-1"><File size={14} /> <span>index.tsx</span></div>
          <div className="tree-row file"><File size={14} /> <span>package.json</span></div>
        </div>
      </div>
    </div>
  );
};

export default FileTree;