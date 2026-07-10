import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import '../style/code.scss';
import Sidebar from './Sidebar';

const CodeArea = () => {
  const [activeTab, setActiveTab] = useState('useAuth.ts');

  const handleEditorWillMount = (monaco) => {
    monaco.editor.defineTheme('nexusDarkTheme', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#131313',
        'editor.foreground': '#e5e2e1',
        'editorLineNumber.foreground': '#424754',
        'editorLineNumber.activeForeground': '#e5e2e1',
        'editor.lineHighlightBackground': '#1c1b1b',
      },
    });
  };

  return (
    <div className="code-area-container">
      {/* Left Fixed Area */}


      {/* Right Side Main Functional Area */}
      <div className="main-content-wrapper">
        {/* Tabs */}
        <div className="tabs-bar">
          <div className={`tab-item ${activeTab === 'useAuth.ts' ? 'active' : ''}`}>
            <span>📄 useAuth.ts</span>
          </div>
          <div className={`tab-item ${activeTab === 'index.tsx' ? 'active' : ''}`}>
            <span>📄 index.tsx</span>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="breadcrumb-bar">
          <span>src &gt; hooks &gt; useAuth.ts</span>
        </div>

        {/* Editor Area */}
        <div className="editor-wrapper">
          <Editor
            height="100%"
            width="100%"
            theme="nexusDarkTheme"
            defaultLanguage="typescript"
            defaultValue={`import { useState, useEffect } from 'react';\n\n// Code goes here...`}
            beforeMount={handleEditorWillMount}
            options={{
              fontSize: 14,
              minimap: { enabled: false },
              wordWrap: 'on',
              automaticLayout: true,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CodeArea;