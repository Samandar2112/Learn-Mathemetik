import React, { useState } from "react";

export default function AnglesQuiz() {
  const questions = [
    { q: "Which angle is 90°?", options: ["Acute", "Obtuse", "Right", "Reflex"], answer: "Right" },
    { q: "Which angle is less than 90°?", options: ["Acute", "Obtuse", "Right", "Straight"], answer: "Acute" },
    { q: "Which angle is more than 90° but less than 180°?", options: ["Acute", "Obtuse", "Straight", "Reflex"], answer: "Obtuse" },
    { q: "Which angle is exactly 180°?", options: ["Acute", "Obtuse", "Straight", "Right"], answer: "Straight" },
    { q: "Which angle is more than 180° but less than 360°?", options: ["Right", "Reflex", "Straight", "Acute"], answer: "Reflex" },
    { q: "Angles in a triangle add up to?", options: ["90°", "180°", "270°", "360°"], answer: "180°" },
    { q: "Angles on a straight line add up to?", options: ["90°", "180°", "270°", "360°"], answer: "180°" },
    { q: "Angles around a point add up to?", options: ["90°", "180°", "270°", "360°"], answer: "360°" },
    { q: "If two angles are complementary, their sum is?", options: ["90°", "120°", "180°", "360°"], answer: "90°" },
    { q: "If two angles are supplementary, their sum is?", options: ["90°", "120°", "180°", "360°"], answer: "180°" },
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 flex flex-col items-center py-10">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          📝 Angles Quiz (10 Questions)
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
