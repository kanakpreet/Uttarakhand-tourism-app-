// Mock authentication service
const users = [
  { id: 1, legalId: 'ID12345', username: 'user1', password: 'password123' },
  { id: 2, legalId: 'ID67890', username: 'user2', password: 'password456' }
];

export const login = (legalId, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find(u => u.legalId === legalId && u.password === password);
      if (user) {
        // Remove password before returning user data
        const { password, ...userWithoutPassword } = user;
        resolve({ success: true, user: userWithoutPassword });
      } else {
        reject(new Error('Invalid legal ID or password'));
      }
    }, 1000);
  });
};

export const signup = (legalId, username, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Check if legal ID or username already exists
      const existingUser = users.find(u => u.legalId === legalId || u.username === username);
      if (existingUser) {
        reject(new Error('Legal ID or username already exists'));
      } else {
        // Create new user
        const newUser = {
          id: users.length + 1,
          legalId,
          username,
          password
        };
        users.push(newUser);
        const { password, ...userWithoutPassword } = newUser;
        resolve({ success: true, user: userWithoutPassword });
      }
    }, 1000);
  });
};

export const logout = () => {
  // In a real app, this would clear the auth token
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 500);
  });
};