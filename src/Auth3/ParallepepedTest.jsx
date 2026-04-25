import React, { useState } from "react";

export default function ParallelepipedTest() {
  const questions = [
    { q: "What is the formula for the volume of a parallelepiped?", options: ["length × width × height", "base × height", "a²", "2(l + w + h)"], answer: "length × width × height" },
    { q: "What is the formula for the surface area of a parallelepiped?", options: ["2(lw + lh + wh)", "lw", "l + w + h", "l × w × h"], answer: "2(lw + lh + wh)" },
    { q: "What is the formula for the space diagonal of a parallelepiped?", options: ["√(l² + w² + h²)", "√(l² + w²)", "l + w + h", "l × w × h"], answer: "√(l² + w² + h²)" },
    { q: "What is the sum of all edges of a parallelepiped?", options: ["4(l + w + h)", "2(l + w + h)", "l × w × h", "lw + lh + wh"], answer: "4(l + w + h)" },
    { q: "Face diagonals of a parallelepiped are?", options: ["√(l² + w²), √(l² + h²), √(w² + h²)", "l + w + h", "l × w × h", "2(l + w + h)"], answer: "√(l² + w²), √(l² + h²), √(w² + h²)" },
    { q: "A rectangular parallelepiped is also called?", options: ["Cuboid", "Cube", "Rhombus", "Trapezoid"], answer: "Cuboid" },
    { q: "A cube is a special case of a parallelepiped with?", options: ["All sides equal", "All angles 90°", "Opposite faces equal", "None"], answer: "All sides equal" },
    { q: "If length = 5, width = 3, height = 2, what is the volume?", options: ["30", "10", "15", "20"], answer: "30" },
    { q: "If length = 4, width = 3, height = 2, what is the surface area?", options: ["52", "24", "20", "48"], answer: "52" },
    { q: "The number of faces, edges, and vertices of a parallelepiped are?", options: ["6, 12, 8", "6, 8, 12", "8, 12, 6", "12, 6, 8"], answer: "6, 12, 8" },
  ];

  const [selected, setSelected] = useState(Array(10).fill(""));
  const [showResult, setShowResult] = useState(false);

  const checkAnswers = () => setShowResult(true);
  const resetQuiz = () => {
    setSelected(Array(10).fill(""));
    setShowResult(false);
  };

  const score = selected.filter((val, i) => val === questions[i].answer).length;

  return (
    <div className="min-h-screen flex flex-col items-center py-10">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          📝 Parallelepiped Quiz (10 Questions)
        </h1>

        {questions.map((item, i) => (
          <div key={i} className="mb-6 border-b pb-4">
            <p className="font-semibold text-lg mb-3">
              {i + 1}. {item.q}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
              {item.options.map((opt, j) => (
                <button
                  key={j}
                  onClick={() => {
                    const newSel = [...selected];
                    newSel[i] = opt;
                    setSelected(newSel);
                  }}
                  className={`px-4 py-2 rounded-lg font-medium border w-full ${
                    selected[i] === opt
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {showResult && (
              <p
                className={`mt-2 font-semibold ${
                  selected[i] === item.answer ? "text-green-600" : "text-red-600"
                }`}
              >
                {selected[i] === item.answer
                  ? "✔ Correct"
                  : `✘ Wrong (Answer: ${item.answer})`}
              </p>
            )}
          </div>
        ))}

        {/* Buttons */}
        <div className="flex gap-4 mt-6 justify-center">
          <button
            onClick={checkAnswers}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold w-40"
          >
            Check Results
          </button>
          <button
            onClick={resetQuiz}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold w-40"
          >
            Reset
          </button>
        </div>

        {showResult && (
          <div className="mt-6 text-xl font-bold text-gray-800 text-center">
            ✅ Your Score: {score} / {questions.length}
          </div>
        )}
      </div>
    </div>
  );
}
