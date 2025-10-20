import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './Login';
import Register from './Register';
import CustomerForm from './CustomerForm';
import Dashboard from './Dashboard';
import AdminDashboard from './AdminDashboard';
import EmployeeDashboard from './EmployeeDashboard';
import CustomerDashboard from './CustomerDashboard';
import AdminHome from './AdminHome';
import EmployeeHome from './EmployeeHome';
import CustomerHome from './CustomerHome';

function AppContent() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const userData = (() => {
      try {
        const userString = localStorage.getItem('user');
        if (!userString || userString === 'undefined' || userString === 'null') {
          return null;
        }
        return JSON.parse(userString);
      } catch (error) {
        console.error('Error parsing user data from localStorage:', error);
        localStorage.removeItem('user');
        return null;
      }
    })();
    setUser(userData);
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const canAccessCustomerForm = user?.role === 'employee';

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <nav style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '70px'
        }}>
          <div style={{display: 'flex', alignItems: 'center'}}>
            <Link to="/" style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: 'white',
              textDecoration: 'none',
              marginRight: '40px',
              display: 'flex',
              alignItems: 'center'
            }}>
              🏢 CMS Pro
            </Link>
            {token && (
              <>
                <Link to="/" style={{
                  padding: '8px 16px',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                  marginRight: '15px'
                }}>
                  🏠 Home
                </Link>
                {token && (
                  <>
                    {user?.role === 'admin' && (
                      <Link to='/admin' style={{
                        padding: '8px 16px',
                        backgroundColor: 'rgba(102, 126, 234, 0.8)',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: '500',
                        transition: 'all 0.3s ease',
                        marginRight: '15px'
                      }}>
                        👑 Admin
                      </Link>
                    )}
                    {user?.role === 'employee' && (
                      <Link to='/employee' style={{
                        padding: '8px 16px',
                        backgroundColor: 'rgba(40, 167, 69, 0.8)',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: '500',
                        transition: 'all 0.3s ease',
                        marginRight: '15px'
                      }}>
                        👨‍💼 Employee
                      </Link>
                    )}
                    {user?.role === 'customer' && (
                      <Link to='/customer' style={{
                        padding: '8px 16px',
                        backgroundColor: 'rgba(23, 162, 184, 0.8)',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: '500',
                        transition: 'all 0.3s ease',
                        marginRight: '15px'
                      }}>
                        🏢 Customer
                      </Link>
                    )}
                  </>
                )}
                {(user?.role === 'employee') && (
                  <Link to='/customer/form' style={{
                    padding: '10px 20px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '25px',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    marginRight: '15px',
                    boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    ➕ Register New Customer
                  </Link>
                )}
              </>
            )}
            {!token && (
              <>
                <Link to='/register' style={{
                  padding: '8px 16px',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                  marginRight: '15px'
                }}>
                  📝 Register
                </Link>
                <Link to='/login' style={{
                  padding: '8px 16px',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease'
                }}>
                  🔐 Login
                </Link>
              </>
            )}
          </div>
          {token && (
            <button onClick={handleLogout} style={{
              padding: '10px 20px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 5px rgba(220,53,69,0.3)'
            }}>
              🚪 Logout
            </button>
          )}
        </div>
      </nav>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '30px 20px',
        minHeight: 'calc(100vh - 70px)'
      }}>
        <Routes>
          <Route path='/' element={
            token && user ? (
              user.role === 'admin' ? <AdminHome /> :
              user.role === 'employee' ? <EmployeeHome /> :
              user.role === 'customer' ? <CustomerHome /> :
              <Dashboard />
            ) : (
              <Dashboard />
            )
          } />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/admin' element={<AdminHome />} />
          <Route path='/employee' element={<EmployeeHome />} />
          <Route path='/customer' element={<CustomerHome />} />
          <Route path='/customer/form' element={
            canAccessCustomerForm ? <CustomerForm /> : (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                backgroundColor: 'white',
                borderRadius: '15px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                marginTop: '50px'
              }}>
                <div style={{fontSize: '60px', marginBottom: '20px'}}>🔒</div>
                <h3 style={{color: '#667eea', marginBottom: '15px'}}>Access Denied</h3>
                <p style={{color: '#666', fontSize: '16px', marginBottom: '25px'}}>
                  Only employees can register customers.
                </p>
                <Link to="/login" style={{
                  display: 'inline-block',
                  padding: '12px 30px',
                  backgroundColor: '#667eea',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '25px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease'
                }}>
                  🔑 Login as Employee
                </Link>
              </div>
            )
          } />
          <Route path='/admin/dashboard' element={<AdminDashboard />} />
          <Route path='/employee/dashboard' element={<EmployeeDashboard />} />
          <Route path='/customer/dashboard' element={<CustomerDashboard />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true
    }}>
      <AppContent />
    </Router>
  );
}