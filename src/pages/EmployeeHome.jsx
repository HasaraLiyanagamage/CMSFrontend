import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function EmployeeHome() {
  const [stats, setStats] = useState({ totalCustomers: 0, pendingReviews: 0, approvedToday: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const token = localStorage.getItem('token');

    if (!token || user?.role !== 'employee') {
      navigate('/login');
      return;
    }

    fetchStats();
  }, [navigate]);

  const fetchStats = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL || 'https://cmsbackend-jfqk.onrender.com'}/api/customers`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const customers = response.data;
      const pendingReviews = customers.filter(customer => customer.status === 'pending').length;
      const today = new Date().toDateString();
      const approvedToday = customers.filter(customer =>
        customer.status === 'approved' &&
        new Date(customer.updatedAt).toDateString() === today
      ).length;

      setStats({
        totalCustomers: customers.length,
        pendingReviews,
        approvedToday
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
        Loading employee dashboard...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Welcome Header */}
      <div style={{
        background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
        color: 'white',
        padding: '60px 40px',
        borderRadius: '20px',
        textAlign: 'center',
        marginBottom: '40px',
        boxShadow: '0 10px 30px rgba(40, 167, 69, 0.3)'
      }}>
        <div style={{ fontSize: '80px', marginBottom: '20px' }}>👨‍💼</div>
        <h1 style={{
          fontSize: '36px',
          fontWeight: '700',
          margin: '0 0 15px 0'
        }}>
          Employee Workspace
        </h1>
        <p style={{
          fontSize: '18px',
          margin: '0',
          opacity: '0.9'
        }}>
          Manage customer registrations, process applications, and maintain service excellence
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
          <div style={{ fontSize: '50px', marginBottom: '15px', color: '#28a745' }}>📋</div>
          <h3 style={{ fontSize: '28px', fontWeight: '700', margin: '0 0 10px 0', color: '#2c3e50' }}>
            {stats.totalCustomers}
          </h3>
          <p style={{ fontSize: '16px', color: '#6c757d', margin: 0 }}>Total Registrations</p>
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
            {stats.pendingReviews}
          </h3>
          <p style={{ fontSize: '16px', color: '#6c757d', margin: 0 }}>Pending Reviews</p>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '15px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
          textAlign: 'center',
          border: '1px solid #e9ecef'
        }}>
          <div style={{ fontSize: '50px', marginBottom: '15px', color: '#17a2b8' }}>✅</div>
          <h3 style={{ fontSize: '28px', fontWeight: '700', margin: '0 0 10px 0', color: '#2c3e50' }}>
            {stats.approvedToday}
          </h3>
          <p style={{ fontSize: '16px', color: '#6c757d', margin: 0 }}>Approved Today</p>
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
          borderBottom: '2px solid #28a745',
          paddingBottom: '15px'
        }}>
          ⚡ Quick Actions
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px'
        }}>
          <Link
            to="/customer/form"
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
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>➕</div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 10px 0' }}>
              Register Customer
            </h3>
            <p style={{ fontSize: '14px', margin: 0, opacity: '0.9' }}>
              Add new customer registration
            </p>
          </Link>

          <Link
            to="/employee/dashboard"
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
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>📋</div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 10px 0' }}>
              Review Applications
            </h3>
            <p style={{ fontSize: '14px', margin: 0, opacity: '0.9' }}>
              Process pending registrations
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
              Performance Reports
            </h3>
            <p style={{ fontSize: '14px', margin: 0 }}>
              View your activity reports (Coming Soon)
            </p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '15px',
        boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{
          color: '#2c3e50',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          📈 Today's Summary
        </h3>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px'
        }}>
          <div style={{
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '10px',
            textAlign: 'center',
            border: '1px solid #e9ecef'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '10px' }}>🎯</div>
            <h4 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 5px 0', color: '#2c3e50' }}>
              Focus on Quality
            </h4>
            <p style={{ fontSize: '14px', color: '#6c757d', margin: 0 }}>
              Review each application thoroughly
            </p>
          </div>

          <div style={{
            padding: '20px',
            backgroundColor: '#e8f5e8',
            borderRadius: '10px',
            textAlign: 'center',
            border: '1px solid #c3e6cb'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '10px' }}>⚡</div>
            <h4 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 5px 0', color: '#2c3e50' }}>
              Process Efficiently
            </h4>
            <p style={{ fontSize: '14px', color: '#6c757d', margin: 0 }}>
              {stats.pendingReviews} applications awaiting review
            </p>
          </div>

          <div style={{
            padding: '20px',
            backgroundColor: '#fff3cd',
            borderRadius: '10px',
            textAlign: 'center',
            border: '1px solid #ffeaa7'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '10px' }}>🏆</div>
            <h4 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 5px 0', color: '#2c3e50' }}>
              Great Work!
            </h4>
            <p style={{ fontSize: '14px', color: '#6c757d', margin: 0 }}>
              {stats.approvedToday} approvals completed today
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
