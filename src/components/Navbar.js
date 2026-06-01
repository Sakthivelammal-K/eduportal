import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

function Navbar({ toggleSidebar }) {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    const [openProfile, setOpenProfile] = useState(false);
    const dropdownRef = useRef(null);

    const logout = () => {
        localStorage.clear();
        navigate("/");
    };

    // ✅ FIX: use CLICK instead of mousedown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setOpenProfile(false);
            }
        };

        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    return (
        <div className="navbar">

            {/* LEFT */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <button className="menu-btn" onClick={toggleSidebar}>
                    ☰
                </button>
                <h3 style={{ margin: 0 }}>📘 EduPortal</h3>
            </div>

            {/* RIGHT */}
            <div className="navbar-right">

                <span className="user-role">{user?.role}</span>

                {/* PROFILE */}
                <div
                    className="profile-wrapper"
                    ref={dropdownRef}
                    onClick={(e) => e.stopPropagation()}  // 🔥 IMPORTANT FIX
                >

                    {/* AVATAR */}
                    <div
                        className="profile-avatar"
                        onClick={() => setOpenProfile(!openProfile)}
                    >
                        {user?.avatar ? (
                            <img src={user.avatar} alt="profile" className="avatar-img" />
                        ) : (
                            user?.username?.charAt(0).toUpperCase()
                        )}
                    </div>

                    {/* DROPDOWN */}
                    {openProfile && (
                        <div className={`profile-hover-card ${openProfile ? "show" : ""}`}>

                            <div className="profile-top">
                                <div className="profile-avatar-large">
                                    {user?.avatar ? (
                                        <img src={user.avatar} alt="profile" />
                                    ) : (
                                        user?.username?.charAt(0).toUpperCase()
                                    )}
                                </div>

                                <div>
                                    <h4>{user?.username}</h4>
                                    <p>{user?.role}</p>
                                </div>
                            </div>

                            <div className="profile-divider"></div>


                            <button
                                className="profile-action"
                                onClick={() => {
                                    setOpenProfile(false);
                                    navigate("/settings");
                                }}
                            >
                                ⚙️ Settings
                            </button>

                            <button
                                className="profile-action logout"
                                onClick={logout}
                            >
                                🚪 Logout
                            </button>

                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default Navbar;