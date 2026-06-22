import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";
import { successToast, errorToast } from "../../utils/toast";
import {
  getUserById,
  updateUser,
} from "../../Service/userService";
import useCity from "../../hooks/useCity";
import useCountry from "../../hooks/useCountry";
import useStates from "../../hooks/useStates";

const EditUserForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { cities } = useCity();
  const { countries } = useCountry();
  const { states } = useStates();

  const [preview, setPreview] = useState(null);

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
    changePassword: false,
    photo: null,
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await getUserById(id);

        const user = response.data;

        setFormData((prev) => ({
          ...prev,
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          email: user.email || "",
          address: user.address || "",
          country: user.country || "",
          state: user.state || "",
          city: user.city || "",
          zipCode: user.zipCode || "",
        }));

        if (user.photo) {
          setPreview(user.photo);
        }
      } catch (error) {
        console.error(error);
        errorToast("Failed to load user");
      }
    };

    if (id) {
      fetchUser();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } =
      e.target;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else if (name === "photo") {
      const file = files?.[0];

      if (file) {
        setFormData((prev) => ({
          ...prev,
          photo: file,
        }));

        setPreview(
          URL.createObjectURL(file)
        );
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleRemoveImage = () => {
    setPreview(null);

    setFormData((prev) => ({
      ...prev,
      photo: null,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.changePassword &&
      formData.password !==
      formData.confirmPassword
    ) {
      errorToast("Passwords do not match");
      return;
    }

    try {
      const userData = new FormData();

      userData.append(
        "firstName",
        formData.firstName
      );
      userData.append(
        "lastName",
        formData.lastName
      );
      userData.append(
        "email",
        formData.email
      );
      userData.append(
        "address",
        formData.address
      );
      userData.append(
        "country",
        formData.country
      );
      userData.append(
        "state",
        formData.state
      );
      userData.append(
        "city",
        formData.city
      );
      userData.append(
        "zipCode",
        formData.zipCode
      );

      if (
        formData.changePassword &&
        formData.password
      ) {
        userData.append(
          "password",
          formData.password
        );
      }

      if (formData.photo) {
        userData.append(
          "photo",
          formData.photo
        );
      }

      await updateUser(id, userData);

      successToast(
        "User Updated Successfully"
      );

      navigate("/dashboard/users");
    } catch (error) {
      console.error(error);
      errorToast(
        "Failed to Update User"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white w-full max-w-5xl rounded-lg shadow-md">

        {/* Header */}
        <div className="flex justify-between items-center border-b p-6">
          <h2 className="text-2xl font-bold">
            Edit User
          </h2>

          <button
            type="button"
            onClick={() =>
              navigate("/dashboard/users")
            }
          >
            <IoClose size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Left Section */}
            <div className="md:col-span-2 space-y-4">

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                  required
                />

                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                  required
                />
              </div>

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="border p-3 rounded-lg w-full"
                required
              />

              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                className="border p-3 rounded-lg w-full"
              />

              <div className="grid grid-cols-3 gap-4">
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                  required
                >
                  <option value="">Select Country</option>

                  {countries?.map((country) => (
                    <option
                      key={country._id}
                      value={country.country}
                    >
                      {country.country}
                    </option>
                  ))}
                </select>

                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                  required
                >
                  <option value="">Select State</option>

                  {states?.map((state) => (
                    <option
                      key={state._id}
                      value={state.state}
                    >
                      {state.state}
                    </option>
                  ))}
                </select>

                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                  required
                >
                  <option value="">Select City</option>

                  {cities?.map((city) => (
                    <option
                      key={city._id}
                      value={city.city}
                    >
                      {city.city}
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="text"
                name="zipCode"
                placeholder="Zip Code"
                value={formData.zipCode}
                onChange={handleChange}
                className="border p-3 rounded-lg w-full"
              />

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="changePassword"
                  checked={
                    formData.changePassword
                  }
                  onChange={handleChange}
                />
                Change Password
              </label>

              {formData.changePassword && (
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="password"
                    name="password"
                    placeholder="New Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="border p-3 rounded-lg"
                  />

                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={
                      formData.confirmPassword
                    }
                    onChange={handleChange}
                    className="border p-3 rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* Right Section */}
            <div className="border rounded-lg p-6 flex flex-col items-center">

              <div className="w-32 h-32 rounded-full overflow-hidden border bg-gray-100">
                {preview ? (
                  <img
                    src={`http://localhost:3200/uploads/${preview}`}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    No Image
                  </div>
                )}
              </div>

              <label className="mt-4 text-blue-600 cursor-pointer">
                Upload Image
                <input
                  type="file"
                  name="photo"
                  accept="image/*"
                  className="hidden"
                  onChange={handleChange}
                />
              </label>

              {preview && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="mt-3 text-red-500"
                >
                  Remove Image
                </button>
              )}
            </div>
          </div>

          <div className="border-t p-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() =>
                navigate("/dashboard/users")
              }
              className="px-5 py-2 border rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-[#944ee1] text-white px-6 py-2 rounded-lg"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUserForm;
