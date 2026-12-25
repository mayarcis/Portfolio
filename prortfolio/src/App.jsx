import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "../Auth/Login"
import Register from "../Auth/Register";
import { Toaster } from "react-hot-toast";
import Projects from "./components/Projects/Projects";
function App() {
  return (
        <>
            <Toaster position="top-center"
             reverseOrder={false} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/projects" element={<Projects/>} />

            </Routes>
        </>
    );
}

export default App;
