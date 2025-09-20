import React from 'react';
import { FiFileText } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const RecentUploads = () => {
  return (
    <div className="recent-uploads-card">
      <div className="card-header">
        <h3>Recent Uploads</h3>
        <Link to="/documents" className="view-all-link">View All</Link>
      </div>
      <ul className="uploads-list">
        <li><FiFileText /> <span>Q4 Sales Report.pdf</span></li>
        <li><FiFileText /> <span>Marketing Strategy v2.docx</span></li>
        <li><FiFileText /> <span>Compliance Checklist.xlsx</span></li>
      </ul>
    </div>
  );
};

export default RecentUploads;