import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ProtectedRoute from "./components/ProtectedRoute";
import Settings from "./pages/Settings";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import AddCourse from "./pages/AddCourse";
import CourseDetails from "./pages/CourseDetails";
import ManageLessons from "./pages/ManageLessons";

function App() {
    return (
        <BrowserRouter>

            <ToastContainer position="top-right" autoClose={2000} />

            <Routes>

                {/* PUBLIC ROUTES */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* PROTECTED ROUTES */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["student", "teacher"]}>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/courses"
                    element={
                        <ProtectedRoute allowedRoles={["student", "teacher"]}>
                            <Courses />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/add-course"
                    element={
                        <ProtectedRoute allowedRoles={["teacher"]}>
                            <AddCourse />
                        </ProtectedRoute>
                    }
                />
                <Route path="/settings" element={<Settings />} />

                <Route path="/courses/:id" element={<CourseDetails />} />

                <Route
    path="/course/:id/lessons"
    element={<ManageLessons />}
/>

                <Route path="*" element={<h2 style={{ padding: "20px" }}>Page Not Found</h2>} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;