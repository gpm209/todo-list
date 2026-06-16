import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";

function ProfilePage() {
  const { user, token } = useAuth();
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTodos() {
      try {
        const response = await fetch("/api/tasks", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch todos");
        }

        const data = await response.json();
        setTodos(data);
      } catch (error) {
        setError(error.message);
      }
    }
    fetchTodos();
  }, [token]);

  const total = todos.length;
  const completed = todos.filter((t) => t.isCompleted).length;
  const active = total - completed;

  return (
    <div>
      <h1>Profile</h1>
      <section>
        <h2>User Information</h2>
        <p>Name: {user?.name || "Unknown"}</p>
      </section>
      <section>
        <h2>Todo Statistics</h2>
        <ul>
          <li>Total Todos: {total}</li>
          <li>Completed: {completed}</li>
          <li>Active: {active}</li>
        </ul>
      </section>
    </div>
  );
}

export default ProfilePage;
