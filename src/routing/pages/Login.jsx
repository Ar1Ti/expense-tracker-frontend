
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        console.log("Email being sent:", email);

        try {
            const response = await api.post("/users/login", {
                email,
                password
            });

            if (response.data) {
                console.log("Login successful", response.data);

                // Store logged-in user details
                localStorage.setItem("user", JSON.stringify(response.data));

                navigate("/dashboard");
            } else {
                alert("Invalid email or password");
            }

        } catch (error) {
            console.log("Login failed", error);
            alert("Login failed. Please try again.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#F5F3EE] p-4">

            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2">

                {/* Left Section */}
                <div className="bg-[#24483F] text-white p-12 flex flex-col justify-center">

                    <h1 className="text-3xl font-bold mb-4">
                        Expense Tracker
                    </h1>

                    <p className="text-lg text-gray-200 mb-6">
                        Manage your money. Track your spending.
                        Build better financial habits.
                    </p>

                    <p className="text-sm text-gray-300">
                        Take control of your finances, one transaction at a time.
                    </p>

                </div>

                {/* Right Section */}
                <div className="p-8 md:p-12 flex flex-col justify-center">

                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                        Welcome Back!
                    </h2>

                    <p className="text-gray-500 mb-8">
                        Please login to your account.
                    </p>

                    <form onSubmit={handleLogin}>

                        <div className="mb-5">
                            <label className="block text-gray-700 mb-2">
                                Email Address
                            </label>

                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                type="email"
                                placeholder="Enter your email"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#24483F]"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-gray-700 mb-2">
                                Password
                            </label>

                            <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                type="password"
                                placeholder="Enter your password"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#24483F]"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#24483F] text-white py-3 rounded-lg font-semibold hover:bg-[#19372F] transition"
                        >
                            Login
                        </button>

                    </form>

                    <p className="text-center text-gray-600 mt-6">
                        Don't have an account?{" "}
                        <Link to="/signup" className="text-[#24483F] font-semibold">
                            Sign Up
                        </Link>
                    </p>

                </div>

            </div>

        </div>
    );
};

export default Login;
