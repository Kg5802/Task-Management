import { IoClose } from "react-icons/io5";

const StateForm = ({
  showModal,
  setShowModal,
  stateName,
  setStateName,
  country,
  setCountry,
  editId,
  handleSubmit,
  saving,
  countries,
}) => {
  if (!showModal) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-md rounded-lg shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-[#210142]">
            {editId ? "Edit State" : "New State"}
          </h2>
          <button
            onClick={() => setShowModal(false)}
            className="text-gray-600 hover:text-red-500 transition"
          >
            <IoClose size={22} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="px-6 py-5 space-y-5">
            {/* State Name */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                State Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                placeholder="Enter state name"
                maxLength={50}
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#944ee1] outline-none"
              />
              <p className="text-sm text-gray-400 mt-1">
                Maximum 50 characters
              </p>
            </div>

            {/* Country Dropdown */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Country <span className="text-red-500">*</span>
              </label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#944ee1] outline-none"
              >
                <option value="">Select a country</option>
                {countries.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.country}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 px-6 py-4 border-t">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="px-5 py-2 rounded-lg border hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              {saving ? "Saving..." : editId ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StateForm;
