import React, { useState } from 'react';
import { Wallet as WalletIcon, ArrowDownRight, ArrowUpRight, Clock, CheckCircle } from 'lucide-react';
import './Wallet.css';

const Wallet = () => {
  const [amount, setAmount] = useState('');
  const [phone, setPhone] = useState('');

  const handleWithdraw = (e) => {
    e.preventDefault();
    if (amount < 500) {
      alert('Minimum withdrawal is KES 500');
      return;
    }
    alert(`Withdrawal request for KES ${amount} to ${phone} submitted!`);
    setAmount('');
    setPhone('');
  };

  return (
    <div className="wallet-container animate-slide-down">
      <div className="header-section">
        <h1>My Wallet</h1>
        <p className="subtitle">Manage your earnings and request payouts.</p>
      </div>

      <div className="wallet-grid">
        <div className="balance-cards">
          <div className="balance-card primary-balance glass-container">
            <div className="balance-icon"><WalletIcon size={28} /></div>
            <div className="balance-info">
              <h3>Available Balance</h3>
              <h2>KES 1,250.00</h2>
              <p>Ready for withdrawal</p>
            </div>
          </div>
          
          <div className="balance-card secondary-balance glass-container">
            <div className="balance-icon"><Clock size={28} /></div>
            <div className="balance-info">
              <h3>Pending Clearance</h3>
              <h2>KES 400.00</h2>
              <p>Tasks under review</p>
            </div>
          </div>
        </div>

        <div className="withdrawal-form-card glass-container">
          <h3>Request Payout</h3>
          <p className="form-info">Funds are sent directly to your M-Pesa number. Minimum withdrawal: <strong>KES 500</strong>.</p>
          <form className="withdraw-form" onSubmit={handleWithdraw}>
            <div className="form-group">
              <label>Amount (KES)</label>
              <input 
                type="number" 
                placeholder="e.g., 500" 
                value={amount} 
                onChange={e => setAmount(e.target.value)} 
                required 
              />
            </div>
            <div className="form-group">
              <label>M-Pesa Number</label>
              <input 
                type="text" 
                placeholder="07XX XXX XXX" 
                value={phone} 
                onChange={e => setPhone(e.target.value)} 
                required 
              />
            </div>
            <button type="submit" className="btn-withdraw">Submit Request</button>
          </form>
        </div>
      </div>

      <div className="transactions-card glass-container">
        <h3>Recent Transactions</h3>
        <div className="transaction-list">
          <div className="transaction-item">
            <div className="tx-info">
              <div className="tx-icon receive"><ArrowDownRight size={20} /></div>
              <div>
                <h4>Task Payment</h4>
                <p>Like and Share Facebook Post</p>
              </div>
            </div>
            <div className="tx-amount tx-positive">+ KES 50</div>
          </div>
          <div className="transaction-item">
            <div className="tx-info">
              <div className="tx-icon receive"><ArrowDownRight size={20} /></div>
              <div>
                <h4>Referral Bonus</h4>
                <p>Invited Alice</p>
              </div>
            </div>
            <div className="tx-amount tx-positive">+ KES 400</div>
          </div>
          <div className="transaction-item">
            <div className="tx-info">
              <div className="tx-icon withdraw"><ArrowUpRight size={20} /></div>
              <div>
                <h4>Withdrawal</h4>
                <p>Sent to 0712345678</p>
              </div>
            </div>
            <div className="tx-amount tx-negative">- KES 1,000</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
