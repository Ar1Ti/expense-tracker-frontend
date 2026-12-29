
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const AddTransaction = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        type: "EXPENSE",
        amount: "",
        category: "",
        date: "",
        description: ""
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

            const transactionData = {
                ...formData,
                amount: Number(formData.amount),
                user: {
                    id: user.id
                }
            };

            await api.post("/transactions/add", transactionData);

            alert("Transaction added successfully!");

            navigate("/transactions");

        }
        catch (error) {
            console.log("Error:", error);
            console.log("Response status:", error.response?.status);
            console.log("Response data:", error.response?.data);

            alert("Failed to add transaction! Check console.");
        }

    };


    return (
        <div className="max-w-3xl">

            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800">
                    Add Transaction
                </h2>
                <p className="text-gray-500 mt-1">
                    Add your income or expense details.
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
                            placeholder="Enter amount"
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
                            placeholder="e.g. Food, Salary, Shopping"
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
                            placeholder="Enter transaction description"
                            rows="3"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3"
                        />
                    </div>

                    <div className="flex gap-4 pt-2">

                        <button
                            type="submit"
                            className="bg-[#24483F] text-white px-6 py-3 rounded-lg hover:bg-[#19372F]"
                        >
                            Save Transaction
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/transactions")}
                            className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300"
                        >
                            Cancel
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
};

export default AddTransaction;
