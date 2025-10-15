// frontend/pages/index.jsx
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState(null);
  const [error, setError] = useState(null);

  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "https://sample-elysium-fastapi.vercel.app";

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    setUsers(null);
    try {
      const res = await fetch(`${BACKEND_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}) // body optional - included for your requested flow
      });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(`Backend error: ${res.status} ${txt}`);
      }
      const data = await res.json();
      setUsers(data.users || data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1>Next.js + FastAPI (Supabase auth.users) Demo</h1>
      <p>
        Click the button to call FastAPI → FastAPI fetches Supabase auth users (server-side) →
        returns data to UI.
      </p>

      <button onClick={fetchUsers} style={{ padding: "8px 16px", fontSize: 16 }}>
        {loading ? "Loading..." : "Fetch Users"}
      </button>

      {error && (
        <div style={{ marginTop: 16, color: "red" }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {users && (
        <div style={{ marginTop: 16 }}>
          <h2>Users ({users.length ?? "?"})</h2>
          <div style={{ maxHeight: 400, overflow: "auto", border: "1px solid #ddd", padding: 12 }}>
            <pre style={{ whiteSpace: "pre-wrap" }}>{JSON.stringify(users, null, 2)}</pre>
          </div>
        </div>
      )}
    </main>
  );
}
 
