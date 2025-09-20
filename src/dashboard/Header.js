import React from 'react';
import UserProfile from './UserProfile';
import { useAppContext } from '../AppContext';

const Header = ({ title }) => {
  const { currentUser, users, setUsers, companyName } = useAppContext();

  return (
    <header className="app-header">
      <h2>{title}</h2>
      <UserProfile
        user={currentUser}
        allUsers={users}
        onUpdateUsers={setUsers}
        companyName={companyName}
      />
    </header>
  );
};

export default Header;