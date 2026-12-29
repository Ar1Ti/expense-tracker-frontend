
import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import TransactionCard from "../components/TransactionCard";

const Transactions = () => {

    const [transactions, setTransactions] = useState([]);
    const [filterType, setFilterType] = useState("ALL");
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();



    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this transaction?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/transactions/${id}`);

            setTransactions((prevTransactions) =>
                prevTransactions.filter(
                    (transaction) => transaction.id !== id
                )
            );

            alert("Transaction deleted successfully!");

        } catch (error) {
            console.log("Delete Error:", error);
            alert("Failed to delete transaction!");
        }
    };


    const filteredTransactions = transactions.filter((transaction) => {

        const matchesType =
            filterType === "ALL" || transaction.type === filterType;

        const matchesSearch =
            transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            transaction.category.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesType && matchesSearch;
    });


    useEffect(() => {

        const fetchTransactions = async () => {
            try {
                const user = JSON.parse(localStorage.getItem("user"));

                const response = await api.get(
                    `/transactions/user/${user.id}`
                );

                setTransactions(response.data);

            } catch (error) {
                console.log("Transaction API Error:", error);
            }
        };

        fetchTransactions();

    }, []);

    return (
        <div>

            {/* Header */}
            <div className="flex justify-between items-center mb-8">

                <div>
                    <h2 className="text-3xl font-bold text-gray-800">
                        Transactions
                    </h2>

                    <p className="text-gray-500 mt-1">
                        Manage and track all your transactions.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/add-transaction")}
                    className="flex items-center gap-2 bg-[#24483F] text-white px-5 py-3 rounded-lg hover:bg-[#19372F] transition"
                >
                    <Plus size={20} />
                    Add Transaction
                </button>

            </div>

            {/* Search and Filter */}
            <div className="bg-white p-5 rounded-xl shadow-sm mb-6 flex flex-col md:flex-row gap-4">

                <div className="flex items-center border border-gray-300 rounded-lg px-3 flex-1">

                    <Search size={18} className="text-gray-400" />


                    <input
                        type="text"
                        placeholder="Search transactions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full p-3 outline-none border-none"
                    />


                </div>


                <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="border border-gray-300 rounded-lg p-3"
                >
                    <option value="ALL">All Transactions</option>
                    <option value="INCOME">Income</option>
                    <option value="EXPENSE">Expense</option>
                </select>


            </div>

            {/* Transaction Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

                <table className="w-full text-left">

                    <thead className="bg-gray-50 text-gray-600">
                        <tr>
                            <th className="p-4">Description</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Date</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Amount</th>
                            <th className="p-4 text-left">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {transactions.length > 0 ? (

                            filteredTransactions.map((transaction) => (
                                <TransactionCard
                                    key={transaction.id}
                                    transaction={transaction}
                                    onEdit={(transaction) =>
                                        navigate(`/edit-transaction/${transaction.id}`, {
                                            state: { transaction }
                                        })
                                    }
                                    onDelete={handleDelete}
                                />
                            ))

                        ) : (

                            <tr>
                                <td
                                    colSpan="5"
                                    className="text-center p-10 text-gray-500"
                                >
                                    No transactions to display.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default Transactions;
