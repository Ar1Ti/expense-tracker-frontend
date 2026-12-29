
import { User } from "lucide-react";

const Navbar = () => {

    const user = JSON.parse(localStorage.getItem("user") || "null");

    return (
        <div className="bg-white px-6 py-4 shadow-sm flex justify-end items-center">

            <div className="flex items-center gap-3">

                <div className="text-right">
                    <p className="text-sm font-semibold text-gray-800">
                        {user?.name || "User"}
                    </p>

                    <p className="text-xs text-gray-500">
                        Welcome back
                    </p>
                </div>

                <div className="bg-[#F5F3EE] p-3 rounded-full">
                    <User className="text-[#24483F]" size={22} />
                </div>

            </div>

        </div>
    );
};

export default Navbar;
