import { useState } from "react";
import { FaBell, FaAngleDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useUsers from "../../hooks/useUsers";

const Navbar = () => {
  const { users = [] } = useUsers();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // Logged In User Data
  const userData = JSON.parse(localStorage.getItem("user"));
  const userId = userData?.id; // ✅ use _id instead of id

  const user = users.find((u) => u._id === userId);

  const handleLogout = () => {
    localStorage.removeItem("login");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <header className="bg-white h-16 flex items-center justify-between border-b-2 border-gray-300 px-3 md:px-6 fixed top-0 left-16 md:left-64 right-0 z-40">

      <div className="relative w-40 sm:w-56 md:w-72">
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 md:gap-4 relative">
        <FaBell className="text-lg md:text-xl cursor-pointer" />

        {/* Profile Image */}
        {user?.photo ? (
          <img
            src={`http://localhost:3200/uploads/${user.photo}`}
            alt="profile"
            className="h-10 w-10 rounded-full object-cover border border-gray-300 cursor-pointer"
          />
        ) : (
          <div className="h-10 w-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-semibold">
            {user?.firstName?.charAt(0)?.toUpperCase() || "U"}
          </div>
        )}

        {/* Dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2"
          >
            <span className="hidden sm:inline font-medium text-[#210142]">
              {user ? `${user.firstName} ${user.lastName}` : "User"}
            </span>
            <FaAngleDown />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-50">
              <button
                onClick={() => {
                  setOpen(false);
                  navigate("/dashboard/profile");
                }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Profile
              </button>

              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
