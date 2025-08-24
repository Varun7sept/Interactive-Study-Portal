/*import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Subjects() {
  const { semNumber } = useParams();
  const navigate = useNavigate();

  // later from backend
  const subjects = [
    { code: "ML501", name: "Machine Learning" },
    { code: "CS502", name: "Database Management" },
    { code: "CS503", name: "Computer Networks" }
  ];

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Semester {semNumber} Subjects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {subjects.map((sub) => (
            <div
              key={sub.code}
              onClick={() => navigate(`/subject/${sub.code}`)}
              className="bg-green-100 p-6 rounded-xl shadow hover:bg-green-200 cursor-pointer"
            >
              {sub.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}*/
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const subjectsData = {
  AIML: {
    1: [
      { code: "M101", name: "Maths-I" },
      { code: "P102", name: "Physics" },
      { code: "C103", name: "Programming in C" }
    ],
    2: [
      { code: "M201", name: "Maths-II" },
      { code: "DL202", name: "Digital Logic" },
      { code: "DS203", name: "Data Structures" }
    ],
    5: [
      { code: "ML501", name: "Machine Learning" },
      { code: "CS502", name: "Database Management" },
      { code: "CS503", name: "Computer Networks" }
    ]
  },
  CSE: {
    1: [
      { code: "M101", name: "Maths-I" },
      { code: "CH102", name: "Chemistry" },
      { code: "C103", name: "C Programming" }
    ],
    2: [
      { code: "M201", name: "Maths-II" },
      { code: "EL202", name: "Electronics" },
      { code: "DS203", name: "Data Structures" }
    ]
  },
  IT: {
    1: [
      { code: "M101", name: "Maths-I" },
      { code: "BE102", name: "Basic Electronics" },
      { code: "C103", name: "Programming in C" }
    ],
    2: [
      { code: "DS201", name: "Data Structures" },
      { code: "OOPS202", name: "OOPS" },
      { code: "DB203", name: "DBMS" }
    ]
  },
  ECE: {
    1: [
      { code: "M101", name: "Maths-I" },
      { code: "PH102", name: "Engineering Physics" },
      { code: "CT103", name: "Circuit Theory" }
    ],
    2: [
      { code: "SS201", name: "Signals & Systems" },
      { code: "AE202", name: "Analog Electronics" },
      { code: "M202", name: "Maths-II" }
    ]
  }
};

export default function Subjects() {
  const { semNumber } = useParams();
  const navigate = useNavigate();
  const branch = localStorage.getItem("branch") || "AIML"; // default AIML if not chosen

  const subjects = subjectsData[branch]?.[semNumber] || [];

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">
          Semester {semNumber} - {branch} Subjects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {subjects.length > 0 ? (
            subjects.map((sub) => (
              <div
                key={sub.code}
                onClick={() => navigate(`/subject/${sub.code}`)}
                className="bg-green-100 p-6 rounded-xl shadow hover:bg-green-200 cursor-pointer"
              >
                {sub.name}
              </div>
            ))
          ) : (
            <p className="text-gray-600">
              No subjects found for {branch} - Semester {semNumber}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
