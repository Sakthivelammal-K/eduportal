import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function AddCourse() {

    const user = JSON.parse(localStorage.getItem("user"));

    const [form, setForm] = useState({
        course_name: "",
        course_description: "",
        teacher: user?.username || ""
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                "http://127.0.0.1:8000/api/courses",
                form
            );

            toast.success("Course added successfully");

            // CLEAR FORM
            setForm({
                course_name: "",
                course_description: "",
                teacher: user?.username || ""
            });

        } catch (err) {

            console.log(err);
            toast.error("Error adding course");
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
                        <h2>Add New Course 📘</h2>
                        <p>Create and manage your teaching content.</p>
                    </div>

                </div>

                {/* FORM CARD */}
                <div className="form-card">

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">

                            <label>Course Name</label>

                            <input
                                type="text"
                                name="course_name"
                                value={form.course_name}
                                onChange={handleChange}
                                placeholder="Enter course name"
                                required
                            />

                        </div>

                        <div className="form-group">

                            <label>Course Description</label>

                            <textarea
                                name="course_description"
                                value={form.course_description}
                                onChange={handleChange}
                                placeholder="Enter course description"
                                rows="5"
                                required
                            />

                        </div>

                        <div className="form-group">

                            <label>Teacher</label>

                            <input
                                type="text"
                                name="teacher"
                                value={form.teacher}
                                disabled
                            />

                        </div>

                        <button
                            type="submit"
                            className="submit-btn"
                        >
                            ➕ Add Course
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default AddCourse;