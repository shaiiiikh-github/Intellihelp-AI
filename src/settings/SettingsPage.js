import React from 'react';
import './settings.css';
import { useAppContext } from '../AppContext';
import { FaSlack, FaMicrosoft } from 'react-icons/fa';

const SettingsPage = () => {
  const { companyName, setCompanyName, logoUrl, setLogoUrl } = useAppContext();

  const handleLogoChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setLogoUrl(URL.createObjectURL(file));
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-grid">
        <div className="settings-card">
          <div className="settings-card-header"><h3>General</h3></div>
          <div className="settings-card-body">
            <div className="form-group">
              <label htmlFor="companyName">Company Name</label>
              <input
                type="text"
                id="companyName"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="companyLogo">Company Logo</label>
              <input type="file" id="companyLogo" accept="image/*" onChange={handleLogoChange} />
              {logoUrl && (
                <div className="logo-preview-container">
                  <p>Logo Preview:</p>
                  <img src={logoUrl} alt="Logo Preview" className="logo-preview" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-card-header"><h3>Integrations</h3></div>
          <div className="settings-card-body">
            <ul className="integration-list">
              <li className="integration-item">
                <div className="integration-info">
                  <FaSlack className="icon" style={{color: '#4A154B'}} />
                  <span>Slack</span>
                </div>
                <button className="connect-btn">Connect</button>
              </li>
              <li className="integration-item">
                <div className="integration-info">
                  <FaMicrosoft className="icon" style={{color: '#0078D4'}}/>
                  <span>Microsoft Teams</span>
                </div>
                <button className="connect-btn">Connect</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;