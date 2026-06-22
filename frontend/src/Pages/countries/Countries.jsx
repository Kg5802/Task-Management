import { useState } from "react";
import { IoSearch } from "react-icons/io5";

import CountryTable from "../../Components/countries/CountryTable";
import CountryForm from "../../Components/countries/CountryForm";

import {
  createCountry,
  updateCountry,
  deleteCountry,
} from "../../Service/countryService";

import { errorToast, successToast } from "../../utils/toast";
import useCountry from "../../hooks/useCountry";

export default function Countries() {
  const { countries, loading, fetchCountries } = useCountry();

  const [search, setSearch] = useState("");
  const [countryName, setCountryName] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  // Create Country
  const handleSave = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      const payload = {
        country: countryName,
      };

      await createCountry(payload);

      successToast("Country Created Successfully");

      await fetchCountries();

      setShowModal(false);
      setCountryName("");
    } catch (error) {
      console.error(error);
      errorToast("Registration Failed");
    } finally {
      setSaving(false);
    }
  };

  // Open Edit Modal
  const openEditModal = (country) => {
    setCountryName(country.country);
    setEditId(country._id);
    setShowModal(true);
  };

  // Update Country
  const handleUpdate = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      const payload = {
        country: countryName,
      };

      await updateCountry(editId, payload);
      successToast("Country Updated Successfully");
      await fetchCountries();
      setShowModal(false);
      setCountryName("");
      setEditId(null);
    } catch (error) {
      console.error(error);
      errorToast("Update Failed");
    } finally {
      setSaving(false);
    }
  };

  // Delete Country
  const handleDelete = async (country) => {
  try {
    await deleteCountry(country._id);
    successToast("Country Deleted Successfully");
    await fetchCountries();
  } catch (error) {
    console.error(error);
    errorToast("Delete Failed");
  }
};

  // Search Filter
  const filteredCountries = countries.filter((country) =>
    country.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold">Countries</h1>
          <p className="text-gray-500">
            Manage all countries from here
          </p>
        </div>

        <button
          onClick={() => {
            setShowModal(true);
            setCountryName("");
            setEditId(null);
          }}
          className="bg-[#944ee1] text-white px-4 py-2 rounded-lg"
        >
          + Add Country
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-lg shadow mb-4">
        <div className="relative w-full md:w-80">
          <IoSearch className="absolute left-3 top-3 text-gray-400" />

          <input
            type="text"
            placeholder="Search countries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border pl-10 p-2 rounded-lg w-full"
          />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center items-center py-10">
          <p className="text-lg font-medium">
            Loading Countries...
          </p>
        </div>
      ) : (
        <CountryTable
          countries={filteredCountries}
          handleEdit={openEditModal}
          handleDelete={handleDelete}
        />
      )}

      {/* Modal Form */}
      <CountryForm
        showModal={showModal}
        setShowModal={setShowModal}
        countryName={countryName}
        setCountryName={setCountryName}
        editId={editId}
        handleSave={editId ? handleUpdate : handleSave}
        saving={saving}
      />
    </div>
  );
}
