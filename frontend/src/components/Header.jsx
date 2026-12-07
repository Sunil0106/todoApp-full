import { LogOut, SquareArrowRightEnter } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router";
import { logout } from "../app/authSlice";
import { reset } from "../app/todoSlice";

function Header() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);

  const isLoggedIn =
    token !== null && token !== "" && token !== "undefined" && token !== "null";

  const handleLogout = () => {
    dispatch(logout());
    dispatch(reset());
  };
  return (
    <header className="w-full  bg-blue-300  p-4">
      <nav className="flex justify-between w-full max-w-329 gap-4 mx-auto items-center">
        <div className="logo-container flex flex-col gap-2">
          <Link to="/" className="w-full">
            <h2 className="font-bold text-3xl text-blue-950">My Tasks</h2>
          </Link>
          <small className="text-gray-300">
            Stay organized, get things done.
          </small>
        </div>
        <div>
          {isLoggedIn ? (
            <button
              className=" flex items-center gap-2 px-5 py-3 rounded-xl border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 hover:border-red-300   font-semibold text-sm transition-all duration-200 active:scale-95 cursor-pointer
        "
              onClick={handleLogout}
            >
              <LogOut size={17} />
              Logout
            </button>
          ) : (
            <Link to="/login">
              <button
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-400 hover:bg-blue-300  text-blue-900 font-semibold text-sm shadow-sm shadow-blue-200 transition-all duration-200 ease-in-out active:scale-95 cursor-pointer
          "
              >
                Login
                <SquareArrowRightEnter size={16} />
              </button>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
