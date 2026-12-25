
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "../Auth/Login";
import Register from "../Auth/Register";
import { Toaster } from "react-hot-toast";
import Projects from "./components/Projects/Projects";

import AdminDashboard from "./components/Admin/AdminDashboard";
import AdminLayout from "../src/Layout/AdminLayout";


function App() {
    return (
        <>
            <Toaster position="top-center" reverseOrder={false} />

            <Routes>

                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/projects" element={<Projects />} />

                <Route path="/admin" element={<AdminLayout />}>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    
                </Route>

            </Routes>
        </>
    );
}

export default App;
