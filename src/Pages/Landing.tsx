import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <header className="relative h-screen w-full">
      <div className="absolute inset-0 bg-gradient-to-tr from-gray-800 via-gray-500 to-gray-800 opacity-110" />
      <img
        src="mewarBG.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay brightness-75"
      />
      <div className="relative max-w-5xl mx-auto px-4 py-20 text-center text-white">
        <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight md:mt-32">
          Welcome to <span className="text-amber-300">Mewar Hostel</span>
        </h1>
        <p className="mt-4 text-lg sm:text-xl font-bold text-white/90 max-w-3xl mx-auto">
          Simple and efficient room allocation for Mewar University students.
          Register with your MUR number and get your room assigned automatically.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            to="/signup"
            className="px-6 py-3 rounded-xl  bg-amber-400 text-gray-900 font-semibold hover:brightness-95"
          >
            Sign Up & Get a Room
          </Link>
          <Link
            to="/login"
            className="px-6 py-3 border-none font-semibold rounded-xl bg-blue-700 ring-1 ring-white/40 hover:bg-blue-500"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}
