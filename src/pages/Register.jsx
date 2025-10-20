import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer'
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSuccess('');
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL || 'https://cmsbackend-jfqk.onrender.com'}/api/auth/register`, formData);
      console.log('Registration successful:', response.data);
      setSuccess('Registration successful! Please login with your credentials.');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      console.error('Registration error:', err);
      if (err.response?.data?.msg) {
        setErrors({ general: err.response.data.msg });
      } else if (err.response?.data?.msg && err.response.data.msg.includes('already exists')) {
        setErrors({ general: 'An account with this email already exists. Please use a different email or try logging in.' });
      } else if (err.response?.status === 400) {
        setErrors({ general: 'Please check your input and try again.' });
      } else if (err.response?.status === 500) {
        setErrors({ general: 'Server error. Please try again later.' });
      } else if (err.code === 'NETWORK_ERROR' || err.message === 'Network Error') {
        setErrors({ general: 'Network error. Please check if the server is running.' });
      } else {
        setErrors({ general: 'An unexpected error occurred. Please try again.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        padding: '50px 40px',
        width: '100%',
        maxWidth: '500px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute',
          top: '-50px',
          left: '-50px',
          width: '150px',
          height: '150px',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          borderRadius: '50%',
          opacity: '0.1'
        }} />

        <div style={{textAlign: 'center', marginBottom: '40px'}}>
          <div style={{fontSize: '50px', marginBottom: '15px'}}>📝</div>
          <h1 style={{
            color: '#2c3e50',
            margin: '0 0 10px 0',
            fontSize: '28px',
            fontWeight: '600'
          }}>
            Create Account
          </h1>
          <p style={{
            color: '#7f8c8d',
            margin: '0',
            fontSize: '16px'
          }}>
            Join our Customer Management System
          </p>
        </div>

        {errors.general && (
          <div style={{
            backgroundColor: '#fee',
            color: '#c53030',
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '25px',
            borderLeft: '4px solid #e53e3e',
            fontSize: '14px'
          }}>
            ⚠️ {errors.general}
          </div>
        )}

        {success && (
          <div style={{
            backgroundColor: '#f0fff4',
            color: '#38a169',
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '25px',
            borderLeft: '4px solid #48bb78',
            fontSize: '14px'
          }}>
            ✅ {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{marginBottom: '20px'}}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#2c3e50',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder='Enter your full name'
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '15px 16px',
                border: `2px solid ${errors.name ? '#e53e3e' : '#e2e8f0'}`,
                borderRadius: '10px',
                fontSize: '16px',
                transition: 'all 0.3s ease',
                outline: 'none',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = errors.name ? '#e53e3e' : '#667eea'}
              onBlur={(e) => e.target.style.borderColor = errors.name ? '#e53e3e' : '#e2e8f0'}
            />
            {errors.name && <div style={{ color: '#e53e3e', fontSize: '12px', marginTop: '5px' }}>{errors.name}</div>}
          </div>

          <div style={{marginBottom: '20px'}}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#2c3e50',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder='Enter your email'
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '15px 16px',
                border: `2px solid ${errors.email ? '#e53e3e' : '#e2e8f0'}`,
                borderRadius: '10px',
                fontSize: '16px',
                transition: 'all 0.3s ease',
                outline: 'none',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = errors.email ? '#e53e3e' : '#667eea'}
              onBlur={(e) => e.target.style.borderColor = errors.email ? '#e53e3e' : '#e2e8f0'}
            />
            {errors.email && <div style={{ color: '#e53e3e', fontSize: '12px', marginTop: '5px' }}>{errors.email}</div>}
          </div>

          <div style={{marginBottom: '20px'}}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#2c3e50',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder='Create a password (min 6 characters)'
              value={formData.password}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '15px 16px',
                border: `2px solid ${errors.password ? '#e53e3e' : '#e2e8f0'}`,
                borderRadius: '10px',
                fontSize: '16px',
                transition: 'all 0.3s ease',
                outline: 'none',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = errors.password ? '#e53e3e' : '#667eea'}
              onBlur={(e) => e.target.style.borderColor = errors.password ? '#e53e3e' : '#e2e8f0'}
            />
            {errors.password && <div style={{ color: '#e53e3e', fontSize: '12px', marginTop: '5px' }}>{errors.password}</div>}
          </div>

          <div style={{marginBottom: '30px'}}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#2c3e50',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Account Type
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '15px 16px',
                border: '2px solid #e2e8f0',
                borderRadius: '10px',
                fontSize: '16px',
                backgroundColor: 'white',
                cursor: 'pointer',
                outline: 'none',
                transition: 'border-color 0.3s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
            >
              <option value='customer'>👤 Customer</option>
              <option value='employee'>👨‍💼 Employee</option>
              <option value='admin'>👑 Admin</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '16px',
              background: loading
                ? 'linear-gradient(135deg, #a0aec0 0%, #718096 100%)'
                : 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: loading ? 'none' : '0 4px 15px rgba(72, 187, 120, 0.3)',
              transform: loading ? 'none' : 'translateY(0)',
              opacity: loading ? 0.7 : 1
            }}
            onMouseEnter={(e) => !loading && (e.target.style.transform = 'translateY(-2px)')}
            onMouseLeave={(e) => !loading && (e.target.style.transform = 'translateY(0)')}
          >
            {loading ? (
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <div style={{
                  width: '20px',
                  height: '20px',
                  border: '2px solid transparent',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginRight: '10px'
                }} />
                Creating Account...
              </div>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <div style={{
          textAlign: 'center',
          marginTop: '30px',
          paddingTop: '20px',
          borderTop: '1px solid #e2e8f0'
        }}>
          <p style={{color: '#7f8c8d', fontSize: '14px'}}>
            Already have an account?{' '}
            <Link to="/login" style={{
              color: '#667eea',
              textDecoration: 'none',
              fontWeight: '500',
              transition: 'color 0.3s ease'
            }}>
              Sign in here
            </Link>
          </p>
        </div>

        {/* Add CSS animation */}
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
}