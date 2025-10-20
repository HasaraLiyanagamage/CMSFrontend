import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function CustomerForm() {
  const [tab, setTab] = useState(1);
  const [formData, setFormData] = useState({
    basicInfo: {
      companyName: '',
      businessRegistrationNumber: '',
      taxId: '',
      address: '',
      city: '',
      postalCode: '',
      country: 'Sri Lanka',
      phone: '',
      fax: '',
      email: '',
      website: '',
      businessType: '',
      yearEstablished: ''
    },
    ownerDetails: {
      ownerName: '',
      ownerNIC: '',
      ownerPassport: '',
      ownerAddress: '',
      ownerPhone: '',
      ownerEmail: '',
      authorizedPerson: '',
      authorizedPersonNIC: '',
      relationship: ''
    },
    declaration: ''
  });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const next = () => setTab(t => Math.min(t + 1, 4));
  const prev = () => setTab(t => Math.max(t - 1, 1));

  const handleBasicInfoChange = (field, value) => {
    setFormData({
      ...formData,
      basicInfo: {
        ...formData.basicInfo,
        [field]: value
      }
    });
    if (errors[`basicInfo.${field}`]) {
      setErrors({
        ...errors,
        [`basicInfo.${field}`]: ''
      });
    }
  };

  const handleOwnerDetailsChange = (field, value) => {
    setFormData({
      ...formData,
      ownerDetails: {
        ...formData.ownerDetails,
        [field]: value
      }
    });
    if (errors[`ownerDetails.${field}`]) {
      setErrors({
        ...errors,
        [`ownerDetails.${field}`]: ''
      });
    }
  };

  const validateTab = (tabNumber) => {
    const newErrors = {};

    if (tabNumber === 1) {
      if (!formData.basicInfo.companyName.trim()) {
        newErrors['basicInfo.companyName'] = 'Company name is required';
      }
      if (!formData.basicInfo.businessRegistrationNumber.trim()) {
        newErrors['basicInfo.businessRegistrationNumber'] = 'Business registration number is required';
      }
      if (!formData.basicInfo.phone.trim()) {
        newErrors['basicInfo.phone'] = 'Phone number is required';
      }
      if (!formData.basicInfo.address.trim()) {
        newErrors['basicInfo.address'] = 'Address is required';
      }
    }

    if (tabNumber === 2) {
      if (!formData.ownerDetails.ownerName.trim()) {
        newErrors['ownerDetails.ownerName'] = 'Owner name is required';
      }
      if (!formData.ownerDetails.ownerNIC.trim()) {
        newErrors['ownerDetails.ownerNIC'] = 'Owner NIC is required';
      }
    }

    if (tabNumber === 4) {
      const declarationCheckbox = document.querySelector('input[type="checkbox"][required]');
      if (!declarationCheckbox || !declarationCheckbox.checked) {
        newErrors.declaration = 'Please confirm the declaration';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextWithValidation = () => {
    if (validateTab(tab)) {
      next();
    }
  };

  const submitForm = async () => {
    const token = localStorage.getItem('token');

    if (!validateTab(4)) {
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('basicInfo', JSON.stringify(formData.basicInfo));
      fd.append('ownerDetails', JSON.stringify(formData.ownerDetails));
      fd.append('declaration', formData.declaration);
      for (const f of files) fd.append('attachments', f);

      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5001'}/api/customers`, fd, {
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'multipart/form-data'
        }
      });
      alert('Customer registration submitted successfully!');
      navigate('/customer/dashboard');
    } catch (err) {
      console.error('Submission error:', err);
      alert(err.response?.data?.msg || err.response?.data?.error || 'Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: '900px',
      margin: '0 auto',
      backgroundColor: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px 40px 30px 40px',
        textAlign: 'center'
      }}>
        <div style={{fontSize: '60px', marginBottom: '15px'}}>🏢</div>
        <h1 style={{
          fontSize: '32px',
          fontWeight: '600',
          margin: '0 0 10px 0'
        }}>
          Customer Registration
        </h1>
        <p style={{
          fontSize: '16px',
          margin: '0',
          opacity: '0.9'
        }}>
          Complete the form below to register as a customer
        </p>
      </div>

      <div style={{padding: '40px'}}>
        {/* Progress Tabs */}
        <div style={{
          display: 'flex',
          marginBottom: '40px',
          borderBottom: '2px solid #e2e8f0',
          position: 'relative'
        }}>
          {[1, 2, 3, 4].map(num => (
            <button
              key={num}
              onClick={() => setTab(num)}
              style={{
                padding: '15px 25px',
                backgroundColor: tab >= num ? '#667eea' : '#f8f9fa',
                color: tab >= num ? 'white' : '#718096',
                border: 'none',
                cursor: 'pointer',
                borderRadius: '10px 10px 0 0',
                fontSize: '14px',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                marginRight: '5px',
                position: 'relative',
                zIndex: tab === num ? 10 : 1
              }}
            >
              <span style={{
                display: 'inline-block',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: tab >= num ? 'white' : '#cbd5e0',
                color: tab >= num ? '#667eea' : '#718096',
                textAlign: 'center',
                lineHeight: '18px',
                fontSize: '12px',
                marginRight: '8px'
              }}>
                {num}
              </span>
              {num === 1 ? 'Basic Info' : num === 2 ? 'Owner Details' : num === 3 ? 'Documents' : 'Declaration'}
            </button>
          ))}
        </div>

        {/* Tab 1: Basic Information */}
        {tab === 1 && (
          <div style={{marginBottom: '30px'}}>
            <h3 style={{
              color: '#2c3e50',
              fontSize: '24px',
              marginBottom: '25px',
              borderBottom: '2px solid #667eea',
              paddingBottom: '10px'
            }}>
              📋 Basic Information
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '20px',
              marginBottom: '20px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Company Name *
                </label>
                <input
                  placeholder='Enter company name'
                  value={formData.basicInfo.companyName}
                  onChange={e => handleBasicInfoChange('companyName', e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: `2px solid ${errors['basicInfo.companyName'] ? '#e53e3e' : '#e2e8f0'}`,
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = errors['basicInfo.companyName'] ? '#e53e3e' : '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = errors['basicInfo.companyName'] ? '#e53e3e' : '#e2e8f0'}
                />
                {errors['basicInfo.companyName'] && <div style={{ color: '#e53e3e', fontSize: '12px', marginTop: '5px' }}>{errors['basicInfo.companyName']}</div>}
              </div>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Business Registration Number *
                </label>
                <input
                  placeholder='Enter registration number'
                  value={formData.basicInfo.businessRegistrationNumber}
                  onChange={e => handleBasicInfoChange('businessRegistrationNumber', e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: `2px solid ${errors['basicInfo.businessRegistrationNumber'] ? '#e53e3e' : '#e2e8f0'}`,
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = errors['basicInfo.businessRegistrationNumber'] ? '#e53e3e' : '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = errors['basicInfo.businessRegistrationNumber'] ? '#e53e3e' : '#e2e8f0'}
                />
                {errors['basicInfo.businessRegistrationNumber'] && <div style={{ color: '#e53e3e', fontSize: '12px', marginTop: '5px' }}>{errors['basicInfo.businessRegistrationNumber']}</div>}
              </div>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Phone Number *
                </label>
                <input
                  placeholder='Enter phone number'
                  value={formData.basicInfo.phone}
                  onChange={e => handleBasicInfoChange('phone', e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: `2px solid ${errors['basicInfo.phone'] ? '#e53e3e' : '#e2e8f0'}`,
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = errors['basicInfo.phone'] ? '#e53e3e' : '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = errors['basicInfo.phone'] ? '#e53e3e' : '#e2e8f0'}
                />
                {errors['basicInfo.phone'] && <div style={{ color: '#e53e3e', fontSize: '12px', marginTop: '5px' }}>{errors['basicInfo.phone']}</div>}
              </div>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Email
                </label>
                <input
                  type="email"
                  placeholder='Enter email address'
                  value={formData.basicInfo.email}
                  onChange={e => handleBasicInfoChange('email', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
            </div>
            <div style={{marginBottom: '20px'}}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#2c3e50',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                Business Address *
              </label>
              <textarea
                placeholder='Enter complete business address'
                value={formData.basicInfo.address}
                onChange={e => handleBasicInfoChange('address', e.target.value)}
                required
                rows={3}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: `2px solid ${errors['basicInfo.address'] ? '#e53e3e' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  fontSize: '16px',
                  transition: 'all 0.3s ease',
                  outline: 'none',
                  resize: 'vertical'
                }}
                onFocus={(e) => e.target.style.borderColor = errors['basicInfo.address'] ? '#e53e3e' : '#667eea'}
                onBlur={(e) => e.target.style.borderColor = errors['basicInfo.address'] ? '#e53e3e' : '#e2e8f0'}
              />
              {errors['basicInfo.address'] && <div style={{ color: '#e53e3e', fontSize: '12px', marginTop: '5px' }}>{errors['basicInfo.address']}</div>}
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '20px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  City
                </label>
                <input
                  placeholder='Enter city'
                  value={formData.basicInfo.city}
                  onChange={e => handleBasicInfoChange('city', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Postal Code
                </label>
                <input
                  placeholder='Enter postal code'
                  value={formData.basicInfo.postalCode}
                  onChange={e => handleBasicInfoChange('postalCode', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Country
                </label>
                <select
                  value={formData.basicInfo.country}
                  onChange={e => handleBasicInfoChange('country', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    backgroundColor: 'white',
                    cursor: 'pointer',
                    outline: 'none',
                    transition: 'border-color 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                >
                  <option value='Sri Lanka'>Sri Lanka</option>
                  <option value='Other'>Other</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Owner Details */}
        {tab === 2 && (
          <div style={{marginBottom: '30px'}}>
            <h3 style={{
              color: '#2c3e50',
              fontSize: '24px',
              marginBottom: '25px',
              borderBottom: '2px solid #667eea',
              paddingBottom: '10px'
            }}>
              👤 Owner Details
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '20px',
              marginBottom: '20px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Owner Full Name *
                </label>
                <input
                  placeholder='Enter owner full name'
                  value={formData.ownerDetails.ownerName}
                  onChange={e => handleOwnerDetailsChange('ownerName', e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: `2px solid ${errors['ownerDetails.ownerName'] ? '#e53e3e' : '#e2e8f0'}`,
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = errors['ownerDetails.ownerName'] ? '#e53e3e' : '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = errors['ownerDetails.ownerName'] ? '#e53e3e' : '#e2e8f0'}
                />
                {errors['ownerDetails.ownerName'] && <div style={{ color: '#e53e3e', fontSize: '12px', marginTop: '5px' }}>{errors['ownerDetails.ownerName']}</div>}
              </div>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Owner NIC Number *
                </label>
                <input
                  placeholder='Enter NIC number'
                  value={formData.ownerDetails.ownerNIC}
                  onChange={e => handleOwnerDetailsChange('ownerNIC', e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: `2px solid ${errors['ownerDetails.ownerNIC'] ? '#e53e3e' : '#e2e8f0'}`,
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = errors['ownerDetails.ownerNIC'] ? '#e53e3e' : '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = errors['ownerDetails.ownerNIC'] ? '#e53e3e' : '#e2e8f0'}
                />
                {errors['ownerDetails.ownerNIC'] && <div style={{ color: '#e53e3e', fontSize: '12px', marginTop: '5px' }}>{errors['ownerDetails.ownerNIC']}</div>}
              </div>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '20px',
              marginBottom: '20px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Owner Phone Number
                </label>
                <input
                  placeholder='Enter phone number'
                  value={formData.ownerDetails.ownerPhone}
                  onChange={e => handleOwnerDetailsChange('ownerPhone', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Authorized Person (if different)
                </label>
                <input
                  placeholder='Enter authorized person name'
                  value={formData.ownerDetails.authorizedPerson}
                  onChange={e => handleOwnerDetailsChange('authorizedPerson', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
            </div>
            <div style={{marginBottom: '20px'}}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#2c3e50',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                Owner Address
              </label>
              <textarea
                placeholder='Enter owner address'
                value={formData.ownerDetails.ownerAddress}
                onChange={e => handleOwnerDetailsChange('ownerAddress', e.target.value)}
                rows={2}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '16px',
                  transition: 'all 0.3s ease',
                  outline: 'none',
                  resize: 'vertical'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>
          </div>
        )}

        {/* Tab 3: Documents */}
        {tab === 3 && (
          <div style={{marginBottom: '30px'}}>
            <h3 style={{
              color: '#2c3e50',
              fontSize: '24px',
              marginBottom: '25px',
              borderBottom: '2px solid #667eea',
              paddingBottom: '10px'
            }}>
              📄 Supporting Documents
            </h3>
            <p style={{
              color: '#718096',
              marginBottom: '30px',
              fontSize: '16px'
            }}>
              Please upload the following required documents:
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '25px'
            }}>
              {[
                { label: 'Business Registration Certificate', required: true },
                { label: 'National ID/Passport of Owner', required: true },
                { label: 'Tax Certificate', required: false },
                { label: 'Other Supporting Documents', required: false }
              ].map((doc, index) => (
                <div key={index} style={{
                  padding: '20px',
                  border: '2px dashed #cbd5e0',
                  borderRadius: '10px',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  backgroundColor: '#f8f9fa'
                }}>
                  <div style={{fontSize: '40px', marginBottom: '10px'}}>
                    {index === 0 ? '🏢' : index === 1 ? '🆔' : index === 2 ? '💰' : '📋'}
                  </div>
                  <label style={{
                    display: 'block',
                    marginBottom: '10px',
                    color: '#2c3e50',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>
                    {doc.label} {doc.required && <span style={{color: '#e53e3e'}}>*</span>}
                  </label>
                  <input
                    type='file'
                    multiple={index === 3}
                    accept='.pdf,.jpg,.jpeg,.png,.doc,.docx'
                    onChange={e => setFiles([...files, ...Array.from(e.target.files)])}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #e2e8f0',
                      borderRadius: '5px',
                      fontSize: '14px'
                    }}
                  />
                </div>
              ))}
            </div>

            {files.length > 0 && (
              <div style={{
                marginTop: '25px',
                padding: '20px',
                backgroundColor: '#f0fff4',
                borderRadius: '10px',
                border: '1px solid #48bb78'
              }}>
                <p style={{
                  color: '#2f855a',
                  fontSize: '16px',
                  fontWeight: '500',
                  marginBottom: '15px'
                }}>
                  ✅ Selected Files ({files.length}):
                </p>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: '10px'
                }}>
                  {files.map((file, index) => (
                    <div key={index} style={{
                      padding: '8px 12px',
                      backgroundColor: 'white',
                      borderRadius: '5px',
                      fontSize: '12px',
                      border: '1px solid #e2e8f0'
                    }}>
                      📄 {file.name}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Declaration */}
        {tab === 4 && (
          <div style={{marginBottom: '30px'}}>
            <h3 style={{
              color: '#2c3e50',
              fontSize: '24px',
              marginBottom: '25px',
              borderBottom: '2px solid #667eea',
              paddingBottom: '10px'
            }}>
              📝 Declaration
            </h3>

            <div style={{
              marginBottom: '25px',
              padding: '25px',
              backgroundColor: '#f8f9fa',
              borderRadius: '10px',
              border: '1px solid #e2e8f0'
            }}>
              <p style={{
                color: '#2c3e50',
                fontSize: '16px',
                fontWeight: '600',
                marginBottom: '15px'
              }}>
                I hereby declare that:
              </p>
              <ul style={{
                marginLeft: '20px',
                color: '#4a5568',
                lineHeight: '1.6'
              }}>
                <li>All information provided in this application is true and accurate</li>
                <li>I am authorized to submit this application on behalf of the business</li>
                <li>All uploaded documents are genuine and valid</li>
                <li>I understand that providing false information may result in legal consequences</li>
                <li>I agree to comply with all Sri Lanka Customs regulations and requirements</li>
              </ul>
            </div>

            <div style={{
              marginBottom: '25px',
              padding: '20px',
              backgroundColor: '#edf2f7',
              borderRadius: '8px',
              border: errors.declaration ? '2px solid #e53e3e' : '2px solid #cbd5e0'
            }}>
              <label style={{
                display: 'flex',
                alignItems: 'flex-start',
                cursor: 'pointer',
                fontSize: '14px',
                color: '#2c3e50'
              }}>
                <input
                  type="checkbox"
                  required
                  style={{
                    marginRight: '10px',
                    marginTop: '2px',
                    transform: 'scale(1.2)'
                  }}
                />
                <span>
                  I confirm that I have read and understood the above declaration *
                  {errors.declaration && <div style={{ color: '#e53e3e', fontSize: '12px', marginTop: '5px' }}>{errors.declaration}</div>}
                </span>
              </label>
            </div>

            <div style={{marginBottom: '20px'}}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#2c3e50',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                Additional Remarks (Optional)
              </label>
              <textarea
                placeholder='Enter any additional remarks or special requirements'
                value={formData.declaration}
                onChange={e => setFormData({...formData, declaration: e.target.value})}
                rows={4}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '16px',
                  transition: 'all 0.3s ease',
                  outline: 'none',
                  resize: 'vertical'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '40px',
          paddingTop: '20px',
          borderTop: '1px solid #e2e8f0'
        }}>
          <button
            onClick={prev}
            disabled={tab === 1}
            style={{
              padding: '12px 30px',
              backgroundColor: tab === 1 ? '#cbd5e0' : '#718096',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: tab === 1 ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              opacity: tab === 1 ? 0.6 : 1
            }}
          >
            ← Previous
          </button>

          {tab < 4 ? (
            <button
              onClick={nextWithValidation}
              style={{
                padding: '12px 30px',
                backgroundColor: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
              }}
            >
              Next →
            </button>
          ) : (
            <button
              onClick={submitForm}
              disabled={loading}
              style={{
                padding: '12px 30px',
                background: loading
                  ? 'linear-gradient(135deg, #a0aec0 0%, #718096 100%)'
                  : 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: loading ? 'none' : '0 4px 15px rgba(72, 187, 120, 0.3)',
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? (
                <div style={{display: 'flex', alignItems: 'center'}}>
                  <div style={{
                    width: '16px',
                    height: '16px',
                    border: '2px solid transparent',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    marginRight: '8px'
                  }} />
                  Submitting...
                </div>
              ) : (
                'Submit Registration ✓'
              )}
            </button>
          )}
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