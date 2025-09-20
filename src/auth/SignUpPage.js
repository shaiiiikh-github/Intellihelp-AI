import React, { useState } from 'react';
import './auth.css';

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'Engineering', // Default value
    phone: '',
    empId: '',
    password: '',
    confirmPassword: '',
    adminCode: ''
  });

  const [role, setRole] = useState('employee'); // 'employee' or 'admin'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (role === 'admin' && formData.adminCode !== 'SECRET123') {
      // In a real app, this code would be validated on the server
      alert("Invalid Admin Registration Code.");
      return;
    }

    // On successful signup
    console.log("New User Signed Up:", { ...formData, role });
    alert(`Successfully created account for ${formData.name} as an ${role}!`);
    // Here you would typically send the data to a server
  };

  return (
    <div className="auth-container">
      <div className="auth-form-card">
        <div className="auth-header">
          <h2>Create Your Account</h2>
          <p>Get started with Your Intellihelp-AI</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group full-width">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" name="name" onChange={handleChange} required />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="empId">Employee ID</label>
              <input type="text" id="empId" name="empId" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <select id="department" name="department" value={formData.department} onChange={handleChange}>
                <option value="Engineering">Engineering</option>
                <option value="Sales">Sales</option>
                <option value="Marketing">Marketing</option>
                <option value="HR">Human Resources</option>
                <option value="Support">Support</option>
              </select>
            </div>
          </div>

          <div className="form-group full-width role-selector">
            <div className="role-option">
              <input type="radio" id="employee" name="role" value="employee" checked={role === 'employee'} onChange={() => setRole('employee')} />
              <label htmlFor="employee">Employee</label>
            </div>
            <div className="role-option">
              <input type="radio" id="admin" name="role" value="admin" checked={role === 'admin'} onChange={() => setRole('admin')} />
              <label htmlFor="admin">Admin</label>
            </div>
          </div>

          <div className={`form-group full-width admin-code-field ${role === 'admin' ? 'visible' : ''}`}>
            <label htmlFor="adminCode">Admin Registration Code</label>
            <input type="text" id="adminCode" name="adminCode" onChange={handleChange} placeholder="Enter secret code to register as admin" />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" name="password" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input type="password" id="confirmPassword" name="confirmPassword" onChange={handleChange} required />
            </div>
          </div>

          <button type="submit" className="submit-btn">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default SignUpPage;