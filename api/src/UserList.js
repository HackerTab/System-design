import { useEffect, useState } from "react";
import axios from "axios";

const USERS_URL = "https://jsonplaceholder.typicode.com/users";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setLoading(true);
        setError("");
        const response = await axios.get(USERS_URL, {
          signal: controller.signal,
        });
        setListOfUser(response.data);
      } catch (err) {
        if (axios.isCancel(err) || err.name === "CanceledError") return;
        setError("Failed to load users.");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  if (loading) {
    return <p className="status">Loading users...</p>;
  }

  if (error) {
    return <p className="status error">{error}</p>;
  }

  return (
    <section className="user-list-section">
      <h2>Users ({listOfUser.length})</h2>
      <ul className="user-grid">
        {listOfUser.map((user) => (
          <li key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p className="username">@{user.username}</p>
            <p>{user.email}</p>
            <p className="meta">
              {user.address?.city} · {user.company?.name}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default UserList;