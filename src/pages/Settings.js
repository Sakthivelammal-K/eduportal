import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Settings() {

    const user = JSON.parse(localStorage.getItem("user"));

    const [activeTab, setActiveTab] = useState("profile");

    return (
        <div className="app-container">

            <Sidebar />

            <div className="main">

                <Navbar />

                <div className="settings-container">

                    {/* LEFT MENU */}
                    <div className="settings-menu">

                        <h3>Settings</h3>

                        <button
                            className={activeTab === "profile" ? "active" : ""}
                            onClick={() => setActiveTab("profile")}
                        >
                            👤 Profile
                        </button>

                        <button
                            className={activeTab === "account" ? "active" : ""}
                            onClick={() => setActiveTab("account")}
                        >
                            ⚙️ Account
                        </button>

                        <button
                            className={activeTab === "security" ? "active" : ""}
                            onClick={() => setActiveTab("security")}
                        >
                            🔒 Security
                        </button>

                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="settings-content">

                        {/* PROFILE TAB */}
                        {activeTab === "profile" && (
                            <div className="settings-card">

                                <h2>Profile Information</h2>

                                <div className="profile-box">

                                    <div className="big-avatar">
                                        {user?.avatar ? (
                                            <img src={user.avatar} />
                                        ) : (
                                            user?.username?.charAt(0).toUpperCase()
                                        )}
                                    </div>

                                    <div>
                                        <h3>{user?.username}</h3>
                                        <p>{user?.role}</p>
                                    </div>

                                </div>

                                <label>Name</label>
                                <input value={user?.username} disabled />

                                <label>Role</label>
                                <input value={user?.role} disabled />

                            </div>
                        )}

                        {/* ACCOUNT TAB */}
                        {activeTab === "account" && (
                            <div className="settings-card">
                                <h2>Account Settings</h2>

                                <label>Email</label>
                                <input placeholder="Enter email" />

                                <label>Change Password</label>
                                <input type="password" placeholder="New password" />

                                <button className="save-btn">Save Changes</button>
                            </div>
                        )}

                        {/* SECURITY TAB */}
                        {activeTab === "security" && (
                            <div className="settings-card">
                                <h2>Security</h2>

                                <p>Manage your login and security options</p>

                                <button className="danger-btn">
                                    Logout All Devices
                                </button>
                            </div>
                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Settings;