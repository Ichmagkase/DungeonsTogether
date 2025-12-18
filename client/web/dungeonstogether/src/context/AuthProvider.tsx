import React, { useContext, useState, useEffect } from "react"
import { auth } from "@/services/firebase/firebase"
import { onAuthStateChanged, type User } from "firebase/auth";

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
  } return context;
}

/**
 * AuthProvider is a React component that provides AuthContext to the session 
 *
 * @param { children }
 *     represents the entire application (subcomponents of AuthProvider)
 *
 * @returns AuthProvider component
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true)

  const initializeUser = async (user: User | null) => {
    if (user) {
      setCurrentUser({ ...user });
      setUserLoggedIn(true);
    } else {
      setCurrentUser(null);
      setUserLoggedIn(false);
    }
    setLoading(false);
  }

  // Firebase listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, initializeUser);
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

