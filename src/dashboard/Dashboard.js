import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../AppContext';
import StatCard from './StatCard';
import UserPreviewTable from './UserPreviewTable';
import RecentUploads from './RecentUploads';
import './dashboard.css';
import { FiTrendingUp, FiAlertTriangle, FiClock } from 'react-icons/fi';

const Dashboard = () => {
  const { users } = useAppContext();

  return (
    <div className="dashboard-content">
      <div className="dashboard-grid">
        <StatCard
          icon={<FiTrendingUp />} title="Queries Solved" value="1,245"
          change="12% increase" changeType="positive"
        />
        
        
        <div className="grid-col-span-2">
          <RecentUploads />
        </div>
        <div className="grid-col-span-2">
          <div className="user-management-card">
            <div className="card-header">
              <h3>User Management</h3>
              <Link to="/users" className="view-all-link">View All</Link>
            </div>
            <UserPreviewTable users={users.slice(0, 3)} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;