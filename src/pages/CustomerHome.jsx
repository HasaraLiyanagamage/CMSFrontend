import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function CustomerHome() {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const token = localStorage.getItem('token');

    if (!token || user?.role !== 'customer') {
      navigate('/login');
      return;
    }

    fetchCustomerData();
  }, [navigate]);

  const fetchCustomerData = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL || 'https://cmsbackend-jfqk.onrender.com'}/api/customers/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCustomer(response.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setCustomer(null);
      } else {
        console.error('Error fetching customer data:', err);
      }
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
        Loading customer dashboard...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Welcome Header */}
      <div style={{
        background: 'linear-gradient(135deg, #17a2b8 0%, #007bff 100%)',
        color: 'white',
        padding: '60px 40px',
        borderRadius: '20px',
        textAlign: 'center',
        marginBottom: '40px',
        boxShadow: '0 10px 30px rgba(23, 162, 184, 0.3)'
      }}>
        <div style={{ fontSize: '80px', marginBottom: '20px' }}>🏢</div>
        <h1 style={{
          fontSize: '36px',
          fontWeight: '700',
          margin: '0 0 15px 0'
        }}>
          Customer Portal
        </h1>
        <p style={{
          fontSize: '18px',
          margin: '0',
          opacity: '0.9'
        }}>
          Track your registration status and access Sri Lanka Customs services
        </p>
      </div>

      {!customer ? (
        /* No Registration State */
        <div style={{
          backgroundColor: 'white',
          padding: '50px',
          borderRadius: '15px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
          textAlign: 'center',
          marginBottom: '40px'
        }}>
          <div style={{ fontSize: '60px', marginBottom: '20px' }}>📝</div>
          <h2 style={{ color: '#2c3e50', marginBottom: '15px' }}>
            Welcome to Sri Lanka Customs
          </h2>
          <p style={{
            fontSize: '16px',
            color: '#6c757d',
            marginBottom: '30px',
            lineHeight: '1.6'
          }}>
            You haven't submitted your registration yet. Please contact your company's
            administrator or employee to register your business with Sri Lanka Customs.
          </p>

          <div style={{
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '10px',
            marginBottom: '30px',
            border: '1px solid #e9ecef'
          }}>
            <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>📋 Registration Process</h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px',
              textAlign: 'left'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#007bff',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  margin: '0 auto 10px auto'
                }}>1</div>
                <h4 style={{ fontSize: '14px', margin: '0 0 5px 0', color: '#2c3e50' }}>Contact Employee</h4>
                <p style={{ fontSize: '12px', color: '#6c757d', margin: 0 }}>
                  Reach out to your company's customs employee
                </p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#28a745',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  margin: '0 auto 10px auto'
                }}>2</div>
                <h4 style={{ fontSize: '14px', margin: '0 0 5px 0', color: '#2c3e50' }}>Submit Documents</h4>
                <p style={{ fontSize: '12px', color: '#6c757d', margin: 0 }}>
                  Provide required business documentation
                </p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#ffc107',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  margin: '0 auto 10px auto'
                }}>3</div>
                <h4 style={{ fontSize: '14px', margin: '0 0 5px 0', color: '#2c3e50' }}>Get Approved</h4>
                <p style={{ fontSize: '12px', color: '#6c757d', margin: 0 }}>
                  Receive approval and access customs services
                </p>
              </div>
            </div>
          </div>

          <div style={{
            padding: '20px',
            backgroundColor: '#d1ecf1',
            borderRadius: '10px',
            border: '1px solid #bee5eb'
          }}>
            <h4 style={{ color: '#0c5460', marginBottom: '10px' }}>💡 Need Help?</h4>
            <p style={{ fontSize: '14px', color: '#0c5460', margin: 0 }}>
              Contact your company's designated customs employee or administrator for assistance with registration.
            </p>
          </div>
        </div>
      ) : (
        /* Has Registration State */
        <>
          {/* Status Card */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
            marginBottom: '30px',
            border: '1px solid #e9ecef'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '20px'
            }}>
              <div>
                <h2 style={{ color: '#2c3e50', marginBottom: '5px' }}>
                  Welcome back, {customer.basicInfo?.companyName}!
                </h2>
                <p style={{ color: '#6c757d', margin: 0 }}>
                  Registration Owner: {customer.ownerDetails?.ownerName}
                </p>
              </div>

              <div style={{
                padding: '15px 25px',
                borderRadius: '25px',
                fontSize: '14px',
                fontWeight: '600',
                textAlign: 'center',
                minWidth: '120px',
                backgroundColor:
                  customer.status === 'approved' ? '#d4edda' :
                  customer.status === 'rejected' ? '#f8d7da' :
                  '#fff3cd',
                color:
                  customer.status === 'approved' ? '#155724' :
                  customer.status === 'rejected' ? '#721c24' :
                  '#856404',
                border: `1px solid ${
                  customer.status === 'approved' ? '#c3e6cb' :
                  customer.status === 'rejected' ? '#f5c6cb' :
                  '#ffeaa7'
                }`
              }}>
                {customer.status === 'approved' && '✅ Approved'}
                {customer.status === 'rejected' && '❌ Rejected'}
                {customer.status === 'pending' && '⏳ Under Review'}
              </div>
            </div>
          </div>

          {/* Status Messages */}
          {customer.status === 'pending' && (
            <div style={{
              backgroundColor: '#fff3cd',
              color: '#856404',
              padding: '20px',
              borderRadius: '10px',
              marginBottom: '30px',
              border: '1px solid #ffeaa7',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '24px', marginBottom: '10px' }}>⏳</div>
              <h3 style={{ marginBottom: '10px' }}>Registration Under Review</h3>
              <p style={{ margin: 0 }}>
                Your registration is currently being reviewed by our team. You will be notified once a decision is made.
              </p>
            </div>
          )}

          {customer.status === 'approved' && (
            <div style={{
              backgroundColor: '#d4edda',
              color: '#155724',
              padding: '20px',
              borderRadius: '10px',
              marginBottom: '30px',
              border: '1px solid #c3e6cb',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '24px', marginBottom: '10px' }}>🎉</div>
              <h3 style={{ marginBottom: '10px' }}>Registration Approved!</h3>
              <p style={{ margin: 0 }}>
                Congratulations! Your business is now registered with Sri Lanka Customs. You can now access all customs services.
              </p>
            </div>
          )}

          {customer.status === 'rejected' && (
            <div style={{
              backgroundColor: '#f8d7da',
              color: '#721c24',
              padding: '20px',
              borderRadius: '10px',
              marginBottom: '30px',
              border: '1px solid #f5c6cb',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '24px', marginBottom: '10px' }}>⚠️</div>
              <h3 style={{ marginBottom: '10px' }}>Registration Needs Attention</h3>
              <p style={{ margin: 0 }}>
                Your registration requires additional information or corrections. Please contact your administrator for assistance.
              </p>
            </div>
          )}

          {/* Registration Details */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{
              color: '#2c3e50',
              marginBottom: '25px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              📋 Registration Details
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '30px'
            }}>
              <div>
                <h4 style={{ color: '#2c3e50', marginBottom: '15px', borderBottom: '2px solid #17a2b8', paddingBottom: '8px' }}>
                  🏢 Business Information
                </h4>
                <div style={{ lineHeight: '2' }}>
                  <p><strong>Company Name:</strong> {customer.basicInfo?.companyName || 'N/A'}</p>
                  <p><strong>Registration Number:</strong> {customer.basicInfo?.businessRegistrationNumber || 'N/A'}</p>
                  <p><strong>Phone:</strong> {customer.basicInfo?.phone || 'N/A'}</p>
                  <p><strong>Email:</strong> {customer.basicInfo?.email || 'N/A'}</p>
                </div>
              </div>

              <div>
                <h4 style={{ color: '#2c3e50', marginBottom: '15px', borderBottom: '2px solid #17a2b8', paddingBottom: '8px' }}>
                  👤 Owner Information
                </h4>
                <div style={{ lineHeight: '2' }}>
                  <p><strong>Owner Name:</strong> {customer.ownerDetails?.ownerName || 'N/A'}</p>
                  <p><strong>NIC Number:</strong> {customer.ownerDetails?.ownerNIC || 'N/A'}</p>
                  <p><strong>Phone:</strong> {customer.ownerDetails?.ownerPhone || 'N/A'}</p>
                  <p><strong>Address:</strong> {customer.ownerDetails?.ownerAddress || 'N/A'}</p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '30px', textAlign: 'center' }}>
              <p style={{ color: '#6c757d', fontSize: '14px' }}>
                <strong>Submitted on:</strong> {new Date(customer.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              <p style={{ color: '#6c757d', fontSize: '14px' }}>
                <strong>Last updated:</strong> {new Date(customer.updatedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
