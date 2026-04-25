import React, { useState } from "react";

export default function CylinderQuiz() {
  const questions = [
    { q: "What is the formula for the volume of a cylinder?", options: ["πr²h", "2πrh", "πr²", "2πr²"], answer: "πr²h" },
    { q: "What is the formula for the lateral surface area of a cylinder?", options: ["πr²", "2πrh", "2πr²h", "πd²h/4"], answer: "2πrh" },
    { q: "What is the formula for the total surface area of a cylinder?", options: ["πr²h", "2πr(r + h)", "2πrh", "πd²h/4"], answer: "2πr(r + h)" },
    { q: "What is the base area of a cylinder?", options: ["πr²", "2πrh", "2πr²", "πd²h/4"], answer: "πr²" },
    { q: "What is the area of two bases of a cylinder?", options: ["πr²", "2πr²", "2πrh", "πr²h"], answer: "2πr²" },
    { q: "How do you express the volume in terms of diameter?", options: ["πr²h", "2πrh", "πd²h/4", "2πr(r+h)"], answer: "πd²h/4" },
    { q: "What is the circumference of the cylinder base?", options: ["2πr", "πr²", "2πr²", "2πrh"], answer: "2πr" },
    { q: "If the height of a cylinder is doubled, what happens to the volume?", options: ["It halves", "It doubles", "It triples", "No change"], answer: "It doubles" },
    { q: "If the radius of a cylinder is doubled, how does the volume change?", options: ["It doubles", "It triples", "It becomes four times larger", "No change"], answer: "It becomes four times larger" },
    { q: "If r = 3 and h = 5, what is the volume of the cylinder?", options: ["45π", "15π", "90π", "60π"], answer: "45π" },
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
    <div className="min-h-screen  flex flex-col items-center py-10">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          📝 Cylinder Quiz (10 Questions)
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
