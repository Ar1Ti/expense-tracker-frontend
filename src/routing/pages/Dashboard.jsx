
import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import api from "../../services/api";

const Dashboard = () => {

    const [dashboardData, setDashboardData] = useState({
        totalIncome: 0,
        totalExpenses: 0,
        balance: 0
    });

    useEffect(() => {

        const fetchDashboard = async () => {
            try {
                const user = JSON.parse(localStorage.getItem("user"));

                const response = await api.get(
                    `/transactions/dashboard/${user.id}`
                );

                setDashboardData(response.data);

            } catch (error) {
                console.log("Dashboard API Error:", error);
            }
        };

        fetchDashboard();

    }, []);

    return (
        <div>

            {/* Dashboard Heading */}
            <div className="mb-10">
                <h2 className="text-3xl font-bold text-gray-800">
                    Dashboard
                </h2>

                <p className="text-gray-500 mt-1">
                    Welcome back! Here's your financial overview.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* Income */}
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-gray-500">Total Income</p>
                        <Wallet className="text-green-600" />
                    </div>

                    <h3 className="text-3xl font-bold text-gray-800">
                        ₹{dashboardData.totalIncome}
                    </h3>
                </div>

                {/* Expenses */}
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-gray-500">Total Expenses</p>
                        <Wallet className="text-red-500" />
                    </div>

                    <h3 className="text-3xl font-bold text-gray-800">
                        ₹{dashboardData.totalExpenses}
                    </h3>
                </div>

                {/* Balance */}
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-gray-500">Current Balance</p>
                        <Wallet className="text-blue-600" />
                    </div>

                    <h3 className="text-3xl font-bold text-gray-800">
                        ₹{dashboardData.balance}
                    </h3>
                </div>

            </div>

        </div>
    );
};

export default Dashboard;
