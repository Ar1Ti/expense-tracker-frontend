
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const HomePageLayout = () => {
    return (
        <div className="min-h-screen bg-[#F5F3EE] flex">

            <Sidebar />

            <div className="flex-1">

                <Navbar />

                <main className="p-6 md:p-10">
                    <Outlet />
                </main>

            </div>

        </div>
    );
};

export default HomePageLayout;
