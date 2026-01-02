import React, { useContext, useState, useEffect } from "react"
import { type User } from "firebase/auth";
import { doOnAuthStateChanged } from "@/services/firebase/firebase-auth-api";

/**
 * Represents a basic AuthContext for the current session 
 */
interface AuthContextType {
  currentUser: User | null;
  userLoggedIn: boolean;
  loading: boolean;
}

// Create the context with AuthContextType 
const AuthContext = React.createContext<AuthContextType | null>(null);

/**
 * useAuth returns the current auth context
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function useRequiredUser() {
  const auth = useAuth();
  const user = auth.currentUser;
  if (!user) {
    throw new Error("useRequiredUser used in a public component");
  }
  return user;
}

/**
 * AuthProvider is a React component that provides AuthContext to the session 
 * @param { children }
 *     children React nodes 
 * @returns AuthProvider component
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true)

  // Auth State listener
  useEffect(() => {
    // Keeping initializeUser inside here prevents from stale closures
    const initializeUser = async (user: User | null): Promise<void> => {
      if (user) {
        setCurrentUser(user);
        setUserLoggedIn(true);
      } else {
        setCurrentUser(null);
        setUserLoggedIn(false);
      }
      setLoading(false);
    }
    const unsubscribe = doOnAuthStateChanged(initializeUser);
    return unsubscribe;
  }, [])

  // The payload getting delivered by useAuth()
  const value = {
    currentUser,
    userLoggedIn,
    loading
  }

  // Inject value into the component tree, and provide the context to as long as its not loading
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

