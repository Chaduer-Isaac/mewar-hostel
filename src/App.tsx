import { Routes, Route, Link } from "react-router-dom";
import Landing from "./Pages/Landing";
import SignUp from "./Pages/SignUp";
import Login from "./Pages/Login";

export default function App() {
  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold flex items-center gap-2">
            <span className="inline-block rounded bg-white text-white px-2 py-1"><img className="w-10" src="logo.png" alt="" /></span>
            <span>Mewar University Hostel Services</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-gray-600 hover:text-gray-900">Login</Link>
            <Link to="/signup" className="px-3 py-1.5 rounded bg-blue-700 text-white hover:bg-blue-800">Sign Up</Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}
