import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function CourseDetails() {

    const { id } = useParams();

    const [course, setCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [selectedLesson, setSelectedLesson] = useState(null);
    const [progress, setProgress] = useState([]);
    const [loading, setLoading] = useState(true);

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {

        try {

            const token = localStorage.getItem("token");

            // COURSE
            const courseRes = await axios.get(
                `http://127.0.0.1:8000/api/courses/${id}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            // LESSONS
            const lessonRes = await axios.get(
                `http://127.0.0.1:8000/api/lessons/${id}`
            );

            // PROGRESS
            const progressRes = await axios.get(
                `http://127.0.0.1:8000/api/progress/${user.username}/${id}`
            );

            setCourse(courseRes.data);
            setLessons(lessonRes.data);
            setProgress(progressRes.data || []);

        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    const isCompleted = (lessonId) => {
        return progress.some(p => p.lesson_id === lessonId);
    };

    const markComplete = async (lessonId) => {

        try {

            const token = localStorage.getItem("token");

            await axios.post(
                "http://127.0.0.1:8000/api/progress/complete",
                {
                    username: user.username,
                    course_id: id,
                    lesson_id: lessonId
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setProgress([
                ...progress,
                { lesson_id: lessonId }
            ]);

        } catch (err) {
            console.log(err);
        }
    };

    if (loading) {
        return (
            <div className="course-loading">
                Loading course...
            </div>
        );
    }
    const undoComplete = async (lessonId) => {

    try {

        const token = localStorage.getItem("token");

        await axios.delete(
            "http://127.0.0.1:8000/api/progress/undo",
            {
                data: {
                    username: user.username,
                    course_id: id,
                    lesson_id: lessonId
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setProgress(
            progress.filter(p => p.lesson_id !== lessonId)
        );

    } catch (err) {
        console.log(err);
    }
};

    return (

        <div className="app-container">

            <Sidebar />

            <div className="main">

                <Navbar />

                <div className="course-layout">

                    {/* LEFT SIDEBAR */}
                    <div className="course-sidebar">

                        <div className="sidebar-header">
                            <h3>📚 Lessons</h3>
                            <p>
                                {progress.length}/{lessons.length} completed
                            </p>
                        </div>

                        {lessons.map((lesson, index) => (

                            <div
                                key={lesson._id}
                                className={`lesson-item ${
                                    selectedLesson?._id === lesson._id
                                        ? "active-lesson"
                                        : ""
                                }`}
                                onClick={() => setSelectedLesson(lesson)}
                            >

                                <div className="lesson-index">
                                    {index + 1}
                                </div>

                                <div className="lesson-title">
                                    {lesson.title}
                                </div>

                                {/* STATUS */}
                                <div style={{ marginLeft: "auto" }}>
                                    {isCompleted(lesson._id) ? (
                                        <span style={{ color: "green" }}>
                                            ✔
                                        </span>
                                    ) : (
                                        <span style={{ color: "gray" }}>
                                            ○
                                        </span>
                                    )}
                                </div>

                            </div>

                        ))}

                    </div>

                    {/* MAIN CONTENT */}
                    <div className="course-main">

                        <div className="course-header">

                            <h1>{course.course_name}</h1>

                            <p>{course.course_description}</p>

                            <button
                                className="start-btn"
                                onClick={() => {
                                    if (lessons.length > 0) {
                                        setSelectedLesson(lessons[0]);
                                    }
                                }}
                            >
                                ▶ Start Learning
                            </button>

                        </div>

                        <div className="lesson-content">

                            {selectedLesson ? (

                                <>
                                    <h2>{selectedLesson.title}</h2>

                                    <p>{selectedLesson.content}</p>

                                  {isCompleted(selectedLesson._id) ? (

    <button
        className="start-btn"
        style={{ background: "#ef4444" }}
        onClick={() => undoComplete(selectedLesson._id)}
    >
        Undo Complete
    </button>

) : (

    <button
        className="start-btn"
        onClick={() => markComplete(selectedLesson._id)}
    >
        Mark Complete
    </button>

)}
                                </>

                            ) : (

                                <div className="empty-state">
                                    Select a lesson to start learning
                                </div>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default CourseDetails;