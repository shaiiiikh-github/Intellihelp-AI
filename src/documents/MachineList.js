import React from 'react';

const MachineList = ({ machines, onSelectMachine, selectedMachineId }) => {
  return (
    <aside className="machine-list-sidebar">
      <div className="machine-list-header">
        <h2>Equipment</h2>
      </div>
      <ul className="machine-list">
        {machines.map((machine) => (
          <li
            key={machine.id}
            className={`machine-item ${machine.id === selectedMachineId ? 'active' : ''}`}
            onClick={() => onSelectMachine(machine)}
          >
            <p>{machine.name}</p>
            <span>{machine.type}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default MachineList;