import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

const Signup = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const response = await api.post("/users/register", {
                name,
                email,
                password
            });

            console.log("Registration successful:", response.data);
            alert("Account created successfully!");
            navigate("/");

        } catch (error) {
            console.log("Signup Error:", error.response || error);
            alert("Registration failed. Please try again.");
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
                        Start managing your money smarter.
                    </p>

                    <p className="text-sm text-gray-300">
                        Track your income, control your expenses and build better financial habits.
                    </p>
                </div>

                {/* Right Section */}
                <div className="p-8 md:p-12 flex flex-col justify-center">

                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                        Create Account
                    </h2>

                    <p className="text-gray-500 mb-6">
                        Sign up to get started.
                    </p>

                    <form onSubmit={handleSignup}>

                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#24483F]"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#24483F]"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Create password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#24483F]"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-gray-700 mb-2">
                                Confirm Password
                            </label>

                            <input
                                type="password"
                                placeholder="Confirm password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#24483F]"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#24483F] text-white py-3 rounded-lg font-semibold hover:bg-[#19372F] transition"
                        >
                            Create Account
                        </button>

                    </form>

                    <p className="text-center text-gray-600 mt-6">
                        Already have an account?{" "}
                        <Link to="/" className="text-[#24483F] font-semibold">
                            Login
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    );
};

export default Signup;