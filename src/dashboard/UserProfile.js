import React, { useState, useEffect, useRef } from 'react';
import { FiLogOut, FiTrash2, FiChevronDown, FiUserX } from 'react-icons/fi';

const UserProfile = ({ user, allUsers, onUpdateUsers, companyName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isRemoveListOpen, setIsRemoveListOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setIsRemoveListOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user || !user.name) {
    return null;
  }

  const handleDeleteUser = (userToDelete) => {
    const confirmation = window.confirm(
      `Do you want to permanently delete ${userToDelete.name} from '${companyName}'?`
    );
    if (confirmation) {
      onUpdateUsers(currentUsers => currentUsers.filter(u => u.id !== userToDelete.id));
    }
  };

  return (
    <div className="user-profile" ref={dropdownRef}>
      <button className="profile-avatar" onClick={() => setIsOpen(!isOpen)}>
        {user.name.charAt(0)}
      </button>

      {isOpen && (
        <div className="profile-dropdown">
          <div className="dropdown-header">
            <div className="avatar-large">{user.name.charAt(0)}</div>
            <div className="user-details">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </div>
          </div>
          <ul className="dropdown-menu">
            <li onClick={() => setIsRemoveListOpen(!isRemoveListOpen)}>
              <div className="menu-item">
                <FiUserX /> Remove Member <FiChevronDown />
              </div>
            </li>
            {isRemoveListOpen && (
              <div className="remove-member-list">
                {allUsers
                  .filter(u => u.id !== user.id)
                  .map(u => (
                    <div key={u.id} className="remove-item">
                      <span>{u.name}</span>
                      <button onClick={() => handleDeleteUser(u)} className="delete-btn">
                        <FiTrash2 />
                      </button>
                    </div>
                  ))}
              </div>
            )}
            <li>
              <button className="signout-btn"><FiLogOut /> Sign Out</button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default UserProfile;