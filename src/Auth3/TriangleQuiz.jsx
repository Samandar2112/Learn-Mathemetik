import React, { useState } from "react";

export default function TriangleQuiz() {
  const questions = [
    {
      q: "What is the formula for the area of a triangle?",
      options: ["½ × base × height", "base × height", "a + b + c", "πr²"],
      answer: "½ × base × height",
    },
    {
      q: "What is the formula for the perimeter of a triangle?",
      options: ["a + b + c", "2a + 2b", "½ × base × height", "πr²"],
      answer: "a + b + c",
    },
    {
      q: "Using Heron's formula, what is the area of a triangle?",
      options: [
        "√[s(s-a)(s-b)(s-c)]",
        "a × h",
        "2πrh",
        "½ × a × b × sin(C)",
      ],
      answer: "√[s(s-a)(s-b)(s-c)]",
    },
    {
      q: "Sum of all angles in a triangle?",
      options: ["90°", "180°", "360°", "270°"],
      answer: "180°",
    },
    {
      q: "Area of a triangle using two sides and included angle?",
      options: ["½ × ab × sin(C)", "a + b + c", "a × b × c", "πr²"],
      answer: "½ × ab × sin(C)",
    },
    {
      q: "If the base of a triangle is doubled and height remains same, what happens to area?",
      options: ["It halves", "It doubles", "No change", "It triples"],
      answer: "It doubles",
    },
    {
      q: "If the height of a triangle is halved, what happens to the area?",
      options: ["It halves", "It doubles", "No change", "It triples"],
      answer: "It halves",
    },
    {
      q: "An equilateral triangle has all sides equal. True or False?",
      options: ["True", "False", "Sometimes", "Cannot say"],
      answer: "True",
    },
    {
      q: "An isosceles triangle has how many equal sides?",
      options: ["1", "2", "3", "0"],
      answer: "2",
    },
    {
      q: "A right triangle has one angle equal to?",
      options: ["90°", "60°", "45°", "120°"],
      answer: "90°",
    },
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
          📝 Triangle Quiz (10 Questions)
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
