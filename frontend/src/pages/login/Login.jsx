import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router";
import api from "../../api/axios";
import { login } from "../../app/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    try {
      const response = await api.post("auth/login", {
        email,
        password,
      });

      const token = response.data.token;
      const user = response.data.user;

      if (!token) {
        throw new Error("Token not found in login response");
      }
      localStorage.setItem("token", token);
      dispatch(login(token, user));
      setSuccess(true);
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      console.error(error);
      setError("Something went wrong!");
    }
  };

  return (
    <main className="w-full max-w-329 mx-auto p-4 my-2">
      <h2 className="text-center text-3xl font-bold text-blue-900">Login</h2>
      <form
        className="flex flex-col gap-4 items-center mt-5"
        onSubmit={handleLogin}
      >
        <input
          type="email"
          placeholder="Email"
          required
          autoComplete="username"
          className="w-full max-w-150 bg-blue-50 text-lg py-3 px-5 rounded text-blue-950 focus:outline-1 outline-green-200"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full max-w-150 bg-blue-50 text-lg py-3 px-5 rounded text-blue-950 focus:outline-1 outline-green-200"
        />
        {success && !error ? (
          <p className="text-center text-green-600 opacity-70">
            User logged in successfully!
          </p>
        ) : (
          <p className="text-center text-red-700 opacity-70">{error}</p>
        )}
        <button
          type="submit"
          className="w-full max-w-150  bg-blue-300 hover:bg-blue-400 active:scale-[0.98] text-blue-900 font-semibold py-3 px-6 rounded shadow-md shadow-blue-200 transition-all duration-200 cursor-pointer
  "
        >
          Login
        </button>
        <Link
          to="/register"
          type="button"
          className="w-full text-center max-w-150 gap-2 active:scale-[0.98] text-blue-900  underline underline-offset-1 font-semibold rounded-xl  transition-all duration-200 cursor-pointer
  "
        >
          create new account
        </Link>
      </form>
    </main>
  );
}

export default Login;
