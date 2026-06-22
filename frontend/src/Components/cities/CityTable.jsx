import { FaEdit, FaTrash } from "react-icons/fa";

const CityTable = ({
  cities,
  handleEdit,
  handleDelete,
}) => {

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left p-4">
              City
            </th>
            <th className="text-left p-4">
              State
            </th>
            <th className="text-left p-4">
              Country
            </th>
            <th className="text-left p-4">
              Zip Code
            </th>
            <th className="text-right p-4">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {cities.length > 0 ? (
            cities.map((item) => (
              <tr
                key={item._id}
                className="border-b"
              >
                <td className="p-4">
                  {item.city}
                </td>

                <td className="p-4">
                  {item.state?.state}
                </td>

                <td className="p-4">
                  {
                    item.state?.country
                      ?.country
                  }
                </td>

                <td className="p-4">
                  {item.zipCodes}
                </td>

                <td className="p-4">
                  <div className="flex justify-end gap-4">
                    <button
                      onClick={() =>
                        handleEdit(item)
                      }
                    >
                      <FaEdit className="text-purple-600" />
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(item)
                      }
                    >
                      <FaTrash className="text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="5"
                className="text-center p-6"
              >
                No Cities Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CityTable;