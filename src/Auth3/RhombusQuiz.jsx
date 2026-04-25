import React, { useState } from "react";

export default function RhombusQuiz() {
  const questions = [
    { q: "What is the formula for the area of a rhombus using diagonals?", options: ["d₁ × d₂", "(d₁ × d₂)/2", "4 × side", "base × height"], answer: "(d₁ × d₂)/2" },
    { q: "What is the perimeter of a rhombus with side a?", options: ["2a", "4a", "a²", "d₁ + d₂"], answer: "4a" },
    { q: "How are the diagonals of a rhombus related?", options: ["Parallel", "Perpendicular", "Equal", "None of these"], answer: "Perpendicular" },
    { q: "If a rhombus has diagonals 10 cm and 6 cm, what is its area?", options: ["30 cm²", "60 cm²", "40 cm²", "50 cm²"], answer: "30 cm²" },
    { q: "Can all rhombuses be squares?", options: ["Yes", "No", "Sometimes", "Only rectangles"], answer: "Sometimes" },
    { q: "What is the area of a rhombus using base and height?", options: ["base × height", "base + height", "2 × base × height", "base × height / 2"], answer: "base × height" },
    { q: "If the side of a rhombus is 5 cm, what is its perimeter?", options: ["10 cm", "20 cm", "25 cm", "15 cm"], answer: "20 cm" },
    { q: "Do the diagonals bisect the angles of a rhombus?", options: ["Yes", "No", "Sometimes", "Only for squares"], answer: "Yes" },
    { q: "If a rhombus has all sides equal and diagonals equal, what shape is it?", options: ["Square", "Rectangle", "Parallelogram", "Trapezium"], answer: "Square" },
    { q: "What is the sum of interior angles of a rhombus?", options: ["180°", "360°", "90°", "270°"], answer: "360°" },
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
          📝 Rhombus Quiz (10 Questions)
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
