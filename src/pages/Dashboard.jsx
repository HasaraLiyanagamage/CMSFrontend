import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard(){
  const user = JSON.parse(localStorage.getItem('user')||'null');
  const token = localStorage.getItem('token');

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>
      {/* Hero Section */}
      <div style={{
        textAlign: 'center',
        padding: '60px 20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderRadius: '20px',
        marginBottom: '50px',
        boxShadow: '0 20px 40px rgba(102, 126, 234, 0.3)'
      }}>
        <div style={{ fontSize: '80px', marginBottom: '25px' }}>🏛️</div>
        <h1 style={{
          fontSize: '42px',
          fontWeight: '700',
          margin: '0 0 20px 0',
          textShadow: '0 2px 4px rgba(0,0,0,0.3)'
        }}>

          Customer Management System
        </h1>
      
        <p style={{
          fontSize: '16px',
          opacity: '0.9',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          Professional customer registration and management portal.
        </p>
      </div>

      {token && user ? (
        /* Authenticated User Section */
        <div style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          textAlign: 'center',
          marginBottom: '40px'
        }}>
          <div style={{ fontSize: '60px', marginBottom: '20px' }}>👋</div>
          <h2 style={{
            color: '#2c3e50',
            fontSize: '28px',
            marginBottom: '10px',
            fontWeight: '600'
          }}>
            Welcome back, {user.name}!
          </h2>
          <p style={{
            color: '#6c757d',
            fontSize: '18px',
            marginBottom: '30px'
          }}>
            You are logged in as: <strong style={{
              color: user.role === 'admin' ? '#007bff' :
                    user.role === 'employee' ? '#28a745' : '#17a2b8',
              textTransform: 'capitalize'
            }}>{user.role}</strong>
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '15px',
            flexWrap: 'wrap'
          }}>
            {user.role === 'admin' && (
              <Link to='/admin' style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '15px 30px',
                background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '25px',
                fontSize: '16px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(0, 123, 255, 0.3)'
              }}>
                👑 Admin Portal
              </Link>
            )}
            {user.role === 'employee' && (
              <Link to='/employee' style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '15px 30px',
                background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '25px',
                fontSize: '16px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)'
              }}>
                👨‍💼 Employee Portal
              </Link>
            )}
            {user.role === 'customer' && (
              <Link to='/customer' style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '15px 30px',
                background: 'linear-gradient(135deg, #17a2b8 0%, #007bff 100%)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '25px',
                fontSize: '16px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(23, 162, 184, 0.3)'
              }}>
                🏢 Customer Portal
              </Link>
            )}
          </div>
        </div>
      ) : (
        /* Public/Unauthenticated Section */
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
          marginBottom: '50px'
        }}>
          {/* Login Card */}
          <div style={{
            backgroundColor: 'white',
            padding: '40px 30px',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            textAlign: 'center',
            border: '1px solid #e9ecef'
          }}>
            <div style={{ fontSize: '50px', marginBottom: '20px', color: '#007bff' }}>🔐</div>
            <h3 style={{
              color: '#2c3e50',
              marginBottom: '15px',
              fontSize: '24px',
              fontWeight: '600'
            }}>
              Access Your Account
            </h3>
            <p style={{
              color: '#6c757d',
              marginBottom: '25px',
              lineHeight: '1.6'
            }}>
              Sign in to access your personalized dashboard and manage your customs operations.
            </p>
            <Link to='/login' style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '15px 10px',
              background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '25px',
              fontSize: '16px',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0, 123, 255, 0.3)',
              width: '100%',
              justifyContent: 'center'
            }}>
              🔑 Login to Your Account
            </Link>
          </div>

          {/* Register Card */}
          <div style={{
            backgroundColor: 'white',
            padding: '40px 30px',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            textAlign: 'center',
            border: '1px solid #e9ecef'
          }}>
            <div style={{ fontSize: '50px', marginBottom: '20px', color: '#28a745' }}>📝</div>
            <h3 style={{
              color: '#2c3e50',
              marginBottom: '15px',
              fontSize: '24px',
              fontWeight: '600'
            }}>
              Join Our Platform
            </h3>
            <p style={{
              color: '#6c757d',
              marginBottom: '25px',
              lineHeight: '1.6'
            }}>
              Create your account to get started with Sri Lanka Customs customer management system.
            </p>
            <Link to='/register' style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '15px 10px',
              background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '25px',
              fontSize: '16px',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)',
              width: '100%',
              justifyContent: 'center'
            }}>
              📝 Create New Account
            </Link>
          </div>
        </div>
      )}

      {/* System Overview */}
      <div style={{
        backgroundColor: 'white',
        padding: '50px 40px',
        borderRadius: '15px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        marginBottom: '40px'
      }}>
        <h2 style={{
          color: '#2c3e50',
          textAlign: 'center',
          marginBottom: '40px',
          fontSize: '32px',
          fontWeight: '700',
          borderBottom: '3px solid #667eea',
          paddingBottom: '15px'
        }}>
          🛡️ System Overview
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px'
        }}>
          <div style={{
            textAlign: 'center',
            padding: '30px 20px',
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            borderRadius: '12px',
            border: '1px solid #dee2e6'
          }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>👑</div>
            <h4 style={{
              color: '#2c3e50',
              marginBottom: '10px',
              fontSize: '20px',
              fontWeight: '600'
            }}>
              Administrators
            </h4>
            <p style={{
              color: '#6c757d',
              margin: '0',
              lineHeight: '1.5'
            }}>
              Manage users, oversee operations, and maintain system integrity with comprehensive administrative controls.
            </p>
          </div>

          <div style={{
            textAlign: 'center',
            padding: '30px 20px',
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            borderRadius: '12px',
            border: '1px solid #dee2e6'
          }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>👨‍💼</div>
            <h4 style={{
              color: '#2c3e50',
              marginBottom: '10px',
              fontSize: '20px',
              fontWeight: '600'
            }}>
              Employees
            </h4>
            <p style={{
              color: '#6c757d',
              margin: '0',
              lineHeight: '1.5'
            }}>
              Process customer registrations, review applications, and ensure smooth customs operations.
            </p>
          </div>

          <div style={{
            textAlign: 'center',
            padding: '30px 20px',
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            borderRadius: '12px',
            border: '1px solid #dee2e6'
          }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>🏢</div>
            <h4 style={{
              color: '#2c3e50',
              marginBottom: '10px',
              fontSize: '20px',
              fontWeight: '600'
            }}>
              Customers
            </h4>
            <p style={{
              color: '#6c757d',
              margin: '0',
              lineHeight: '1.5'
            }}>
              Register your business, track application status, and access Sri Lanka Customs services.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        textAlign: 'center',
        padding: '30px',
        color: '#6c757d',
        fontSize: '14px',
        borderTop: '1px solid #e9ecef',
        marginTop: 'auto'
      }}>
        <p style={{ margin: '0' }}>
          © 2024 Sri Lanka Customs Management System. All rights reserved.
        </p>
        <p style={{
          margin: '10px 0 0 0',
          fontSize: '12px',
          opacity: '0.8'
        }}>
          Professional customs management and customer registration portal
        </p>
      </div>
    </div>
  );
}
