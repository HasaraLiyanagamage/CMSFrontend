import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function CustomerDashboard() {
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
        // No customer data found, which is normal for new customers
        setCustomer(null);
      } else {
        console.error('Error fetching customer data:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2>Customer Dashboard</h2>

      {!customer ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h3>Welcome to Sri Lanka Customs Customer Portal</h3>
          <p>Your registration status will be displayed here once processed by our team.</p>
          <p style={{color: '#666', fontSize: '14px'}}>
            Contact your company's administrator if you need to register or update your information.
          </p>
        </div>
      ) : (
        <div>
          <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
            <h3>Your Registration Status</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div>
                <strong>Company:</strong> {customer.basicInfo?.companyName || 'N/A'}
              </div>
              <div>
                <strong>Status:</strong>
                <span style={{
                  marginLeft: '10px',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  backgroundColor:
                    customer.status === 'approved' ? '#d4edda' :
                    customer.status === 'rejected' ? '#f8d7da' :
                    '#fff3cd',
                  color:
                    customer.status === 'approved' ? '#155724' :
                    customer.status === 'rejected' ? '#721c24' :
                    '#856404'
                }}>
                  {customer.status}
                </span>
              </div>
              <div>
                <strong>Submitted:</strong> {new Date(customer.createdAt).toLocaleDateString()}
              </div>
              <div>
                <strong>Owner:</strong> {customer.ownerDetails?.ownerName || 'N/A'}
              </div>
            </div>
          </div>

          {customer.status === 'pending' && (
            <div style={{ backgroundColor: '#fff3cd', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
              <p><strong>Status:</strong> Your registration is under review. You will be notified once it's processed.</p>
            </div>
          )}

          {customer.status === 'approved' && (
            <div style={{ backgroundColor: '#d4edda', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
              <p><strong>Congratulations!</strong> Your registration has been approved. You can now use all customs services.</p>
            </div>
          )}

          {customer.status === 'rejected' && (
            <div style={{ backgroundColor: '#f8d7da', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
              <p><strong>Registration Rejected:</strong> Your registration has been rejected. Please contact support for more information.</p>
            </div>
          )}

          <div style={{ marginTop: '30px' }}>
            <h4>Registration Details</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <h5>Basic Information</h5>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li><strong>Business Registration:</strong> {customer.basicInfo?.businessRegistrationNumber || 'N/A'}</li>
                  <li><strong>Tax ID:</strong> {customer.basicInfo?.taxId || 'N/A'}</li>
                  <li><strong>Phone:</strong> {customer.basicInfo?.phone || 'N/A'}</li>
                  <li><strong>Address:</strong> {customer.basicInfo?.address || 'N/A'}</li>
                </ul>
              </div>
              <div>
                <h5>Owner Details</h5>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li><strong>NIC:</strong> {customer.ownerDetails?.ownerNIC || 'N/A'}</li>
                  <li><strong>Passport:</strong> {customer.ownerDetails?.ownerPassport || 'N/A'}</li>
                  <li><strong>Phone:</strong> {customer.ownerDetails?.ownerPhone || 'N/A'}</li>
                  <li><strong>Address:</strong> {customer.ownerDetails?.ownerAddress || 'N/A'}</li>
                </ul>
              </div>
            </div>

            {customer.attachments && customer.attachments.length > 0 && (
              <div style={{ marginTop: '20px' }}>
                <h5>Uploaded Documents ({customer.attachments.length})</h5>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {customer.attachments.map((attachment, index) => (
                    <li key={index}>
                      <a href={`${import.meta.env.VITE_API_URL || 'https://cmsbackend-jfqk.onrender.com/api'}${attachment}`} target="_blank" rel="noopener noreferrer">
                        Document {index + 1}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {customer.declaration && (
              <div style={{ marginTop: '20px' }}>
                <h5>Declaration</h5>
                <p style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px' }}>
                  {customer.declaration}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
