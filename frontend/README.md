import { useState } from "react";

function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");

const handleLogin = async (e) => {
e.preventDefault();
setError("");

    try {
      const response = await fetch(
        `http://localhost:3000/users?email=${encodeURIComponent(email)}`
      );

      if (!response.ok) {
        throw new Error("Server error");
      }

      const users = await response.json();

      const user = users.find(
        (u) => u.password === password
      );

      if (user) {
        // Save user information
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email
          })
        );

        // Redirect to dashboard
        window.location.href = "/dashboard";
      } else {
        setError("Invalid email or password");
      }
    } catch (error) {
      setError("Unable to connect to server");
    }

};

return (
<div>
<h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Login</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>

);
}

export default Login;

check login
const user = JSON.parse(localStorage.getItem("user"));

if (user) {
console.log("Logged in:", user.name);
} else {
console.log("Not logged in");
}

logout
function logout() {
localStorage.removeItem("user");
window.location.href = "/login";
}
