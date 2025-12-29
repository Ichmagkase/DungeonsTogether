import { getAuth } from "firebase/auth";

/**
 * Add a new user to the backend by userId
 * @param { string } userId - The userID of the user from Firebase
 */
export default async function AddUser(userId: string): Promise<void> {
  const auth = getAuth();
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    const apiPrefix = import.meta.env.VITE_API_PREFIX;
    const url = apiPrefix + "/api/add-user"
    return await fetch(url, {
      method: 'POST',
      body: JSON.stringify({ "user-id": userId }),
      headers: {
        'Content-type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
      .then((response) => {
        console.log("Response: ", response)
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        console.log("/api/add-user request sent successfully")
      });
  }
}
