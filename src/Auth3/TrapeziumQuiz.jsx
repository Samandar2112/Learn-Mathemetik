import React, { useState } from "react";

export default function TrapeziumQuiz() {
  const questions = [
    { q: "What is the formula for the area of a trapezium?", options: ["A = ½ × (a + b) × h", "A = a × h", "A = a²", "A = b × h"], answer: "A = ½ × (a + b) × h" },
    { q: "What is the formula for the perimeter of a trapezium?", options: ["P = sum of all sides", "P = a + b", "P = 2(a + b)", "P = 2a + b"], answer: "P = sum of all sides" },
    { q: "How do you calculate the median (midsegment) of a trapezium?", options: ["m = ½ × (a + b)", "m = a × b", "m = a + b", "m = √(a² + b²)"], answer: "m = ½ × (a + b)" },
    { q: "If a trapezium is isosceles, how can you find the height?", options: ["h = √(leg² - ((b - a)/2)²)", "h = a + b", "h = a × b", "h = (a + b)/2"], answer: "h = √(leg² - ((b - a)/2)²)" },
    { q: "Sum of interior angles in a trapezium is?", options: ["360°", "180°", "270°", "90°"], answer: "360°" },
    { q: "If the height and bases are known, how do you calculate area?", options: ["A = ½ × (a + b) × h", "A = a × h", "A = b × h", "A = a²"], answer: "A = ½ × (a + b) × h" },
    { q: "In a right trapezium, how do you find an angle?", options: ["tanθ = height / leg", "tanθ = a / b", "θ = 90°", "θ = 180°"], answer: "tanθ = height / leg" },
    { q: "If leg and bases are known in an isosceles trapezium, how to find diagonals?", options: ["d = √(leg² + ((b - a)/2)²)", "d = a + b", "d = leg × base", "d = a × b"], answer: "d = √(leg² + ((b - a)/2)²)" },
    { q: "What type of trapezium has non-parallel sides equal?", options: ["Isosceles", "Right", "Scalene", "Equilateral"], answer: "Isosceles" },
    { q: "What type of trapezium has a right angle?", options: ["Right trapezium", "Isosceles trapezium", "Scalene trapezium", "Equilateral trapezium"], answer: "Right trapezium" },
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
          📝 Trapezium Quiz (10 Questions)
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
