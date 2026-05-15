import { useState, useEffect } from "react";
import DuckImage from "./assets/Duck.png";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsersData = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
          throw new Error(`Failed to fetch users: ${response.status} - ${response.statusText}`)
        }

        const data = await response.json();
        setUsers(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchUsersData();
  }, [])

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return <>
    <h1 className="flex justify-center title-font text-[4rem]">USER DIRECTORY</h1>

    {users.slice(0, 5).map(user => (
      <div key={user.id} className="shadow-lg
 w-7xl h-auto bg-[#D77F31] p-8 mb-4 rounded-4xl gap-8 flex flex-col">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl">Name:</h2>
          <span className="text-2xl w-full bg-white rounded-lg px-5 py-2">{user.name}</span>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl">Email:</h2>
          <span className="text-2xl w-full bg-white rounded-lg px-5 py-2">{user.email}</span>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl">Company Name:</h2>
          <span className="text-2xl w-full bg-white rounded-lg px-5 py-2">{user.company.name}</span>
        </div>
      </div>
    ))}
    <img src={DuckImage} alt="Duck" className="fixed bottom-4 right-4 w- 45 h-45 z-50" />
  </>
}