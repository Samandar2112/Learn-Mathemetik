import React, { useState } from "react";

export default function ConeQuiz() {
  const questions = [
    { q: "What is the formula for the volume of a cone?", options: ["πr²h", "(1/3)πr²h", "2πrh", "πr²"], answer: "(1/3)πr²h" },
    { q: "What is the formula for the lateral surface area of a cone?", options: ["πr²", "πrl", "2πr²", "2πrl"], answer: "πrl" },
    { q: "What is the formula for the total surface area of a cone?", options: ["πr²", "πr(r + l)", "2πr²", "2πr(r + l)"], answer: "πr(r + l)" },
    { q: "What is the base area of a cone?", options: ["πr²", "πrl", "2πr²", "2πrh"], answer: "πr²" },
    { q: "If the height of a cone is doubled, what happens to the volume?", options: ["It halves", "It doubles", "It triples", "No change"], answer: "It doubles" },
    { q: "If the radius of a cone is doubled, how does the volume change?", options: ["It doubles", "It triples", "It becomes four times larger", "It becomes eight times larger"], answer: "It becomes eight times larger" },
    { q: "What is the slant height (l) if radius r = 3 and height h = 4?", options: ["5", "7", "6", "4"], answer: "5" },
    { q: "What is the lateral surface area if r = 3 and l = 5?", options: ["15π", "12π", "8π", "20π"], answer: "15π" },
    { q: "What is the total surface area if r = 3 and l = 5?", options: ["24π", "18π", "15π", "12π"], answer: "24π" },
    { q: "What is the volume if r = 3 and h = 5?", options: ["15π", "45π", "30π", "9π"], answer: "15π" },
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
          📝 Cone Quiz (10 Questions)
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
