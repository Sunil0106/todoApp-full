import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../../api/axios";

function CreateNewUser() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleNewUser = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    try {
      const response = await api.post("auth/register", {
        name,
        email,
        password,
      });

      if (!response.data)
        throw new Error(
          "Couldn't register the user!. Please try again with valid credentials",
        );

      setSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed!");
    }
  };
  return (
    <main className="w-full max-w-329 mx-auto p-4 my-2">
      <h2 className="text-center text-3xl font-bold text-blue-900">
        Register new user!
      </h2>
      <form
        className="flex flex-col gap-4 items-center mt-5"
        onSubmit={handleNewUser}
      >
        <input
          type="text"
          placeholder="username"
          required
          autoComplete="username"
          className="w-full max-w-150 bg-blue-50 text-lg py-3 px-5 rounded text-blue-950 focus:outline-1 outline-green-200"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
          // required
          className="w-full max-w-150 bg-blue-50 text-lg py-3 px-5 rounded text-blue-950 focus:outline-1 outline-green-200"
        />

        {success && !error ? (
          <p className="text-center text-green-600 opacity-70">
            Successfully registered a new user!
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
        <button
          type="button"
          className="w-full max-w-150 gap-2 active:scale-[0.98] text-blue-900  underline underline-offset-1 font-semibold rounded-xl  transition-all duration-200 cursor-pointer
  "
        >
          create new account
        </button>
      </form>
    </main>
  );
}

export default CreateNewUser;
