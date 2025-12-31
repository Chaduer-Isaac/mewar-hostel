import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/Supabase";

export default function Login() {
  const [mur, setMur] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [roomInfo, setRoomInfo] = useState<{ room: string } | null>(null);

  // For popup card
  const [showPopup, setShowPopup] = useState(false);
  const [studentData, setStudentData] = useState<{
    full_name: string;
    assigned_room: string | null;
  } | null>(null);

  const [message, setMessage] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setRoomInfo(null);
    setLoading(true);

    try {
      //  Normalize mur (uppercase, trimmed)
      const normalizedMur = mur.trim().toUpperCase();

      // 1. Check if student exists by mur
      const { data: student, error } = await supabase
        .from("students")
        .select("id, full_name, mur, password, assigned_room")
        .eq("mur", normalizedMur)
        .maybeSingle(); //  avoids crash if no row

      if (error) throw error;
      if (!student) {
        throw new Error("MUR not found. Please check your number.");
      }

      // 2. Compare password (plaintext for now)
      if (student.password !== password) {
        throw new Error("Invalid password. Please try again.");
      }

      // 3. Success → Show popup + store student data
      setStudentData({
        full_name: student.full_name,
        assigned_room: student.assigned_room,
      });

      if (student.assigned_room) {
        setRoomInfo({ room: student.assigned_room });
        setMessage(
          `Welcome back, ${student.full_name}. Your room is ${student.assigned_room}.`
        );
      } else {
        setMessage(
          "You do not have a room allocated yet. Please contact the warden."
        );
      }

      setShowPopup(true); //  trigger popup
    } catch (err: any) {
      setMessage(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-gray-800 via-gray-500 to-gray-800 opacity-110 grid place-items-center p-4">
      <img
        src="login.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay blur-xs brightness-20"
      />
      <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6 relative">
        <Link
          to="/"
          className="text-sm text-gray-500 hover:text-gray-700 mb-4 inline-block"
        >
          ← Back to Home
        </Link>
        <div className="text-center mb-6">
          <div className="text-2xl font-bold text-indigo-700">Mewar University</div>
          <div className="text-xl mt-1 font-semibold">Student Login</div>
          <p className="text-gray-500 mt-1">
            Login with your MUR number and password
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">MUR Number</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={mur}
              onChange={(e) => setMur(e.target.value)}
              placeholder="Enter your MUR number"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              className="w-full rounded-lg border px-3 py-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-700 text-white py-2.5 font-semibold hover:bg-indigo-800 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-indigo-700 font-medium">
            Sign up here
          </Link>
        </div>

        {message && (
          <div
            className={`mt-4 rounded-lg border p-3 text-sm ${
              message.includes("Welcome") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </div>
        )}
      </div>

      {/* Popup card */}
      {showPopup && studentData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-96 relative">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold text-indigo-700 mb-4">
              Welcome Back!
            </h2>
            <p className="text-lg">
              Hello <span className="font-semibold">{studentData.full_name}</span>,
            </p>
            {studentData.assigned_room ? (
              <p className="mt-2 text-green-700 font-medium">
                Your assigned room is{" "}
                <span className="font-bold">{studentData.assigned_room}</span>.
              </p>
            ) : (
              <p className="mt-2 text-red-600 font-medium">
                You don’t have a room assigned yet.
              </p>
            )}
            <button
              onClick={() => setShowPopup(false)}
              className="mt-6 w-full bg-indigo-700 text-white py-2 rounded-lg hover:bg-indigo-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
