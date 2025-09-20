import React, { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';

const UserDetailPanel = ({ user, machines, onAssign, onClose }) => {
  const [selectedMachineId, setSelectedMachineId] = useState('');

  useEffect(() => {
    setSelectedMachineId(user?.assignedMachine || '');
  }, [user]);

  if (!user) return null;

  const handleSave = () => {
    onAssign(user.id, selectedMachineId);
  };

  return (
    <>
      <div className="panel-overlay" onClick={onClose}></div>
      <div className={`user-detail-panel open`}>
        <header className="panel-header">
          <h3>User Details</h3>
          <button className="close-btn" onClick={onClose}><FiX /></button>
        </header>

        <div className="panel-content">
          <div className="detail-group">
            <label>Name</label>
            <p>{user.name}</p>
          </div>
          <div className="detail-group">
            <label>Email</label>
            <p>{user.email}</p>
          </div>
          <div className="detail-group">
            <label>Qualifications</label>
            <p>{user.qualifications}</p>
          </div>
          <div className="detail-group">
            <label>Assign as Team Leader for</label>
            <select
              value={selectedMachineId}
              onChange={(e) => setSelectedMachineId(e.target.value)}
            >
              <option value="">-- Not Assigned --</option>
              {machines.map(machine => (
                <option key={machine.id} value={machine.id}>{machine.name}</option>
              ))}
            </select>
          </div>
        </div>

        <footer className="panel-footer">
          <button className="btn-save" onClick={handleSave}>Save Assignment</button>
        </footer>
      </div>
    </>
  );
};

export default UserDetailPanel;