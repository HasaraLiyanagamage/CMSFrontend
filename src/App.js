import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import CustomerForm from './pages/CustomerForm';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import CustomerDashboard from './pages/CustomerDashboard';

export default function App(){
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div>
      <nav style={{padding: '10px 20px', borderBottom: '1px solid #ccc', backgroundColor: '#f8f9fa'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <Link to={token ? (user?.role === 'admin' ? '/admin/dashboard' : user?.role === 'employee' ? '/employee/dashboard' : '/customer/dashboard') : '/'} style={{marginRight: '20px', fontWeight: 'bold'}}>
              Customer Management System
            </Link>
            {token && (
              <>
                <Link to={user?.role === 'admin' ? '/admin/dashboard' : user?.role === 'employee' ? '/employee/dashboard' : '/customer/dashboard'} style={{marginRight: '15px'}}>
                  Dashboard
                </Link>
                {user?.role === 'customer' && (
                  <Link to='/customer/form' style={{marginRight: '15px'}}>Registration Form</Link>
                )}
              </>
            )}
            {!token && (
              <>
                <Link to='/register' style={{marginRight: '15px'}}>Register</Link>
                <Link to='/login'>Login</Link>
              </>
            )}
          </div>
          {token && (
            <button onClick={handleLogout} style={{padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}>
              Logout
            </button>
          )}
        </div>
      </nav>
      <div style={{padding: '20px'}}>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/customer/form' element={<CustomerForm />} />
          <Route path='/admin/dashboard' element={<AdminDashboard />} />
          <Route path='/employee/dashboard' element={<EmployeeDashboard />} />
          <Route path='/customer/dashboard' element={<CustomerDashboard />} />
        </Routes>
      </div>
    </div>
  );
}
