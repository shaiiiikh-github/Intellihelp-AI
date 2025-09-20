import React from 'react';

const UserTable = ({ users, machines, onManage }) => {
  const getMachineName = (machineId) => {
    if (!machineId) return <span style={{ color: '#aaa' }}>N/A</span>;
    const machine = machines.find(m => m.id === machineId);
    return machine ? machine.name : 'Unknown Machine';
  };

  return (
    <div className="users-table-container">
      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Assigned To (Team Leader)</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.role}</td>
              <td>{getMachineName(user.assignedMachine)}</td>
              <td>
                <span className={`status-badge ${user.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                  {user.status}
                </span>
              </td>
              <td>
                <button className="edit-btn" onClick={() => onManage(user)}>Manage</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;