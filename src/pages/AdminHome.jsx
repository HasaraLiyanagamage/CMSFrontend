import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminHome() {
  const [stats, setStats] = useState({ users: 0, customers: 0, pendingCustomers: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const token = localStorage.getItem('token');

    if (!token || user?.role !== 'admin') {
      navigate('/login');
      return;
    }

    fetchStats();
  }, [navigate]);

  const fetchStats = async () => {
    const token = localStorage.getItem('token');
    try {
      const [usersRes, customersRes] = await Promise.all([
        axios.get(`${import.meta.env.VITE_API_URL || 'https://cmsbackend-jfqk.onrender.com'}/api/customers/admin/users`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get(`${import.meta.env.VITE_API_URL || 'https://cmsbackend-jfqk.onrender.com'}/api/customers`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      const pendingCustomers = customersRes.data.filter(customer => customer.status === 'pending').length;

      setStats({
        users: usersRes.data.length,
        customers: customersRes.data.length,
        pendingCustomers
      });
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '60vh',
        fontSize: '18px',
        color: '#666'
      }}>
        Loading admin dashboard...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Welcome Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '60px 40px',
        borderRadius: '20px',
        textAlign: 'center',
        marginBottom: '40px',
        boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
      }}>
        <div style={{ fontSize: '80px', marginBottom: '20px' }}>👑</div>
        <h1 style={{
          fontSize: '36px',
          fontWeight: '700',
          margin: '0 0 15px 0'
        }}>
          Admin Control Center
        </h1>
        <p style={{
          fontSize: '18px',
          margin: '0',
          opacity: '0.9'
        }}>
          Manage users, oversee customer registrations, and maintain system integrity
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '25px',
        marginBottom: '40px'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '15px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
          textAlign: 'center',
          border: '1px solid #e9ecef'
        }}>
          <div style={{ fontSize: '50px', marginBottom: '15px', color: '#007bff' }}>👥</div>
          <h3 style={{ fontSize: '28px', fontWeight: '700', margin: '0 0 10px 0', color: '#2c3e50' }}>
            Total Users: {stats.users}
          </h3>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '15px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
          textAlign: 'center',
          border: '1px solid #e9ecef'
        }}>
          <div style={{ fontSize: '50px', marginBottom: '15px', color: '#28a745' }}>🏢</div>
          <h3 style={{ fontSize: '28px', fontWeight: '700', margin: '0 0 10px 0', color: '#2c3e50' }}>
            Total Customers: {stats.customers}
          </h3>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '15px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
          textAlign: 'center',
          border: '1px solid #e9ecef'
        }}>
          <div style={{ fontSize: '50px', marginBottom: '15px', color: '#ffc107' }}>⏳</div>
          <h3 style={{ fontSize: '28px', fontWeight: '700', margin: '0 0 10px 0', color: '#2c3e50' }}>
            Pending Reviews: {stats.pendingCustomers}
          </h3>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '15px',
        boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
        marginBottom: '40px'
      }}>
        <h2 style={{
          color: '#2c3e50',
          marginBottom: '30px',
          textAlign: 'center',
          borderBottom: '2px solid #667eea',
          paddingBottom: '15px'
        }}>
          🚀 Quick Actions
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px'
        }}>
          <Link
            to="/admin/dashboard"
            style={{
              display: 'block',
              padding: '25px',
              background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '12px',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0, 123, 255, 0.3)'
            }}
          >
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>👥</div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 10px 0' }}>
              User Management
            </h3>
            <p style={{ fontSize: '14px', margin: 0, opacity: '0.9' }}>
              Manage user roles and permissions
            </p>
          </Link>

          <Link
            to="/admin/dashboard"
            style={{
              display: 'block',
              padding: '25px',
              background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '12px',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)'
            }}
          >
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>🏢</div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 10px 0' }}>
              Customer Management
            </h3>
            <p style={{ fontSize: '14px', margin: 0, opacity: '0.9' }}>
              Review and approve customer registrations
            </p>
          </Link>

          <div style={{
            padding: '25px',
            backgroundColor: '#f8f9fa',
            border: '2px dashed #dee2e6',
            borderRadius: '12px',
            textAlign: 'center',
            color: '#6c757d'
          }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>📊</div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 10px 0' }}>
              System Analytics
            </h3>
            <p style={{ fontSize: '14px', margin: 0 }}>
              View detailed system reports (Coming Soon)
            </p>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '15px',
        boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h3 style={{ color: '#2c3e50', marginBottom: '20px' }}>🛡️ System Status</h3>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <div style={{
            padding: '15px 25px',
            backgroundColor: '#d4edda',
            color: '#155724',
            borderRadius: '25px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            ✅ System Online
          </div>
          <div style={{
            padding: '15px 25px',
            backgroundColor: '#d1ecf1',
            color: '#0c5460',
            borderRadius: '25px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            🔒 Security Active
          </div>
          <div style={{
            padding: '15px 25px',
            backgroundColor: '#fff3cd',
            color: '#856404',
            borderRadius: '25px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            ⚡ Performance Optimal
          </div>
        </div>
      </div>
    </div>
  );
}
