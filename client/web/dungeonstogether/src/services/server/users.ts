import { apiPrefix } from "./config";


/**
 * Add a new user to the backend by userId
 * @param { string } token - the JWT token provided by Firebase
 */
export default async function CreateUser(token: string): Promise<void> {
  const url = apiPrefix + "/api/v1/users"
  return await fetch(url, {
    method: 'POST',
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
