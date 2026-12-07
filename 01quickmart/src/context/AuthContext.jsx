import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on start
  useEffect(() => {
    const savedUser = localStorage.getItem("quickmart-user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  
  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem("quickmart-users") || "[]");

    
    if (users.find((u) => u.email === email)) {
      throw new Error("Email already registered");
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password, // In real app → never store plain password
    };

    users.push(newUser);
    localStorage.setItem("quickmart-users", JSON.stringify(users));

    // Auto login after signup
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem("quickmart-user", JSON.stringify(userWithoutPassword));

    return userWithoutPassword;
  };

  // Login
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("quickmart-users") || "[]");
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!foundUser) {
      throw new Error("Invalid email or password");
    }

    const { password: _, ...userWithoutPassword } = foundUser;
    setUser(userWithoutPassword);
    localStorage.setItem("quickmart-user", JSON.stringify(userWithoutPassword));

    return userWithoutPassword;
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("quickmart-user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}