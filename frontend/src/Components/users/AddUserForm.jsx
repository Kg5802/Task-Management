import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { FaCamera, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { createUser } from "../../Service/userService";
import { successToast, errorToast } from "../../utils/toast";
import useCity from "../../hooks/useCity";
import useCountry from "../../hooks/useCountry";
import useStates from "../../hooks/useStates";

const AddUserForm = () => {
  const { cities } = useCity();
  const { countries } = useCountry();
  const { states } = useStates();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    country: "",
    state: "",
    city: "",
    zipCode: "",
    password: "",
    confirmPassword: "",
    photo: null,
  });

  const [preview, setPreview] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "photo") {
      const file = files?.[0];
      if (file) {
        setFormData((prev) => ({
          ...prev,
          photo: file,
        }));
        setPreview(URL.createObjectURL(file));
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleCountryChange = (e) => {
    const { value } = e.target;

    setFormData((prev) => ({
      ...prev,
      country: value,
      state: "",
      city: "",
      zipCode: "",
    }));
  };

  const handleStateChange = (e) => {
    const { value } = e.target;

    setFormData((prev) => ({
      ...prev,
      state: value,
      city: "",
      zipCode: "",
    }));
  };

  const handleCityChange = (e) => {
    const { value } = e.target;
    const selectedCity = cities?.find(
      (c) =>
        c.city === value &&
        c.state?.state === formData.state
    );

    setFormData((prev) => ({
      ...prev,
      city: value,
      zipCode: selectedCity?.zipCodes || "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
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
      userData.append("password", formData.password);

      if (formData.photo) {
        userData.append("photo", formData.photo);
      }

      await createUser(userData);
      successToast("User Added Successfully");
      navigate("/dashboard/users");
    } catch (error) {
      console.error(error);
      errorToast("Failed to add user");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center p-6">
      <div className="bg-white w-full max-w-4xl rounded-lg shadow-md">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold">Add New User</h2>
          <button
            type="button"
            onClick={() => navigate("/dashboard/users")}
          >
            <IoClose size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Profile Image */}
            <div className="md:col-span-2 flex flex-col items-center">
              <div className="relative">
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-gray-300 bg-gray-100 flex items-center justify-center">
                  {preview ? (
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FaUserCircle className="text-5xl text-gray-400" />
                  )}
                </div>
                <label
                  htmlFor="photo"
                  className="absolute bottom-0 right-0 bg-[#944ee1] text-white p-2 rounded-full cursor-pointer"
                >
                  <FaCamera size={16} />
                </label>
              </div>
              <input
                id="photo"
                type="file"
                name="photo"
                accept="image/*"
                className="hidden"
                onChange={handleChange}
              />
              <p className="mt-2 text-sm text-gray-500">Upload Profile Photo</p>
            </div>

            {/* First Name */}
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="border p-3 rounded-lg"
              required
            />

            {/* Last Name */}
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="border p-3 rounded-lg"
              required
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="border p-3 rounded-lg md:col-span-2"
              required
            />

            {/* Address */}
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              className="border p-3 rounded-lg md:col-span-2"
              required
            />

            {/* Country */}
            <select
              name="country"
              value={formData.country}
              onChange={handleCountryChange}
              className="border p-3 rounded-lg"
              required
            >
              <option value="">Select Country</option>
              {countries?.map((country) => (
                <option key={country._id} value={country.country}>
                  {country.country}
                </option>
              ))}
            </select>

            {/* State */}
            <select
              name="state"
              value={formData.state}
              onChange={handleStateChange}
              className="border p-3 rounded-lg"
              required
            >
              <option value="">Select State</option>
              {states
                ?.filter((s) => s.country?.country === formData.country)
                .map((state) => (
                  <option key={state._id} value={state.state}>
                    {state.state}
                  </option>
                ))}
            </select>

            {/* City */}
            <select
              name="city"
              value={formData.city}
              onChange={handleCityChange}
              className="border p-3 rounded-lg"
              required
            >
              <option value="">Select City</option>
              {cities
                ?.filter((c) => c.state?.state === formData.state)
                .map((city) => (
                  <option key={city._id} value={city.city}>
                    {city.city}
                  </option>
                ))}
            </select>

            {/* Zip Code */}
            <input
              type="text"
              name="zipCode"
              placeholder="Zip Code"
              value={formData.zipCode}
              onChange={handleChange}
              className="border p-3 rounded-lg"
              required
            />

            {/* Password */}
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="border p-3 rounded-lg"
              required
            />

            {/* Confirm Password */}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="border p-3 rounded-lg"
              required
            />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 p-6 border-t">
            <button
              type="button"
              onClick={() => navigate("/dashboard/users")}
              className="px-5 py-2 border rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#944ee1] text-white px-6 py-2 rounded-lg"
            >
              Save User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUserForm;
