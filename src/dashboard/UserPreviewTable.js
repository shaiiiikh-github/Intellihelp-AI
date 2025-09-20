import React from 'react';
import { Link } from 'react-router-dom';

const UserPreviewTable = ({ users }) => {
  return (
    <table className="users-table preview">
      <thead>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>{user.role}</td>
            <td>
              <span className={`status-badge ${user.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                {user.status}
              </span>
            </td>
            <td>
              <Link to="/users" className="edit-btn">Manage</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserPreviewTable;