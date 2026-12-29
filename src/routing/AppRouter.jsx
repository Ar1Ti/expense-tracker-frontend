
import { createBrowserRouter } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Profile from "./pages/Profile";

import HomePageLayout from "./layouts/HomePageLayout";
import AddTransaction from "./pages/AddTransaction";
import EditTransaction from "./pages/EditTransaction";

const AppRouter = createBrowserRouter([

    {
        path: "/",
        element: <Login />
    },

    {
        path: "/signup",
        element: <Signup />
    },

    {
        element: <HomePageLayout />,
        children: [
            {
                path: "/dashboard",
                element: <Dashboard />
            },
            {
                path: "/transactions",
                element: <Transactions />
            },
            {
                path: "/profile",
                element: <Profile />
            },
            {
                path: "/add-transaction",
                element: <AddTransaction />
            },
            {
                path: "/edit-transaction/:id",
                element: <EditTransaction />
            }
        ]
    }

]);

export default AppRouter;
