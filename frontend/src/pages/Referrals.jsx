import React from 'react';
import { Users, Link as LinkIcon, Gift } from 'lucide-react';
import './Referrals.css';

const Referrals = () => {
  const referralCode = 'PAYTASK-X92M'; // Mocked. Should come from user context
  const referralLink = `https://paytasker.com/signup?ref=${referralCode}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    alert('Referral link copied to clipboard!');
  };

  return (
    <div className="referrals-container animate-slide-down">
      <div className="header-section">
        <h1>Referral Program</h1>
        <p className="subtitle">Invite friends and earn KES 400 for every active user!</p>
      </div>

      <div className="referrals-grid">
        <div className="referral-link-card glass-container">
          <div className="card-icon">
            <Gift size={32} color="var(--accent-primary)" />
          </div>
          <h3>Your Unique Referral Link</h3>
          <p>Share this link to start earning.</p>
          <div className="link-box">
            <input type="text" readOnly value={referralLink} />
            <button className="btn-primary" onClick={copyToClipboard}>
              <LinkIcon size={18} /> Copy Link
            </button>
          </div>
        </div>

        <div className="referral-stats-card glass-container">
          <h3>Referral Statistics</h3>
          <div className="stats-row">
            <div className="stat-item">
              <h4>Total Invited</h4>
              <p className="stat-value">5 Users</p>
            </div>
            <div className="stat-item">
              <h4>Active (Paid)</h4>
              <p className="stat-value text-success">3 Users</p>
            </div>
            <div className="stat-item">
              <h4>Total Earned</h4>
              <p className="stat-value text-accent">KES 1,200</p>
            </div>
          </div>
        </div>
      </div>

      <div className="referred-users-list glass-container">
        <h3>Your Referrals</h3>
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Date Joined</th>
              <th>Status</th>
              <th>Earned</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>johndoe@example.com</td>
              <td>Oct 12, 2023</td>
              <td><span className="badge badge-success">Active</span></td>
              <td>KES 400</td>
            </tr>
            <tr>
              <td>alice@example.com</td>
              <td>Oct 14, 2023</td>
              <td><span className="badge badge-warning">Pending Payment</span></td>
              <td>KES 0</td>
            </tr>
            <tr>
              <td>bob99@example.com</td>
              <td>Oct 15, 2023</td>
              <td><span className="badge badge-success">Active</span></td>
              <td>KES 400</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Referrals;
