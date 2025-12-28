import { useEffect, useState } from "react"
import { type User } from "firebase/auth"
import { auth } from "@/services/firebase/firebase"

export function useUser() {
  const [user, setUser] = useState<User | null>(auth.currentUser);

  useEffect(() => {
    return auth.onAuthStateChanged(setUser)
  }, []);

  return user;
}
