import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function ManageLessons() {

    const { id } = useParams();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [lessons, setLessons] = useState([]);

    useEffect(() => {
        fetchLessons();
    }, []);

    const fetchLessons = async () => {

        try {

            const res = await axios.get(
                `http://127.0.0.1:8000/api/lessons/${id}`
            );

            setLessons(res.data);

        } catch (err) {
            console.log(err);
        }
    };

    const addLesson = async () => {

        try {

            await axios.post(
                "http://127.0.0.1:8000/api/lessons",
                {
                    course_id: id,
                    title,
                    content
                }
            );

            toast.success("Lesson added");

            setTitle("");
            setContent("");

            fetchLessons();

        } catch (err) {
            console.log(err);
            toast.error("Failed to add lesson");
        }
    };

    const deleteLesson = async (lessonId) => {

        try {

            await axios.delete(
                `http://127.0.0.1:8000/api/lessons/${lessonId}`
            );

            toast.success("Lesson deleted");

            fetchLessons();

        } catch (err) {
            console.log(err);
        }
    };

return (

    <div className="app-container">

        {/* SIDEBAR */}
        <Sidebar />

        <div className="main">

            {/* NAVBAR */}
            <Navbar />

            {/* PAGE CONTENT */}
            <div className="manage-layout">

                {/* LEFT FORM */}
                <div className="manage-left">

                    <div className="card">

                        <h2>➕ Add Lesson</h2>

                        <input
                            placeholder="Lesson Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        <textarea
                            placeholder="Lesson Content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />

                        <button onClick={addLesson}>
                            Add Lesson
                        </button>

                    </div>

                </div>

                {/* RIGHT LIST */}
                <div className="manage-right">

                    <h2>📚 Lessons</h2>

                    {lessons.map((lesson, index) => (

                        <div key={lesson._id} className="lesson-card">

                            <h4>{index + 1}. {lesson.title}</h4>

                            <button
                                onClick={() => deleteLesson(lesson._id)}
                            >
                                Delete
                            </button>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    </div>

);
}

export default ManageLessons;

const styles = {

    page: {
        display: "flex",
        gap: "20px",
        padding: "25px",
        background: "#f4f6fb",
        minHeight: "100vh",
        fontFamily: "Arial"
    },

    left: {
        width: "35%"
    },

    right: {
        width: "65%"
    },

    card: {
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
    },

    heading: {
        marginBottom: "15px"
    },

    input: {
        width: "100%",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "8px",
        border: "1px solid #ddd"
    },

    textarea: {
        width: "100%",
        padding: "10px",
        height: "120px",
        marginBottom: "10px",
        borderRadius: "8px",
        border: "1px solid #ddd",
        resize: "none"
    },

    button: {
        width: "100%",
        padding: "10px",
        border: "none",
        borderRadius: "8px",
        background: "#4f46e5",
        color: "white",
        cursor: "pointer"
    },

    lessonCard: {
        background: "white",
        padding: "15px",
        borderRadius: "12px",
        marginBottom: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
    },

    lessonTop: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "8px"
    },

    badge: {
        background: "#eef2ff",
        color: "#4f46e5",
        padding: "4px 10px",
        borderRadius: "20px",
        fontSize: "12px"
    },

    lessonTitle: {
        margin: "5px 0"
    },

    lessonPreview: {
        fontSize: "13px",
        color: "#6b7280"
    },

    deleteBtn: {
        background: "#ef4444",
        color: "white",
        border: "none",
        padding: "5px 10px",
        borderRadius: "6px",
        cursor: "pointer"
    },

    empty: {
        color: "#6b7280"
    }
};