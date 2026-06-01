import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import AnalyticsChart from "../components/AnalyticsChart";

function Dashboard() {

    const [courses, setCourses] = useState([]);
    const [myCourses, setMyCourses] = useState([]);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    const isStudent = user?.role === "student";
    const isTeacher = user?.role === "teacher";

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {

        try {

            // GET ALL COURSES
            const res = await axios.get(
                "http://127.0.0.1:8000/api/courses",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCourses(res.data);

            // GET ENROLLED COURSES
            const enrolledRes = await axios.get(
                `http://127.0.0.1:8000/api/my-courses/${user.username}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            // STUDENT
            if (isStudent) {
                setMyCourses(enrolledRes.data || []);
            }

            // TEACHER
            if (isTeacher) {

                const teacherCourses = res.data.filter(
                    (c) => c.teacher === user.username
                );

                setMyCourses(teacherCourses);
            }

        } catch (err) {

            console.log(err);
            toast.error("Dashboard load failed");
        }
    };

    return (

        <div className="app-container">

            <Sidebar open={sidebarOpen} />

            <div className="main">

                <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

                {/* HEADER */}
                <div className="dashboard-header">

                    <div>
                        <h2>
                            Welcome back, {user?.username} 👋
                        </h2>

                        <p>
                            Manage your courses and track progress easily.
                        </p>
                    </div>

                </div>

                {/* DASHBOARD CARDS */}
                <div className="dashboard-cards">

                    {/* TOTAL COURSES */}
                    <div className="dash-card purple">

                        <h4>Total Courses</h4>

                        <h1>{courses.length}</h1>

                    </div>

                    {/* MY COURSES */}
                    <div className="dash-card blue">

                        <h4>
                            {isStudent
                                ? "My Enrollments"
                                : "Created Courses"}
                        </h4>

                        <h1>{myCourses.length}</h1>

                    </div>

                    {/* PROGRESS */}
                    <div className="dash-card green">

                        <h4>
                            {isStudent
                                ? "Learning Progress"
                                : "Teaching Load"}
                        </h4>

                        <h1>
                            {isStudent
                                ? `${myCourses.length * 10}%`
                                : myCourses.length}
                        </h1>

                    </div>

                    {/* STATUS */}
                    <div className="dash-card orange">

                        <h4>Status</h4>

                        <h1>Active</h1>

                    </div>

                </div>

                {/* TEACHER ANALYTICS */}
                {isTeacher && (

                    <div className="analytics-section">

<div className="analytics-card">

    <div className="analytics-header">
        <h3>Course Performance Overview</h3>
        <p>Monitor your teaching performance and student engagement</p>
    </div>

    {/* CHART AREA */}
    <div className="analytics-body">
        <AnalyticsChart />
    </div>

    {/* KPI ROW */}
    <div className="analytics-kpis">

        <div className="kpi-box">
            <h4>Total Courses</h4>
            <p>{courses.length}</p>
        </div>

        <div className="kpi-box">
            <h4>My Courses</h4>
            <p>{myCourses.length}</p>
        </div>

        <div className="kpi-box">
            <h4>Engagement</h4>
            <p>High</p>
        </div>

    </div>

</div>
                        <div className="activity-card">

                            <h3>Recent Activity</h3>

                            <div className="notification-feed">

    <div className="notification-item">
        <div className="avatar">👨‍🎓</div>
        <div className="notif-content">
            <p>Student enrolled in your course</p>
            <span>Just now</span>
        </div>
        <div className="live-dot"></div>
    </div>

    <div className="notification-item">
        <div className="avatar">➕</div>
        <div className="notif-content">
            <p>New course created successfully</p>
            <span>10 min ago</span>
        </div>
    </div>

    <div className="notification-item">
        <div className="avatar">📊</div>
        <div className="notif-content">
            <p>Analytics report updated</p>
            <span>1 hour ago</span>
        </div>
    </div>

    <div className="notification-item">
        <div className="avatar">🎓</div>
        <div className="notif-content">
            <p>Teaching performance improved</p>
            <span>Today</span>
        </div>
    </div>

</div>

                        </div>

                    </div>
                )}

                {/* ALL COURSES */}
                <div className="courses-section">

                    <h3>All Courses</h3>

                    <div className="course-grid">

                        {courses.map((c) => (

                            <div
                                key={c._id}
                                className="course-card"
                            >

                                <h4>{c.course_name}</h4>

                                <p>{c.course_description}</p>

                            </div>

                        ))}

                    </div>

                </div>

                {/* STUDENT ONLY */}
                {isStudent && (

                    <div className="courses-section">

                        <h3>My Enrolled Courses</h3>

                        {myCourses.length === 0 ? (

                            <div className="empty-box">
                                No enrolled courses yet
                            </div>

                        ) : (

                            <div className="course-grid">

                                {myCourses.map((c) => (

                                    <div
                                        key={c._id}
                                        className="course-card"
                                    >

                                        <h4>{c.course_name}</h4>

                                        <p>{c.course_description}</p>

                                        <button
                                            className="view-course-btn"
                                            onClick={() =>
                                                navigate("/courses", {
                                                    state: {
                                                        courseId: c._id
                                                    }
                                                })
                                            }
                                        >
                                            View Course
                                        </button>

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>

                )}

            </div>

        </div>
    );
}

export default Dashboard;