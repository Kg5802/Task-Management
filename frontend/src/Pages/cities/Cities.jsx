import { useState } from "react";
import { IoSearch } from "react-icons/io5";

import CityTable from "../../Components/cities/CityTable";
import CityForm from "../../Components/cities/CityForm";

import useCity from "../../hooks/useCity";

import {
  deleteCity,
  createCity,
  updateCity,
} from "../../Service/cityService";

import {
  successToast,
  errorToast,
} from "../../utils/toast";

const Cities = () => {
  const {
    cities = [],
    loading,
    fetchCities,
  } = useCity();


  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [editId, setEditId] = useState(null);

  const [cityName, setCityName] = useState("");
  const [state, setState] = useState("");
  const [zipCodes, setZipCodes] = useState("");

  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setCityName("");
    setState("");
    setZipCodes("");
    setEditId(null);
    setShowModal(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      await createCity({
        city: cityName,
        state,
        zipCodes,
      });

      successToast("City Created Successfully");

      await fetchCities();

      resetForm();
    } catch (error) {
      console.log(error);
      errorToast("Create Failed");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setCityName(item.city);
    setState(item.state?._id || "");
    setZipCodes(item.zipCodes || "");

    setShowModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      await updateCity(editId, {
        city: cityName,
        state,
        zipCodes,
      });

      successToast("City Updated Successfully");

      await fetchCities();

      resetForm();
    } catch (error) {
      console.log(error);
      errorToast("Update Failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    try {
      await deleteCity(item._id);

      successToast("City Deleted Successfully");

      await fetchCities();
    } catch (error) {
      console.log(error);
      errorToast("Delete Failed");
    }
  };


 const filteredCities = (cities || []).filter((item) => {
  const cityName = item?.city || "Unknown";

  const stateName =
    typeof item?.state === "object"
      ? item?.state?.state || "Unknown"
      : item?.state || "Unknown";

  const countryName =
    typeof item?.state?.country === "object"
      ? item?.state?.country?.country || "Unknown"
      : item?.state?.country || "Unknown";

  const searchText = search.toLowerCase();

  return (
    cityName.toLowerCase().includes(searchText) ||
    stateName.toLowerCase().includes(searchText) ||
    countryName.toLowerCase().includes(searchText)
  );
});

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">
            Cities
          </h1>

          <p className="text-gray-500">
            Manage all cities
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg"
        >
          + Add City
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <div className="relative">
          <IoSearch className="absolute left-3 top-3 text-gray-400" />

          <input
            type="text"
            placeholder="Search City / State"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full border rounded-lg pl-10 p-2"
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-10">
          Loading Cities...
        </div>
      ) : (
        <CityTable
          cities={filteredCities}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      )}

      <CityForm
        showModal={showModal}
        setShowModal={setShowModal}
        cityName={cityName}
        setCityName={setCityName}
        state={state}
        setState={setState}
        zipCodes={zipCodes}
        setZipCodes={setZipCodes}
        editId={editId}
        handleSubmit={
          editId ? handleUpdate : handleSave
        }
        saving={saving}
      />
    </div>
  );
};

export default Cities;