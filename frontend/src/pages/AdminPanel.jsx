// Full Admin Panel handling Analytics, Users, Tasks, Submissions, and Withdrawals
import React, { useState } from 'react';
import { PlusCircle, Search, CheckCircle, XCircle, LayoutDashboard, Users as UsersIcon, ListTodo, Wallet } from 'lucide-react';
import './AdminPanel.css';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('analytics');

  return (
    <div className="admin-container animate-slide-down">
      <div className="header-section">
        <h1>Admin Control Panel</h1>
        <p className="subtitle">Manage the entire PayTasker platform.</p>
      </div>

      <div className="admin-tabs">
        <button className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
          <LayoutDashboard size={18} /> Analytics
        </button>
        <button className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
          <UsersIcon size={18} /> Users
        </button>
        <button className={`tab-btn ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => setActiveTab('tasks')}>
          <PlusCircle size={18} /> Tasks
        </button>
        <button className={`tab-btn ${activeTab === 'submissions' ? 'active' : ''}`} onClick={() => setActiveTab('submissions')}>
          <ListTodo size={18} /> Submissions
        </button>
        <button className={`tab-btn ${activeTab === 'withdrawals' ? 'active' : ''}`} onClick={() => setActiveTab('withdrawals')}>
          <Wallet size={18} /> Withdrawals
        </button>
      </div>

      <div className="admin-content glass-container">
        {activeTab === 'analytics' && (
          <div className="analytics-view">
            <h3>Platform Overview</h3>
            <div className="stats-grid">
              <div className="stat-card glass-container" style={{ borderTop: '4px solid var(--accent-primary)' }}>
                <div className="stat-info"><h3>Total Users</h3><h2>1,250</h2></div>
              </div>
              <div className="stat-card glass-container" style={{ borderTop: '4px solid var(--success)' }}>
                <div className="stat-info"><h3>Paid Users</h3><h2>840</h2></div>
              </div>
              <div className="stat-card glass-container" style={{ borderTop: '4px solid var(--warning)' }}>
                <div className="stat-info"><h3>Pending Withdrawals</h3><h2>12</h2></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-view">
            <h3>User Management</h3>
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>John Doe</td><td>john@example.com</td>
                  <td><span className="badge badge-success">Paid</span></td>
                  <td><button className="btn-secondary">Ban User</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'tasks' && (
          <form className="create-task-form">
            <h3>Create New Task</h3>
            <div className="form-group"><label>Title</label><input type="text" required /></div>
            <button className="btn-primary">Publish</button>
          </form>
        )}

        {activeTab === 'submissions' && (
          <div className="submissions-view">
            <h3>Pending Submissions</h3>
            <p>No pending submissions.</p>
          </div>
        )}

        {activeTab === 'withdrawals' && (
          <div className="submissions-view">
            <h3>Withdrawal Requests</h3>
            <p>No pending withdrawals.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
