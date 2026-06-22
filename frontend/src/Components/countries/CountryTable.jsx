import { FaEdit, FaTrash } from "react-icons/fa";

const CountryTable = ({
  countries,
  handleEdit,
  handleDelete,
}) => {
  
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="text-left p-4">
              Country Name
            </th>

            <th className="text-center p-4">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {countries?.map((country) => (
            <tr
              key={country._id}
              className="border-b hover:bg-gray-50"
            >
              <td className="p-4">
                {country.country}
              </td>

              <td className="p-4">
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => handleEdit(country)}
                    className="text-purple-600 hover:text-purple-800"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => handleDelete(country)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {countries?.length === 0 && (
            <tr>
              <td
                colSpan="2"
                className="text-center p-5 text-gray-500"
              >
                No Countries Found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="p-4 text-sm text-gray-500">
        Showing {countries?.length || 0} entries
      </div>
    </div>
  );
};

export default CountryTable;