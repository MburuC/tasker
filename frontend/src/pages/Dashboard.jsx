import React from 'react';
import { Wallet, CheckCircle, Users } from 'lucide-react';
import './Dashboard.css';

const StatCard = ({ title, amount, icon, color }) => (
  <div className="stat-card glass-container" style={{ borderTop: `4px solid ${color}` }}>
    <div className="stat-info">
      <h3>{title}</h3>
      <h2>{amount}</h2>
    </div>
    <div className="stat-icon" style={{ backgroundColor: `${color}20`, color: color }}>
      {icon}
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <div className="header-section">
        <h1>Overview</h1>
        <p className="subtitle">Track your earnings and available tasks.</p>
      </div>

      <div className="stats-grid">
        <StatCard 
          title="Available Balance" 
          amount="KES 1,250" 
          icon={<Wallet size={24} />} 
          color="#3b82f6" 
        />
        <StatCard 
          title="Pending Clearance" 
          amount="KES 400" 
          icon={<Wallet size={24} />} 
          color="#f59e0b" 
        />
        <StatCard 
          title="Completed Tasks" 
          amount="12" 
          icon={<CheckCircle size={24} />} 
          color="#10b981" 
        />
        <StatCard 
          title="Total Referrals" 
          amount="3" 
          icon={<Users size={24} />} 
          color="#8b5cf6" 
        />
      </div>

      <div className="dashboard-content-grid">
        <div className="recent-tasks glass-container">
          <h3>Recent Available Tasks</h3>
          <div className="task-list">
            <div className="task-item">
              <div className="task-details">
                <h4>Like and Share Facebook Post</h4>
                <span className="task-reward">KES 50</span>
              </div>
              <button className="btn-primary">View Task</button>
            </div>
            <div className="task-item">
              <div className="task-details">
                <h4>Subscribe to YouTube Channel</h4>
                <span className="task-reward">KES 80</span>
              </div>
              <button className="btn-primary">View Task</button>
            </div>
          </div>
        </div>

        <div className="referral-section glass-container">
          <h3>Your Referral Code</h3>
          <p>Invite friends and earn KES 400 per active user!</p>
          <div className="referral-box">
            <code>PAYTASK-X92M</code>
            <button className="btn-secondary">Copy</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
