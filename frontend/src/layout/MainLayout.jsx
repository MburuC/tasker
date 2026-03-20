import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, ListTodo, Users, Wallet, LayoutDashboard, LogOut } from 'lucide-react';
import './MainLayout.css';

const MainLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
    { name: 'Tasks', path: '/tasks', icon: <ListTodo size={20} /> },
    { name: 'Referrals', path: '/referrals', icon: <Users size={20} /> },
    { name: 'Wallet', path: '/wallet', icon: <Wallet size={20} /> },
    { name: 'Admin Panel', path: '/admin', icon: <LayoutDashboard size={20} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h2>PayTasker</h2>
        </div>
        <nav className="sidebar-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
            <li>
               <button onClick={handleLogout} className="nav-item" style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', color: 'var(--danger)', marginTop: '20px' }}>
                 <LogOut size={20} />
                 <span>Logout</span>
               </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar glass-container">
          <div className="user-profile">
            <span className="user-name">Welcome, {user?.name?.split(' ')[0] || 'User'}</span>
            <div className="avatar">{user?.name?.charAt(0).toUpperCase() || 'U'}</div>
          </div>
        </header>
        <div className="page-content animate-slide-down">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
