import { NavLink } from "react-router-dom";
import { FaTasks, FaUsers } from "react-icons/fa";
import { IoMdHome } from "react-icons/io";
import { MdTask } from "react-icons/md";
import { SlGlobe } from "react-icons/sl";
import { FaLocationDot, FaCity } from "react-icons/fa6";

const navItemClass = ({ isActive }) =>
  `flex items-center justify-center md:justify-start gap-3 p-3 cursor-pointer transition-all duration-200
   ${
     isActive
       ? "bg-[#8412ec] text-white border-r-4 border-[#944ee1]"
       : "text-gray-700 hover:bg-[#ab5ffc] hover:text-white"
   }`;

const Sidebar = () => {
  return (
    <div className="w-16 md:w-64 h-screen fixed top-0 left-0 border-r border-gray-200 bg-white z-50">
      {/* Logo */}
      <header className="border-b border-gray-200 h-16">
        <div className="flex items-center justify-center md:justify-start gap-3 p-4">
          <FaTasks className="bg-[#8633eb] text-white rounded-md h-9 w-9 p-2" />
          <h1 className="hidden md:block font-bold text-lg">
            TaskFlow
          </h1>
        </div>
      </header>

      {/* Navigation */}
      <nav className="mt-2">
        <ul className="space-y-1">

          <li>
            <NavLink to="/dashboard" end className={navItemClass}>
              <IoMdHome className="text-xl" />
              <span className="hidden md:inline">Home</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/users" className={navItemClass}>
              <FaUsers className="text-xl" />
              <span className="hidden md:inline">Users</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/tasks" className={navItemClass}>
              <MdTask className="text-xl" />
              <span className="hidden md:inline">Tasks</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/countries" className={navItemClass}>
              <SlGlobe className="text-xl" />
              <span className="hidden md:inline">Countries</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/states" className={navItemClass}>
              <FaLocationDot className="text-xl" />
              <span className="hidden md:inline">States</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/cities" className={navItemClass}>
              <FaCity className="text-xl" />
              <span className="hidden md:inline">Cities</span>
            </NavLink>
          </li>

        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
