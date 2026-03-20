import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, XCircle, Loader } from 'lucide-react';
import './VerifyEmail.css'; 

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('loading'); // 'loading', 'success', 'error'
  const [message, setMessage] = useState('Verifying your email...');

  useEffect(() => {
    const verifyToken = async () => {
      try {
        const response = await axios.get(`/api/auth/verify-email/${token}`);
        setStatus('success');
        setMessage(response.data.message);
      } catch (error) {
        setStatus('error');
        setMessage(error.response?.data?.message || 'Verification failed. Token may be invalid or expired.');
      }
    };
    if (token) {
        verifyToken();
    }
  }, [token]);

  return (
    <div className="verify-container">
      <div className="verify-card glass-container">
        {status === 'loading' && (
          <div className="status-box">
            <Loader className="spinner" size={48} />
            <h2>{message}</h2>
          </div>
        )}
        {status === 'success' && (
          <div className="status-box success">
            <CheckCircle size={48} />
            <h2>{message}</h2>
            <button className="btn-primary mt-4" onClick={() => navigate('/')}>
              Go to Login
            </button>
          </div>
        )}
        {status === 'error' && (
          <div className="status-box error">
            <XCircle size={48} />
            <h2>{message}</h2>
            <button className="btn-secondary mt-4" onClick={() => navigate('/')}>
              Return Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
