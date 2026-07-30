import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loginRequest, logoutRequest, readStoredSession } from "../../shared/api/auth-api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    const session = readStoredSession();
    setUser(session);
    setIsInitializing(false);
  }, []); 

  const value = useMemo(
    () => ({ 
      isInitializing,
      isAuthenticating,
      isAuthenticated: Boolean(user), 
      user,
      async login(payload) {
        setIsAuthenticating(true);
        try {
          const nextUser = await loginRequest(payload); 
          setUser(nextUser);
        } finally {
          setIsAuthenticating(false);
        }
      },
      async logout() {
        setIsAuthenticating(true);
        try {
          await logoutRequest(); 
          setUser(null);
        } finally {
          setIsAuthenticating(false);
        }
      },
    }),
    [isInitializing, isAuthenticating, user]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);