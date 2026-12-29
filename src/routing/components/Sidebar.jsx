
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    ReceiptText,
    User,
    LogOut
} from "lucide-react";

const Sidebar = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <aside className="w-64 bg-[#24483F] text-white p-6 hidden md:block">

            <h1 className="text-2xl font-bold mb-10">
                Expense Tracker
            </h1>

            <nav className="space-y-4">

                <Link
                    to="/dashboard"
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                        location.pathname === "/dashboard"
                            ? "bg-white/20"
                            : "hover:bg-white/10"
                    }`}
                >
                    <LayoutDashboard size={20} />
                    Dashboard
                </Link>

                <Link
                    to="/transactions"
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                        location.pathname === "/transactions"
                            ? "bg-white/20"
                            : "hover:bg-white/10"
                    }`}
                >
                    <ReceiptText size={20} />
                    Transactions
                </Link>

                <Link
                    to="/profile"
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                        location.pathname === "/profile"
                            ? "bg-white/20"
                            : "hover:bg-white/10"
                    }`}
                >
                    <User size={20} />
                    Profile
                </Link>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 w-full"
                >
                    <LogOut size={20} />
                    Logout
                </button>

            </nav>

        </aside>
    );
};

export default Sidebar;
