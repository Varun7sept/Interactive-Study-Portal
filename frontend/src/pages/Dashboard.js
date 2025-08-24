/*import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const navigate = useNavigate();

  const semesters = [1, 2, 3, 4, 5, 6, 7, 8]; // later from backend

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Select Your Semester</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {semesters.map((sem) => (
            <div
              key={sem}
              onClick={() => navigate(`/subjects/${sem}`)}
              className="bg-blue-100 p-6 rounded-xl shadow hover:bg-blue-200 cursor-pointer text-center font-semibold"
            >
              Semester {sem}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}*/
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const navigate = useNavigate();
  const semesters = [1, 2, 3, 4, 5, 6, 7, 8]; // later from backend

  const [branch, setBranch] = useState(localStorage.getItem("branch") || "");

  useEffect(() => {
    const savedBranch = localStorage.getItem("branch");
    if (savedBranch) setBranch(savedBranch);
  }, []);

  const handleBranchChange = (e) => {
    setBranch(e.target.value);
    localStorage.setItem("branch", e.target.value);
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-3xl font-bold mb-6">Student Dashboard</h2>

        {/* 🔹 Step 1: Select Branch */}
        {!branch ? (
          <div className="mb-6">
            <label className="font-semibold mr-2 text-lg">
              Please select your Branch:
            </label>
            <select
              value={branch}
              onChange={handleBranchChange}
              className="p-2 border rounded"
            >
              <option value="">-- Select Branch --</option>
              <option value="AIML">AIML</option>
              <option value="CSE">CSE</option>
              <option value="IT">IT</option>
              <option value="ECE">ECE</option>
            </select>
          </div>
        ) : (
          <>
            {/* 🔹 Step 2: Show Semester cards after branch selected */}
            <h2 className="text-2xl font-bold mb-4">
              Selected Branch: {branch}
            </h2>
            <p className="mb-4 text-gray-600">
              Now choose your semester to see subjects.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {semesters.map((sem) => (
                <div
                  key={sem}
                  onClick={() => navigate(`/subjects/${sem}`)}
                  className="bg-blue-100 p-6 rounded-xl shadow hover:bg-blue-200 cursor-pointer text-center font-semibold"
                >
                  Semester {sem}
                </div>
              ))}
            </div>

            {/* Option to change branch */}
            <div className="mt-6">
              <button
                onClick={() => {
                  setBranch("");
                  localStorage.removeItem("branch");
                }}
                className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600"
              >
                Change Branch
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
