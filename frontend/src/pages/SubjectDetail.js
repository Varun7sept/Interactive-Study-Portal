import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useState } from "react";

export default function SubjectDetail() {
  const { subjectCode } = useParams();
  const [tab, setTab] = useState("notes");

  // later fetch from backend
  const dummyData = {
    notes: [{ title: "Regression Notes", fileUrl: "#" }],
    textbooks: [{ title: "ML Textbook", fileUrl: "#" }],
    questionPapers: [{ title: "ML 2022 QP", fileUrl: "#" }]
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Subject: {subjectCode}</h2>

        <div className="flex space-x-4 mb-6">
          {["notes", "textbooks", "questionPapers"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg ${
                tab === t ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>

        <ul className="space-y-2">
          {dummyData[tab].map((item, idx) => (
            <li
              key={idx}
              className="p-4 border rounded-lg bg-gray-50 flex justify-between"
            >
              {item.title}
              <a
                href={item.fileUrl}
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                View
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
