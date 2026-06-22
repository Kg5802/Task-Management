import { useState, useEffect } from "react";
import { FaUserCircle, FaSave, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import useUsers from "../../hooks/useUsers";
import useCountry from "../../hooks/useCountry";
import useStates from "../../hooks/useStates";
import useCity from "../../hooks/useCity";
import { updateUser } from "../../Service/userService";
import { errorToast, successToast } from "../../utils/toast";

const Profile = () => {
  const navigate = useNavigate();

  const { users } = useUsers();
  const { countries } = useCountry();
  const { states } = useStates();
  const { cities } = useCity();

  // Parse user data from localStorage
  const userdata = JSON.parse(localStorage.getItem("user"));
  const userId = userdata?.id;

  const user = users?.find((u) => u._id === userId);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    country: "",
    state: "",
    city: "",
    zipCode: "",
    photo: "",
    changePassword: false,
  });

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        address: user.address || "",
        country: user.country || "",
        state: user.state || "",
        city: user.city || "",
        zipCode: user.zipCode || "",
        photo: user.photo || "",
        changePassword: false,
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.changePassword &&
      formData.newPassword !== formData.confirmPassword
    ) {
      errorToast("Passwords do not match");
      return;
    }

    try {
      const userData = new FormData();

      userData.append("firstName", formData.firstName);
      userData.append("lastName", formData.lastName);
      userData.append("email", formData.email);
      userData.append("address", formData.address);
      userData.append("country", formData.country);
      userData.append("state", formData.state);
      userData.append("city", formData.city);
      userData.append("zipCode", formData.zipCode);

      if (formData.changePassword && formData.newPassword) {
        userData.append("password", formData.newPassword);
      }

      const response = await updateUser(userId, userData);

      if (response?.data) {
        localStorage.setItem(
          "user",
          JSON.stringify({
            ...userdata,
            ...response.data,
            id: response.data._id || userdata?.id,
          })
        );
      }

      successToast("Profile updated successfully");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      errorToast("Failed to update profile");
    }
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading Profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-500 to-cyan-600 p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white bg-white">
            {formData.photo ? (
              <img
                src={`http://localhost:3200/uploads/${formData.photo}`}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <FaUserCircle className="w-full h-full text-gray-400" />
            )}
          </div>
          <div className="text-white">
            <h2 className="text-2xl font-bold">My Profile</h2>
            <p className="text-sm opacity-90">Manage your account settings</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid md:grid-cols-2 gap-5">
            {/* First Name */}
            <div>
              <label className="block mb-1 text-sm font-medium">First Name *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block mb-1 text-sm font-medium">Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              />
            </div>

            {/* Email */}
            <div className="md:col-span-2">
              <label className="block mb-1 text-sm font-medium">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              />
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label className="block mb-1 text-sm font-medium">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              />
            </div>

            {/* Country */}
            <div>
              <label className="block mb-1 text-sm font-medium">Country</label>
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              >
                <option value="">Select Country</option>
                {countries?.map((country) => (
                  <option key={country._id} value={country.country}>
                    {country.country}
                  </option>
                ))}
              </select>
            </div>

            {/* State */}
            <div>
              <label className="block mb-1 text-sm font-medium">State</label>
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              >
                <option value="">Select State</option>
                {states?.map((state) => (
                  <option key={state._id} value={state.state}>
                    {state.state}
                  </option>
                ))}
              </select>
            </div>

            {/* City */}
            <div>
              <label className="block mb-1 text-sm font-medium">City</label>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              >
                <option value="">Select City</option>
                {cities?.map((city) => (
                  <option key={city._id} value={city.city}>
                    {city.city}
                  </option>
                ))}
              </select>
            </div>

            {/* Zip Code */}
            <div>
              <label className="block mb-1 text-sm font-medium">Zip Code</label>
              <input
                type="text"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              />
            </div>
          </div>

          {/* Change Password */}
          {/* Change Password */}
          <div className="border-t mt-6 pt-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="changePassword"
                checked={formData.changePassword}
                onChange={handleChange}
              />
              Change Password
            </label>

            {formData.changePassword && (
              <div className="mt-4 grid md:grid-cols-2 gap-5">
                {/* Current Password */}
                <div className="md:col-span-2">
                  <label className="block mb-1 text-sm font-medium">Current Password *</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={formData.currentPassword || ""}
                    onChange={handleChange}
                    className="w-full border rounded-md p-2"
                  />
                </div>

                {/* New Password */}
                <div>
                  <label className="block mb-1 text-sm font-medium">New Password *</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={formData.newPassword || ""}
                    onChange={handleChange}
                    className="w-full border rounded-md p-2"
                  />
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block mb-1 text-sm font-medium">Confirm Password *</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword || ""}
                    onChange={handleChange}
                    className="w-full border rounded-md p-2"
                  />
                </div>
              </div>
            )}
          </div>


          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              type="submit"
              className="flex-1 bg-sky-500 hover:bg-sky-600 text-white py-2 rounded-md flex items-center justify-center gap-2"
            >
              <FaSave />
              Update Profile
            </button>

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 rounded-md flex items-center justify-center gap-2"
            >
              <FaTimes />
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
