import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user-1',
    email: 'user@example.com',
    subscriptionStatus: 'free', // 'free' or 'premium'
    createdAt: new Date().toISOString()
  });

  const upgradeTopremium = () => {
    setUser(prev => ({ ...prev, subscriptionStatus: 'premium' }));
  };

  const isPremium = user.subscriptionStatus === 'premium';

  return (
    <UserContext.Provider value={{ user, upgradeTopremium, isPremium }}>
      {children}
    </UserContext.Provider>
  );
};