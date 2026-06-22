import { IoClose } from "react-icons/io5";
import useStates from "../../hooks/useStates";

const CityForm = ({
  showModal,
  setShowModal,
  cityName,
  setCityName,
  state,
  setState,
  zipCodes,
  setZipCodes,
  editId,
  handleSubmit,
  saving,
}) => {
  const { states = [] } = useStates();

  if (!showModal) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-3xl rounded-lg shadow-xl p-6">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-4 mb-4">
          <h2 className="text-2xl font-semibold text-[#210142]">
            {editId ? "Edit City" : "Add City"}
          </h2>
          <button
            onClick={() => setShowModal(false)}
            className="text-gray-600 hover:text-red-500 transition"
          >
            <IoClose size={26} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6">
          {/* Left Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* City Name */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                City Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={cityName}
                onChange={(e) => setCityName(e.target.value)}
                placeholder="Enter city name"
                maxLength={50}
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#944ee1] outline-none"
              />
              <p className="text-sm text-gray-400 mt-1">
                Maximum 50 characters
              </p>
            </div>

            {/* State */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                State <span className="text-red-500">*</span>
              </label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#944ee1] outline-none"
              >
                <option value="">Select a state...</option>
                {states.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.state}
                  </option>
                ))}
              </select>
            </div>

            {/* Zip Codes */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Zip Code(s) <span className="text-gray-400">(Optional)</span>
              </label>
              <textarea
                value={zipCodes}
                onChange={(e) => setZipCodes(e.target.value)}
                placeholder="Enter zip codes separated by commas or new lines e.g., 12345, 67890"
                rows={3}
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#944ee1] outline-none resize-none"
              />
              <p className="text-sm text-gray-400 mt-1">
                Separate multiple zip codes with commas or new lines
              </p>
            </div>
          </div>

          {/* Right Section (Tips & Validation) */}
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-700 mb-2">Tips</h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>City names must be unique within the selected state.</li>
                <li>Each zip code should be 6 characters or less.</li>
                <li>You can add multiple zip codes for one city.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-700 mb-2">Validation</h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>City name is required.</li>
                <li>State selection is required.</li>
                <li>Invalid zip codes will be highlighted in red.</li>
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="lg:col-span-3 flex justify-end gap-4 pt-6 border-t">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="px-6 py-2 rounded-lg border hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-[#944ee1] text-white px-6 py-2 rounded-lg hover:bg-[#7a3ccf] transition disabled:opacity-50"
            >
              {saving ? "Saving..." : editId ? "Update City" : "Save City"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CityForm;
