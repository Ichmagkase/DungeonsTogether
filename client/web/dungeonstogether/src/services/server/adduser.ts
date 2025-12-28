import { getAuth } from "firebase/auth";

export default async function AddUser(userId: string): Promise<void> {
  const auth = getAuth();
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();

    const tmp = "https://api-service-573795966774.us-east4.run.app/api/add-user"
    return await fetch(import.meta.env.DEV ? "http://localhost:8080/api/add-user/" : tmp, {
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
