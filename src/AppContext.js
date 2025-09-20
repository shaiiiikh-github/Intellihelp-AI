import React, { createContext, useState, useContext } from 'react';
import { mockUsers } from './users/mockUsers';

const initialMachines = [
  {
    id: 'cnc-001', name: 'CNC Milling Machine', type: 'Model X-500',
    description: 'A 5-axis milling machine for precision parts manufacturing.',
    documents: [{ id: 1, name: 'User Manual.pdf', type: 'PDF Document', url: '#' }],
  },
  {
    id: 'lathe-002', name: 'Industrial Lathe', type: 'Model L-250',
    description: 'Heavy-duty lathe for turning metal and wood components.',
    documents: [{ id: 1, name: 'Operating Instructions.pdf', type: 'PDF Document', url: '#' }],
  },
];

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [companyName, setCompanyName] = useState('EnterpriseAI');
  const [logoUrl, setLogoUrl] = useState(null);
  const [users, setUsers] = useState(mockUsers);
  const [machines, setMachines] = useState(initialMachines);
  const [currentUser] = useState({
    id: 1,
    name: 'Samarth Parmar',
    email: '12302040701156@mbit.edu.in'
  });

  const value = {
    companyName, setCompanyName,
    logoUrl, setLogoUrl,
    users, setUsers,
    machines, setMachines,
    currentUser
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};