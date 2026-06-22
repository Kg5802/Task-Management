import { useState } from "react";
import { IoSearch } from "react-icons/io5";

import StateTable from "../../Components/states/StateTable";
import StateForm from "../../Components/states/StateForm";

import useStates from "../../hooks/useStates";
import useCountry from "../../hooks/useCountry";

import {
  createState,
  updateState,
  deleteState,
} from "../../Service/stateService";

import {
  successToast,
  errorToast,
} from "../../utils/toast";

const States = () => {
  const { states = [], loading, fetchStates } = useStates();
  const { countries = [] } = useCountry();

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [stateName, setStateName] = useState("");
  const [country, setCountry] = useState("");
  const [saving, setSaving] = useState(false);

  // Reset Form
  const resetForm = () => {
    setShowModal(false);
    setEditId(null);
    setStateName("");
    setCountry("");
  };

  // Create State
  const handleSave = async (e) => {
    e.preventDefault();

    if (!stateName.trim()) {
      return errorToast("State Name is required");
    }

    if (!country) {
      return errorToast("Country is required");
    }

    try {
      setSaving(true);

      await createState({
        state: stateName,
        country,
      });

      successToast("State Created Successfully");

      await fetchStates();

      resetForm();
    } catch (error) {
      console.error(error);
      errorToast("Failed to Create State");
    } finally {
      setSaving(false);
    }
  };

  // Edit State
  const handleEdit = (item) => {
    setEditId(item._id);

    setStateName(item.state);

    setCountry(
      typeof item.country === "object"
        ? item.country._id
        : item.country
    );

    setShowModal(true);
  };

  // Update State
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!stateName.trim()) {
      return errorToast("State Name is required");
    }

    if (!country) {
      return errorToast("Country is required");
    }

    try {
      setSaving(true);

      await updateState(editId, {
        state: stateName,
        country,
      });

      successToast("State Updated Successfully");

      await fetchStates();

      resetForm();
    } catch (error) {
      console.error(error);
      errorToast("Failed to Update State");
    } finally {
      setSaving(false);
    }
  };

  // Delete State
  const handleDelete = async (item) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this state?"
    );

    if (!confirmDelete) return;

    try {
      await deleteState(item._id);

      successToast("State Deleted Successfully");

      await fetchStates();
    } catch (error) {
      console.error(error);
      errorToast("Failed to Delete State");
    }
  };

  // Search By State + Country
  const filteredStates = states.filter((item) => {
    const searchText = search.toLowerCase().trim();

    const stateName = item.state?.toLowerCase() || "";

    const countryName =
      typeof item.country === "object"
        ? item.country?.country?.toLowerCase() || ""
        : item.country?.toLowerCase() || "";

    return (
      stateName.includes(searchText) ||
      countryName.includes(searchText)
    );
  });

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            States
          </h1>

          <p className="text-gray-500">
            Manage all states
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg"
        >
          + Add State
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-lg shadow mb-5">
        <div className="relative">
          <IoSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />

          <input
            type="text"
            placeholder="Search by State or Country..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-center py-10 text-lg">
          Loading States...
        </div>
      ) : (
        <StateTable
          states={filteredStates}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      )}

      {/* Modal */}
      <StateForm
        showModal={showModal}
        setShowModal={setShowModal}
        stateName={stateName}
        setStateName={setStateName}
        country={country}
        setCountry={setCountry}
        editId={editId}
        handleSubmit={
          editId ? handleUpdate : handleSave
        }
        saving={saving}
        countries={countries}
      />
    </div>
  );
};

export default States;