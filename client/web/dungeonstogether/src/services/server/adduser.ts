/**
 * Add a new user to the backend by userId
 * @param { string } token - the JWT token provided by Firebase
 */
export default async function AddUser(token: string): Promise<void> {
  const apiPrefix = import.meta.env.VITE_API_PREFIX;
  const url = apiPrefix + "/api/add-user"
  return await fetch(url, {
    method: 'POST',
    body: "{}",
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
      console.log("/api/add-user request sent successfully");
    });
}
