import {
  FaEdit,
  FaTrash,
} from "react-icons/fa";

const UserList = ({
  users = [],
  handleEdit,
  handleDelete,
}) => {
  const colors = [
    "bg-purple-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-red-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-yellow-500",
    "bg-teal-500",
  ];

  const getAvatarColor = (value = "") => {
    const total = value
      .split("")
      .reduce((sum, char) => sum + char.charCodeAt(0), 0);

    return colors[total % colors.length];
  };

  const getDisplayValue = (value, key) => {
    if (!value) return "N/A";
    if (typeof value === "string") return value;

    return value[key] || value.name || "N/A";
  };

  const getPhotoUrl = (photo) => {
    if (!photo) return "";
    if (photo.startsWith("http")) return photo;

    return `http://localhost:3200/uploads/${photo}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-4 text-left">
                Photo
              </th>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Country
              </th>

              <th className="p-4 text-left">
                State
              </th>

              <th className="p-4 text-left">
                City
              </th>

              <th className="p-4 text-left">
                Zip Code
              </th>

              <th className="p-4 text-left">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user) => {
                const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim();
                const initials = `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase() || "U";
                const avatarColor = getAvatarColor(user._id || user.email || fullName);

                return (
                  <tr
                    key={user._id}
                    className="border-b hover:bg-gray-50"
                  >
                    {/* User Photo */}
                    <td className="p-4">
                      {user.photo ? (
                        <img
                          src={getPhotoUrl(user.photo)}
                          alt={fullName || "User"}
                          className="w-12 h-12 rounded-full object-cover border"
                        />
                      ) : (
                        <div
                          className={`w-12 h-12 rounded-full ${avatarColor} text-white flex items-center justify-center font-semibold border`}
                        >
                          {initials}
                        </div>
                      )}
                    </td>

                    {/* Name */}
                    <td className="p-4">
                      <div className="font-medium">
                        {fullName || "N/A"}
                      </div>
                    </td>

                    {/* Email */}
                    <td className="p-4">
                      {user.email || "N/A"}
                    </td>

                    {/* Country */}
                    <td className="p-4">
                      {getDisplayValue(user.country, "country")}
                    </td>

                    {/* State */}
                    <td className="p-4">
                      {getDisplayValue(user.state, "state")}
                    </td>

                    {/* City */}
                    <td className="p-4">
                      {getDisplayValue(user.city, "city")}
                    </td>

                    {/* Zip Code */}
                    <td className="p-4">
                      {user.zipCode || "N/A"}
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(user)
                          }
                          className="text-purple-600 hover:text-purple-800"
                          title="Edit User"
                        >
                          <FaEdit />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(user)
                          }
                          className="text-red-500 hover:text-red-700"
                          title="Delete User"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="8"
                  className="text-center py-8 text-gray-500"
                >
                  No Users Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;
