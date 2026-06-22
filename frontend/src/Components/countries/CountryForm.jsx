
  const CountryForm = ({
    showModal,
    setShowModal,
    countryName,
    setCountryName,
    editId,
    handleSave,
    saving,
  }) => {
    if (!showModal) return null;

    return (
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
        <div className="bg-white w-full max-w-md rounded-lg shadow-lg">
          <div className="flex justify-between items-center p-5 border-b">
            <h2 className="text-xl font-semibold">
              {editId ? "Edit" : "New"} Country
            </h2>

            <button
              onClick={() => setShowModal(false)}
              className="text-gray-500 hover:text-black"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSave}>
            <div className="p-5">
              <label className="block mb-2 font-medium">
                Country Name
              </label>

              <input
                type="text"
                value={countryName}
                onChange={(e) => setCountryName(e.target.value)}
                className="w-full border p-3 rounded-lg"
                placeholder="Enter country name"
                required
              />
            </div>

            <div className="flex justify-end gap-3 p-5 border-t">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className={`px-5 py-2 rounded-lg text-white ${
                  saving
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600"
                }`}
              >
                {saving
                  ? "Saving..."
                  : editId
                  ? "Update"
                  : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  export default CountryForm;