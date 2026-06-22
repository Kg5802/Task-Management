import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import UserList from "../../Components/users/UserList";
import useUsers from "../../hooks/useUsers";
import { deleteUser } from "../../Service/userService";
import { successToast, errorToast } from "../../utils/toast";

const Users = () => {
  const navigate = useNavigate();

  const { users = [], loading, fetchUsers } = useUsers();

  const [search, setSearch] = useState("");

  const handleAdd = () => {
    navigate("/dashboard/users/new");
  };

  const handleEdit = (user) => {
    navigate(`/dashboard/users/edit/${user._id}`);
  };

  const handleDelete = async (user) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${user.firstName}?`
    );

    if (!confirmDelete) return;

    try {
      await deleteUser(user._id);

      successToast("User Deleted Successfully");

      fetchUsers();
    } catch (error) {
      console.error(error);
      errorToast("Failed to Delete User");
    }
  };

  const filteredUsers = users.filter((user) => {
    const searchValue = search.toLowerCase().trim();

    return (
      `${user?.firstName || ""} ${user?.lastName || ""}`
        .toLowerCase()
        .includes(searchValue) ||
      user?.email?.toLowerCase().includes(searchValue) ||
      user?.city?.toLowerCase().includes(searchValue)
    );
  });

  return (
    <div className="p-6">

      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">
          Users Management
        </h1>

        <button
          onClick={handleAdd}
          className="bg-[#944ee1] text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <FaPlus />
          Add User
        </button>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="relative max-w-md">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />

          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full border rounded-lg pl-10 py-2 focus:outline-none focus:ring-2 focus:ring-[#944ee1]"
          />
        </div>
      </div>

      {/* User List */}
      <div className="bg-white rounded-lg shadow-sm">
        {loading ? (
          <div className="p-10 text-center">
            Loading Users...
          </div>
        ) : (
          <UserList
            users={filteredUsers}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
};

export default Users;