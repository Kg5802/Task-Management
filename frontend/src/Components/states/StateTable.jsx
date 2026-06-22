import { FaEdit, FaTrash } from "react-icons/fa";

const StateTable = ({
  states = [],
  handleEdit,
  handleDelete,
}) => {
  return (
    <div className="bg-white rounded-lg shadow">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left p-4">
              State Name
            </th>

            <th className="text-left p-4">
              Country
            </th>

            <th className="text-right p-4">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {states.length > 0 ? (
            states.map((item) => (
              <tr
                key={item._id}
                className="border-b"
              >
                <td className="p-4">
                  {item.state}
                </td>

                <td className="p-4">
                  {item.country?.country || 'N/A'}
                </td>

                <td className="p-4">
                  <div className="flex justify-end gap-4">
                    <button
                      onClick={() =>
                        handleEdit(item)
                      }
                      className="text-blue-500"
                    >
                      <FaEdit />
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(item)
                      }
                      className="text-red-500"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="3"
                className="text-center p-6"
              >
                No States Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StateTable;