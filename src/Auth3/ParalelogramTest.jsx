import React, { useState } from "react";

export default function ParalelogramTest() {
  const questions = [
    { q: "What is the formula for the area of a parallelogram?", options: ["b × h", "1/2 × b × h", "a × b", "2a + 2b"], answer: "b × h" },
    { q: "What is the formula for the perimeter of a parallelogram?", options: ["a + b", "2a + 2b", "a × b", "b × h"], answer: "2a + 2b" },
    { q: "Which opposite sides of a parallelogram are equal?", options: ["Only one pair", "Both pairs", "None", "Only adjacent sides"], answer: "Both pairs" },
    { q: "What is the sum of interior angles of a parallelogram?", options: ["180°", "270°", "360°", "540°"], answer: "360°" },
    { q: "If one angle of a parallelogram is 70°, what is the opposite angle?", options: ["70°", "110°", "90°", "180°"], answer: "70°" },
    { q: "If one angle of a parallelogram is 120°, what is the adjacent angle?", options: ["60°", "120°", "90°", "70°"], answer: "60°" },
    { q: "Diagonals of a parallelogram...", options: ["Are equal", "Bisect each other", "Are perpendicular", "None of these"], answer: "Bisect each other" },
    { q: "What is the area if base = 8 cm and height = 5 cm?", options: ["30 cm²", "40 cm²", "50 cm²", "60 cm²"], answer: "40 cm²" },
    { q: "If sides are a = 6 cm, b = 4 cm, find perimeter.", options: ["10 cm", "20 cm", "24 cm", "30 cm"], answer: "20 cm" },
    { q: "A square is a special type of?", options: ["Circle", "Parallelogram", "Triangle", "Trapezium"], answer: "Parallelogram" },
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
          📝 Parallelogram Quiz (10 Questions)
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
