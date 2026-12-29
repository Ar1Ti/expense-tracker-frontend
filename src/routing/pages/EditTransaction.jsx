
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const EditTransaction = () => {

    const location = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();

    const transaction = location.state?.transaction;

    const [formData, setFormData] = useState({
        type: transaction?.type || "EXPENSE",
        amount: transaction?.amount || "",
        category: transaction?.category || "",
        date: transaction?.date || "",
        description: transaction?.description || ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const user = JSON.parse(localStorage.getItem("user"));

            const updatedTransaction = {
                ...formData,
                amount: Number(formData.amount),
                user: {
                    id: user.id
                }
            };

            await api.put(`/transactions/${id}`, updatedTransaction);

            alert("Transaction updated successfully!");

            navigate("/transactions");

        } catch (error) {
            console.log("Update Error:", error);
            alert("Failed to update transaction!");
        }
    };

    if (!transaction) {
        return <p>Transaction details not found. Please go back and select Edit again.</p>;
    }

    return (
        <div className="max-w-3xl">

            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800">
                    Edit Transaction
                </h2>
                <p className="text-gray-500 mt-1">
                    Update your transaction details.
                </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">

                <form onSubmit={handleSubmit} className="space-y-6">

                    <div>
                        <label className="block mb-2 font-medium text-gray-700">
                            Transaction Type
                        </label>

                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg p-3"
                        >
                            <option value="EXPENSE">Expense</option>
                            <option value="INCOME">Income</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 font-medium text-gray-700">
                            Amount (₹)
                        </label>

                        <input
                            type="number"
                            name="amount"
                            value={formData.amount}
                            onChange={handleChange}
                            min="0.01"
                            step="0.01"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium text-gray-700">
                            Category
                        </label>

                        <input
                            type="text"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg p-3"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium text-gray-700">
                            Date
                        </label>

                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg p-3"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium text-gray-700">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="3"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3"
                        />
                    </div>

                    <div className="flex gap-4">

                        <button
                            type="submit"
                            className="bg-[#24483F] text-white px-6 py-3 rounded-lg"
                        >
                            Update Transaction
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/transactions")}
                            className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg"
                        >
                            Cancel
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
};

export default EditTransaction;
