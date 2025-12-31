import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/Supabase";

export default function SignUp() {
  const [fullName, setFullName] = useState("");
  const [mur, setMur] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [allocatedRoom, setAllocatedRoom] = useState<string | null>(null);

  const [popupInfo, setPopupInfo] = useState<{ name: string; room?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setAllocatedRoom(null);
    setLoading(true);

    try {
      if (!fullName || !mur || !email || !password) {
        throw new Error("Fill all fields");
      }

      const normalizedMur = mur.trim().toUpperCase();

      const {
        data: { user },
        error: signUpError,
      } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, mur: normalizedMur },
        },
      });

      if (signUpError) throw signUpError;
      if (!user) throw new Error("Sign up failed.");

      
      const { data, error } = await supabase
        .from("students")
        .insert([
          {
            full_name: fullName,
            mur: normalizedMur,
            email: email,
            password: password,
            user_id: user.id,
          },
        ])
        .select("assigned_room");

      if (error) throw error;

      if (data && data.length > 0) {
        const room = data[0].assigned_room;

        if (room) {
          setPopupInfo({ name: fullName, room });
          setAllocatedRoom(room);
          setShowPopup(true);
          setMessage(`You have been allocated Room ${room}. Please collect your keys from the warden.`);
        } else {
          setMessage("Account created successfully");
        }
      }

      setFullName("");
      setMur("");
      setEmail("");
      setPassword("");
    } catch (err: any) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    setPopupInfo(null);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-gray-800 via-gray-500 to-gray-800 opacity-110 grid place-items-center p-4">
      <img
        src="Signup.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay blur-xs"
      />
      <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6">
        <Link to="/" className="text-sm text-gray-500 hover:text-gray-700 mb-4 inline-block">← Back to Home</Link>
        <div className="text-center mb-6">
          <div className="text-2xl font-bold text-indigo-700">Mewar University</div>
          <div className="text-xl mt-1 font-semibold">Student Registration</div>
          <p className="text-gray-500 mt-1">Create your account to get started with hostel services</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-2">
          <div>
            <label className="block text-sm mb-1">Full Name</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>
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
            <label className="block text-sm mb-1">Email Address</label>
            <input
              type="email"
              className="w-full rounded-lg border px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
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
              placeholder="Create a password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-700 text-white py-2.5 font-semibold hover:bg-indigo-800 disabled:opacity-60"
          >
            {loading ? "Registering..." : "Register & Get Room"}
          </button>
        </form>

        <div className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-700 font-medium">Sign in here</Link>
        </div>

        {message && (
          <div className="mt-4 rounded-lg border p-3 text-sm">
            {message}
          </div>
        )}

        {allocatedRoom && (
          <div className="mt-2 text-green-700 font-medium">
            Room {allocatedRoom} assigned successfully.
          </div>
        )}
      </div>

      {showPopup && popupInfo && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-sm w-svw text-center">
            <h2 className="text-xl font-bold text-indigo-700 mb-2">Room Allocation</h2>
            <p className="text-gray-700 mb-4">
              🎉 Congratulations <span className="font-semibold">{popupInfo.name}</span>!
              <br />
              You have been allocated <span className="font-bold text-indigo-600">Room {popupInfo.room}</span>.
            </p>
            <p className="font-semibold">Please Collect your room keys from the Warden</p>
            <button
              onClick={handleClosePopup}
              className="mt-2 w-full bg-indigo-700 text-white py-2 rounded-xl hover:bg-indigo-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
