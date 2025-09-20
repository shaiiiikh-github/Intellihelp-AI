import React from 'react';

const StatCard = ({ icon, title, value, change, changeType }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-icon">{icon}</div>
      <div className="stat-card-info">
        <span className="title">{title}</span>
        <span className="value">{value}</span>
        <span className={`change ${changeType}`}>{change}</span>
      </div>
    </div>
  );
};

export default StatCard;