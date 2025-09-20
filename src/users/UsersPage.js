import React, { useState } from 'react';
import { useAppContext } from '../AppContext';
import UserTable from './UserTable';
import UserDetailPanel from './UserDetailPanel';
import './users.css';

const UsersPage = () => {
  const { users, setUsers, machines } = useAppContext();
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleManageClick = (user) => {
    setSelectedUser(user);
    setIsPanelOpen(true);
  };

  const handleClosePanel = () => {
    setIsPanelOpen(false);
    setSelectedUser(null);
  };

  const handleAssignMachine = (userId, machineId) => {
    setUsers(users.map(user =>
      user.id === userId ? { ...user, assignedMachine: machineId || null } : user
    ));
    handleClosePanel();
  };

  return (
    <div className="users-page">
      <header className="users-page-header">
        <h2>User Management</h2>
        <p>View, edit, and assign users to equipment teams.</p>
      </header>
      
      <UserTable users={users} machines={machines} onManage={handleManageClick} />

      {isPanelOpen && (
        <UserDetailPanel
          user={selectedUser}
          machines={machines}
          onAssign={handleAssignMachine}
          onClose={handleClosePanel}
        />
      )}
    </div>
  );
};

export default UsersPage;