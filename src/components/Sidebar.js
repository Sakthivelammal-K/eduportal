import { NavLink } from "react-router-dom";

function Sidebar({ open }) {

const user = JSON.parse(localStorage.getItem("user"));

return (

    <div className={open ? "sidebar open" : "sidebar"}>

        <div className="sidebar-top">

            <h2>🎓 EduPortal</h2>

            <div className="user-box">

                <p>👤 {user?.username}</p>

                <span>{user?.role}</span>

            </div>

        </div>

        <div className="sidebar-links">

            <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                }
            >
                📊 Dashboard
            </NavLink>

            <NavLink
                to="/courses"
                className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                }
            >
                📚 Courses
            </NavLink>

            {user?.role === "teacher" && (

                <NavLink
                    to="/add-course"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    ➕ Add Course
                </NavLink>

            )}

        </div>

    </div>
);

}

export default Sidebar;
