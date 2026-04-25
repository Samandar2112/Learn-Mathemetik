import { useState } from "react";

export default function Geometriya() {
  const [answers, setAnswers] = useState(Array(10).fill(""));
  const correct = [
    "90",          // Right angle
    "180",         // Triangle sum
    "360",         // Quadrilateral sum
    "4",           // Square sides
    "2",           // Rectangle diagonals
    "3",           // Triangle sides
    "πr²",         // Circle area
    "1/2*b*h",     // Triangle area
    "l*w*h",       // Cuboid volume
    "1/3*B*h"      // Pyramid volume
  ];
  const [results, setResults] = useState(Array(10).fill(""));

  const checkAll = () => {
    const res = answers.map((val, i) =>
      val.trim() === correct[i] ? "Right" : "Wrong"
    );
    setResults(res);
  };

  const resetAll = () => {
    setAnswers(Array(10).fill(""));
    setResults(Array(10).fill(""));
  };

  const questions = [
    "How many degrees is a right angle?",
    "Sum of interior angles in a triangle?",
    "Sum of interior angles in a quadrilateral?",
    "How many sides does a square have?",
    "How many diagonals does a rectangle have?",
    "How many sides does a triangle have?",
    "Formula for the area of a circle?",
    "Formula for the area of a triangle?",
    "Formula for the volume of a cuboid?",
    "Formula for the volume of a pyramid?",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 flex flex-col">
     
      <header className="bg-indigo-700 text-white shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">📐 Geometriya</h1>
          <h2 className="text-white font-bold text-xl">Challenge yourself</h2>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-3xl w-full">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📝 Geometry Test (10 Questions)</h2>
          <p className="text-gray-600 mb-6">
            Write the answers to the questions and click <b>the Check</b> button.
          </p>

          <div className="space-y-4">
            {questions.map((q, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center md:gap-4">
                <label className="font-semibold text-black w-full md:w-1/2">
                  {i + 1}) {q}
                </label>
                <input
                  value={answers[i]}
                  onChange={(e) => {
                    const newAns = [...answers];
                    newAns[i] = e.target.value;
                    setAnswers(newAns);
                  }}
                  className="border rounded-lg px-3 py-2 flex-1 focus:ring focus:ring-indigo-300"
                />
                <div
                  className={`w-20 text-center font-bold ${
                    results[i] === "Right"
                      ? "text-emerald-600"
                      : results[i] === "Wrong"
                      ? "text-red-600"
                      : ""
                  }`}
                >
                  {results[i]}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={checkAll}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-semibold"
            >
              Check
            </button>
            <button
              onClick={resetAll}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold"
            >
              Clear
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
