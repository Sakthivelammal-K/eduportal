import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Courses() {

    const [courses, setCourses] = useState([]);
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [editCourse, setEditCourse] = useState(null);

    const token = localStorage.getItem("token");

    const user = JSON.parse(localStorage.getItem("user"));

    const isStudent = user?.role === "student";

    const [form, setForm] = useState({
        course_name: "",
        course_description: ""
    });

    useEffect(() => {

        fetchCourses();
        fetchEnrolled();

    }, []);

    // FETCH COURSES
    const fetchCourses = async () => {

        try {

            const res = await axios.get(
                "http://127.0.0.1:8000/api/courses",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCourses(res.data);

        } catch (err) {

            console.log(err);
            toast.error("Failed to load courses");
        }
    };

    // FETCH ENROLLED COURSES
    const fetchEnrolled = async () => {

        try {

            const res = await axios.get(
                `http://127.0.0.1:8000/api/my-courses/${user.username}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setEnrolledCourses(res.data);

        } catch (err) {

            console.log(err);
        }
    };

    // CHECK ENROLLMENT
    const isEnrolled = (courseId) => {

        return enrolledCourses.some(
            (c) => c._id === courseId
        );
    };

    // ENROLL
    const enroll = async (courseId) => {

        try {

            await axios.post(
                "http://127.0.0.1:8000/api/enroll",
                {
                    username: user.username,
                    course_id: courseId
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success("Enrolled successfully");

            fetchEnrolled();

        } catch (err) {

            console.log(err);
            toast.error("Enrollment failed");
        }
    };

    // OPEN EDIT
    const openEdit = (course) => {

        setEditCourse(course);

        setForm({
            course_name: course.course_name,
            course_description: course.course_description
        });
    };

    // HANDLE CHANGE
    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // UPDATE COURSE
    const updateCourse = async () => {

        try {

            await axios.put(
                `http://127.0.0.1:8000/api/courses/${editCourse._id}`,
                form,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success("Course updated");

            setEditCourse(null);

            fetchCourses();

        } catch (err) {

            console.log(err);
            toast.error("Update failed");
        }
    };

    // DELETE COURSE
    const deleteCourse = async (courseName) => {

        try {

            await axios.delete(
                `http://127.0.0.1:8000/api/courses/${courseName}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success("Course deleted");

            fetchCourses();

        } catch (err) {

            console.log(err);
            toast.error("Delete failed");
        }
    };

    return (

        <div className="app-container">

            <Sidebar />

            <div className="main">

                <Navbar />

                {/* HEADER */}
                <div className="dashboard-header">

                    <div>
                        <h2>Courses 📚</h2>
                        <p>Explore and manage all available courses.</p>
                    </div>

                </div>

                {/* COURSE GRID */}
                <div className="course-grid">

                    {courses.map((c) => (

                        <div
                            key={c._id}
                            className="course-card"
                        >

                            <h3>{c.course_name}</h3>

                            <p>{c.course_description}</p>

                            {/* STUDENT */}
                            {isStudent && (

                                isEnrolled(c._id) ? (

                                    <button
                                        className="btn-success"
                                        disabled
                                    >
                                        Enrolled ✓
                                    </button>

                                ) : (

                                    <button
                                        className="btn-primary"
                                        onClick={() => enroll(c._id)}
                                    >
                                        Enroll
                                    </button>

                                )
                            )}

                            {/* TEACHER */}
                            {!isStudent && (

                                <div className="course-actions">

                                    <button
                                        className="btn-primary"
                                        onClick={() => openEdit(c)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn-danger"
                                        onClick={() =>
                                            deleteCourse(c.course_name)
                                        }
                                    >
                                        Delete
                                    </button>

                                </div>
                            )}

                        </div>
                    ))}

                </div>

                {/* EDIT MODAL */}
                {editCourse && (

                    <div className="modal-overlay">

                        <div className="edit-modal">

                            <h3>Edit Course</h3>

                            <input
                                type="text"
                                name="course_name"
                                value={form.course_name}
                                onChange={handleChange}
                            />

                            <textarea
                                name="course_description"
                                value={form.course_description}
                                onChange={handleChange}
                                rows="4"
                            />

                            <div className="modal-buttons">

                                <button
                                    className="btn-success"
                                    onClick={updateCourse}
                                >
                                    Update
                                </button>

                                <button
                                    className="btn-danger"
                                    onClick={() => setEditCourse(null)}
                                >
                                    Cancel
                                </button>

                            </div>

                        </div>

                    </div>
                )}

            </div>

        </div>
    );
}

export default Courses;