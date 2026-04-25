import React, { useState } from "react";

export default function QuadrilateralQuiz() {
  const questions = [
    { q: "What is the area of a rectangle?", options: ["length × width", "side²", "base × height", "½ × d₁ × d₂"], answer: "length × width" },
    { q: "What is the area of a square?", options: ["length × width", "side²", "base × height", "½ × d₁ × d₂"], answer: "side²" },
    { q: "What is the area of a parallelogram?", options: ["length × width", "side²", "base × height", "½ × d₁ × d₂"], answer: "base × height" },
    { q: "What is the area of a rhombus?", options: ["length × width", "side²", "base × height", "½ × d₁ × d₂"], answer: "½ × d₁ × d₂" },
    { q: "What is the area of a trapezium?", options: ["½ × (sum of parallel sides) × height", "side²", "base × height", "length × width"], answer: "½ × (sum of parallel sides) × height" },
    { q: "What is the perimeter of a rectangle?", options: ["2(length + width)", "4 × side", "base + height", "sum of all sides"], answer: "2(length + width)" },
    { q: "What is the perimeter of a square?", options: ["2(length + width)", "4 × side", "base + height", "sum of all sides"], answer: "4 × side" },
    { q: "If the length of a rectangle is 5 and width is 3, what is the area?", options: ["15", "8", "10", "12"], answer: "15" },
    { q: "If the side of a square is 4, what is the area?", options: ["16", "8", "12", "10"], answer: "16" },
    { q: "If a parallelogram has base 6 and height 3, what is the area?", options: ["18", "9", "12", "6"], answer: "18" },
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
          📝 Quadrilateral Quiz (10 Questions)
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
              <p className={`mt-2 font-semibold ${selected[i] === item.answer ? "text-green-600" : "text-red-600"}`}>
                {selected[i] === item.answer ? "✔ Correct" : `✘ Wrong (Answer: ${item.answer})`}
              </p>
            )}
          </div>
        ))}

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
