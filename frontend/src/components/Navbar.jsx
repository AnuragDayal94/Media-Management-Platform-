import {
  useContext
} from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  AuthContext
} from "../context/AuthContext";

function Navbar() {

  const {
    user,
    logout
  } = useContext(
    AuthContext
  );

  const navigate =
    useNavigate();

  const handleLogout = () => {

    logout();

    navigate("/login");

  };

  return (

    <nav
      className="
      bg-white
      border-b
      border-slate-200
      px-6
      py-4
      "
    >

      <div
        className="
        max-w-7xl
        mx-auto
        flex
        justify-between
        items-center
        "
      >

        <Link
          to="/events"
          className="
          text-xl
          font-bold
          text-slate-900
          "
        >
          Event Media
        </Link>

        <div
          className="
          flex
          items-center
          gap-4
          "
        >

        {user?.role === "admin" && (
            <Link to="/dashboard">
                Dashboard
            </Link>
        )}

        <Link
          to="/create-event"
          className="
          text-slate-700
          hover:text-indigo-600
          transition
          "
        >
          Create Event
        </Link>

          <Link to="/upload">
              Upload
          </Link>

          <Link
            to="/favorites"
          >
            Favorites
          </Link>

          
          {user && (

            <div
              className="
              text-sm
              text-slate-600
              "
            >

              {user.name}
              {" "}
              (
              {user.role}
              )

            </div>

          )}

          <button
            onClick={
              handleLogout
            }
            className="
            bg-indigo-600
            text-white
            px-4
            py-2
            rounded-lg
            "
          >
            Logout
          </button>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;