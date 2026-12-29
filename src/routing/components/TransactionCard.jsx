
import { Pencil, Trash2 } from "lucide-react";

const TransactionCard = ({ transaction, onEdit, onDelete }) => {

    return (
        <tr className="border-t border-gray-100">

            <td className="p-4 text-gray-700">
                {transaction.description}
            </td>

            <td className="p-4 text-gray-700">
                {transaction.category}
            </td>

            <td className="p-4 text-gray-700">
                {transaction.date}
            </td>

            <td className="p-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${transaction.type === "INCOME"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}>
                    {transaction.type}
                </span>
            </td>

            <td className={`p-4 font-semibold ${transaction.type === "INCOME"
                    ? "text-green-600"
                    : "text-red-500"
                }`}>
                ₹{transaction.amount}
            </td>


{/* //action button */}
            <td className="p-4">
                <div className="flex items-center gap-4">

                    <button
                        onClick={() => onEdit(transaction)}
                        className="text-blue-600 hover:text-blue-800 flex items-center gap-2"
                    >
                        <Pencil size={16} />
                        Edit
                    </button>

                    <button
                        onClick={() => onDelete(transaction.id)}
                        className="text-red-600 hover:text-red-800 flex items-center gap-2"
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>

                </div>
            </td>


        </tr>
    );
};

export default TransactionCard;
