import React, { useContext, useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { UserContext } from "../../Pages/Context/UserContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  }

  
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="dark">
      <nav className="bg-white border-gray-200 dark:bg-gray-900">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              className="h-8"
              alt="Flowbite Logo"
            />
            <span className="text-white fa-3xl font-bold">Social App</span>
          </Link>

          {/* Menu */}
          <div className="flex items-center gap-4">
            {!user ? (
              <>
                <NavLink
                  to="/login"
                  className="py-2 px-3 text-white bg-blue-700 rounded-sm md:bg-transparent 
                             md:text-blue-700 dark:text-white md:dark:text-blue-500"
                >
                  Log in
                </NavLink>
                <NavLink
                  to="/register"
                  className="py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 
                             md:hover:bg-transparent md:hover:text-blue-700 
                             dark:text-white md:dark:hover:text-blue-500"
                >
                  Register
                </NavLink>
              </>
            ) : (
              <div className="relative" ref={menuRef}>
                {/* Avatar */}
                <button
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className="w-10 h-10 rounded-full overflow-hidden border border-gray-500"
                >
                  <img
                    src={user.photo}
                    alt="User"
                    className="w-full h-full object-cover"
                  />
                </button>

                {/* Dropdown menu */}
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-800 text-white rounded-lg shadow-lg z-50">
                    <NavLink
                      to="/editprofile"
                      className="block px-4 py-2 hover:bg-gray-700"
                      onClick={() => setMenuOpen(false)}
                    >
                      Edit Profile
                    </NavLink>
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 hover:bg-red-600"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}
