import React, { useState } from "react";

export default function PyramidQuiz() {
  const questions = [
    { q: "What is the formula for the volume of a pyramid?", options: ["V = B × h", "V = (1/3) × B × h", "V = B × h / 2", "V = B × h²"], answer: "V = (1/3) × B × h" },
    { q: "What is the formula for the lateral surface area of a pyramid?", options: ["S_lateral = 1/2 × P × l", "S_lateral = B + h", "S_lateral = B × h", "S_lateral = P × h"], answer: "S_lateral = 1/2 × P × l" },
    { q: "What is the total surface area of a pyramid?", options: ["S_total = B + S_lateral", "S_total = B × S_lateral", "S_total = B - S_lateral", "S_total = B / S_lateral"], answer: "S_total = B + S_lateral" },
    { q: "If the height of a pyramid is doubled, what happens to the volume?", options: ["It halves", "It doubles", "It triples", "No change"], answer: "It doubles" },
    { q: "If the base area of a pyramid is 16 and height is 9, what is the volume?", options: ["48", "144", "72", "36"], answer: "48" },
    { q: "What is the formula for the base area of a square pyramid with side a?", options: ["a²", "4a", "2a²", "a³"], answer: "a²" },
    { q: "What is the formula for the base area of a rectangular pyramid with length l and width w?", options: ["l + w", "l × w", "2l + 2w", "l × w / 2"], answer: "l × w" },
    { q: "How do you calculate the slant height (l) of a square pyramid?", options: ["l = √((a/2)² + h²)", "l = a + h", "l = a × h", "l = 2h"], answer: "l = √((a/2)² + h²)" },
    { q: "What is the lateral perimeter for a square base pyramid with side a?", options: ["4a", "2a", "a²", "8a"], answer: "4a" },
    { q: "If a pyramid has base area 25 and height 12, what is its volume?", options: ["100", "75", "150", "50"], answer: "100" },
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
          📝 Pyramid Quiz (10 Questions)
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
