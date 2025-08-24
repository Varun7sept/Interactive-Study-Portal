import { useState } from "react";
import Navbar from "../components/Navbar";

export default function TestPage() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState({});

  // later AI-generated
  const questions = [
    { id: 1, q: "What is supervised learning?", type: "short" },
    { id: 2, q: "Choose regression algorithm.", type: "mcq", options: ["KNN", "Linear Regression", "Apriori"] }
  ];

  const handleAnswer = (id, value) => {
    setAnswers({ ...answers, [id]: value });
  };

  const handleSubmit = () => {
    console.log("Submitted answers:", answers);
    alert("Test submitted ✅ (Evaluation coming in backend phase!)");
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        {!started ? (
          <div>
            <h2 className="text-xl font-bold mb-4">Start Automated Test</h2>
            <button
              onClick={() => setStarted(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg"
            >
              Start Test
            </button>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold mb-4">Answer Questions</h2>
            {questions.map((q) => (
              <div key={q.id} className="mb-4">
                <p className="font-semibold">{q.q}</p>
                {q.type === "short" && (
                  <textarea
                    onChange={(e) => handleAnswer(q.id, e.target.value)}
                    className="border p-2 w-full rounded"
                  />
                )}
                {q.type === "mcq" &&
                  q.options.map((opt) => (
                    <div key={opt}>
                      <label>
                        <input
                          type="radio"
                          name={q.id}
                          value={opt}
                          onChange={(e) => handleAnswer(q.id, e.target.value)}
                        />
                        {opt}
                      </label>
                    </div>
                  ))}
              </div>
            ))}
            <button
              onClick={handleSubmit}
              className="px-6 py-3 bg-green-600 text-white rounded-lg"
            >
              Submit
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
