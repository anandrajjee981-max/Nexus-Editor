// DashboardView.jsx
import React from 'react';
import '../style/dashboard.scss';

const DashboardView = () => {
  // Mock tracking sample array for GitHub style Git Activity grid
  const activityBlocks = Array.from({ length: 180 }, (_, i) => {
    const levels = ['none', 'low', 'medium', 'high'];
    return levels[Math.floor(Math.random() * levels.length)];
  });

  return (
    <div className="dashboard-wrapper">
      <div className="dash-header">
        <h1>Project Dashboard</h1>
        <p>Production instance: <span className="text-accent">nexus-core-main</span></p>
      </div>

      {/* Top Cards Section Grid */}
      <div className="dashboard-grid-row">
        {/* Card 1: Health Matrix */}
        <div className="premium-card chart-card">
          <h3>HEALTH SCORE</h3>
          <div className="radial-progress-mock">
            <svg viewBox="0 0 36 36" className="circular-chart">
              <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="circle" strokeDasharray="94, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <span className="percentage">94%</span>
          </div>
        </div>

        {/* Card 2: AI Optimization Suggestions */}
        <div className="premium-card text-insights-card">
          <h3>AI INSIGHTS</h3>
          <p className="insight-quote">"Consider refactoring the auth middleware to use the new session primitive for 12% faster lookups."</p>
          <div className="insight-subtext">Detected redundant import in /lib/utils.ts</div>
        </div>

        {/* Card 3: Vulnerabilities */}
        <div className="premium-card alert-card">
          <div className="card-top">
            <h3>VULNERABILITIES</h3>
            <span className="secure-badge">Secure</span>
          </div>
          <div className="big-stat">0</div>
          <div className="secure-progress-bar"><div className="fill"></div></div>
        </div>
      </div>

      {/* Middle Row Section */}
      <div className="dashboard-grid-row two-columns">
        <div className="premium-card performance-card">
          <div className="card-top">
            <h3>PERFORMANCE (CORE WEB VITALS)</h3>
            <span className="perf-ms">98.4ms <small>Avg Response Time</small></span>
          </div>
          <div className="rating-title">A+ Rating</div>
          {/* Bar Graph Blocks chart mockup */}
          <div className="bar-graph-mock">
            {[40, 45, 55, 60, 50, 45, 75, 80, 95, 100].map((h, i) => (
              <div key={i} className="bar" style={{ height: `${h}%` }}></div>
            ))}
          </div>
        </div>

        <div className="premium-card docs-card">
          <h3>DOCUMENTATION</h3>
          <div className="docs-percentage">82%</div>
          <div className="docs-footer-meta">
            <span>Coverage</span>
            <span className="accent-growth">+4% this week</span>
          </div>
        </div>
      </div>

      {/* Bottom Row Section: Git Activity Commits Panel */}
      <div className="premium-card git-activity-card">
        <div className="git-header">
          <h3>GIT ACTIVITY</h3>
          <div className="git-meta-tags">
            <span>🟢 42 Commits</span>
            <span>🔵 8 PRs Merged</span>
          </div>
        </div>

        <div className="git-grid-container">
          {activityBlocks.map((level, index) => (
            <div key={index} className={`git-block fill-${level}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardView;