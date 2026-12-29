
import { useState } from "react";
import { User, Mail, Pencil } from "lucide-react";
import api from "../../services/api";

const Profile = () => {

    const user = JSON.parse(localStorage.getItem("user"));

    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await api.put(`/users/${user.id}`, formData);

            const updatedUser = {
                ...user,
                name: response.data.name,
                email: response.data.email
            };

            localStorage.setItem("user", JSON.stringify(updatedUser));

            alert("Profile updated successfully!");

            setIsEditing(false);

            window.location.reload();

        } catch (error) {
            console.log("Profile Update Error:", error);
            alert("Failed to update profile!");
        }
    };

    return (
        <div className="max-w-3xl">

            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800">
                    My Profile
                </h2>
                <p className="text-gray-500 mt-1">
                    Manage your account information.
                </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-8">

                <div className="flex items-center justify-between mb-8">

                    <div className="flex items-center gap-4">
                        <div className="bg-[#E8EFEA] p-5 rounded-full">
                            <User size={35} className="text-[#24483F]" />
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-gray-800">
                                {user?.name}
                            </h3>
                            <p className="text-gray-500">
                                Account Profile
                            </p>
                        </div>
                    </div>

                    {!isEditing && (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="flex items-center gap-2 text-[#24483F] font-medium"
                        >
                            <Pencil size={17} />
                            Edit Profile
                        </button>
                    )}

                </div>

                <form onSubmit={handleUpdate} className="space-y-6">

                    <div>
                        <label className="text-sm text-gray-500">
                            Full Name
                        </label>

                        <div className="flex items-center gap-3 mt-2 border border-gray-200 rounded-lg p-3">
                            <User size={18} className="text-gray-400" />

                            {isEditing ? (
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="flex-1 outline-none"
                                />
                            ) : (
                                <span>{user?.name}</span>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="text-sm text-gray-500">
                            Email Address
                        </label>

                        <div className="flex items-center gap-3 mt-2 border border-gray-200 rounded-lg p-3">
                            <Mail size={18} className="text-gray-400" />

                            {isEditing ? (
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="flex-1 outline-none"
                                />
                            ) : (
                                <span>{user?.email}</span>
                            )}
                        </div>
                    </div>

                    {isEditing && (
                        <div className="flex gap-4 pt-2">

                            <button
                                type="submit"
                                className="bg-[#24483F] text-white px-6 py-3 rounded-lg"
                            >
                                Save Changes
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setFormData({
                                        name: user?.name || "",
                                        email: user?.email || ""
                                    });
                                    setIsEditing(false);
                                }}
                                className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg"
                            >
                                Cancel
                            </button>

                        </div>
                    )}

                </form>

            </div>
        </div>
    );
};

export default Profile;
