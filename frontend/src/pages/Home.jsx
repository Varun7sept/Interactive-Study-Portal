import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center w-full max-w-lg">
        <h1 className="text-3xl font-bold text-purple-700 mb-4">
          🎓 Welcome to AIML Student Portal
        </h1>
        <p className="text-gray-600 mb-8">
          Your one-stop platform for managing courses, subjects, and tests.
        </p>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => navigate("/login")}
            className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
