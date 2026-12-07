import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./app/store.js";
import {
  RouterProvider,
  Route,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router";
import AuthRoute from "./routes/AuthRoute.jsx";
import GuestRoute from "./routes/GuestRoute.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import Login from "./pages/login/Login.jsx";
import TodoLists from "./components/TodoLists.jsx";
import CreateNewUser from "./pages/newUser/CreateNewUser.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route
        index
        element={
          <AuthRoute>
            <HomePage />
          </AuthRoute>
        }
      />
      <Route
        path="login"
        element={
          <GuestRoute>
            <Login />
          </GuestRoute>
        }
      />
      <Route
        path="todos"
        element={
          <AuthRoute>
            <TodoLists isHome={false} />
          </AuthRoute>
        }
      />
      <Route
        path="register"
        element={
          <GuestRoute>
            <CreateNewUser />
          </GuestRoute>
        }
      />
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  </Provider>,
);
