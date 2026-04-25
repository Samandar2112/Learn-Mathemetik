import React, { useState } from "react";

const questions = [
  {
    question: "1. What is log₁₀(100)?",
    options: ["1", "2", "10", "100"],
    answer: 1,
  },
  {
    question: "2. log₂(8) = ?",
    options: ["2", "3", "4", "8"],
    answer: 1,
  },
  {
    question: "3. If logₐ(a) = ?",
    options: ["0", "1", "a", "undefined"],
    answer: 1,
  },
  {
    question: "4. What is ln(e)?",
    options: ["0", "1", "e", "undefined"],
    answer: 1,
  },
  {
    question: "5. logₐ(1) always equals?",
    options: ["0", "1", "a", "undefined"],
    answer: 0,
  },
  {
    question: "6. Change of base formula: logₐ(x) = ?",
    options: [
      "log(x)/log(a)",
      "a/log(x)",
      "x/log(a)",
      "a/x",
    ],
    answer: 0,
  },
  {
    question: "7. log₁₀(1000) = ?",
    options: ["2", "3", "10", "100"],
    answer: 1,
  },
  {
    question: "8. If log₂(x) = 5, then x = ?",
    options: ["10", "25", "32", "64"],
    answer: 2,
  },
  {
    question: "9. Which is correct: logₐ(xy) = ?",
    options: [
      "logₐ(x) + logₐ(y)",
      "logₐ(x) − logₐ(y)",
      "logₐ(x) / logₐ(y)",
      "a·logₐ(xy)",
    ],
    answer: 0,
  },
  {
    question: "10. ln(1) = ?",
    options: ["0", "1", "e", "undefined"],
    answer: 0,
  },
];

const LogarithmTest = () => {
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const handleOptionChange = (qIndex, optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleClear = () => {
    setAnswers(Array(questions.length).fill(null));
    setSubmitted(false);
  };

  const score = answers.reduce((acc, ans, i) => {
    return ans === questions[i].answer ? acc + 1 : acc;
  }, 0);

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="w-[1440px] bg-white mt-[-24px]">
      <div className="w-full ml-25 bg-white rounded-lg pt-20">
        <h1 className="text-2xl font-bold text-blue-600 mb-4">
          Logarithm Test
        </h1>
        {questions.map((q, qIndex) => (
          <div key={qIndex} className="mb-4">
            <p className="font-semibold">{q.question}</p>
            <div className="mt-2 space-y-2">
              {q.options.map((option, oIndex) => (
                <label key={oIndex} className="block">
                  <input
                    type="radio"
                    name={`question-${qIndex}`}
                    value={oIndex}
                    checked={answers[qIndex] === oIndex}
                    onChange={() => handleOptionChange(qIndex, oIndex)}
                    className="mr-2"
                  />
                  {option}
                </label>
              ))}
            </div>
            {submitted && (
              <p
                className={`mt-2 text-sm ${
                  answers[qIndex] === q.answer
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {answers[qIndex] === q.answer
                  ? "✅ Correct"
                  : `❌ Wrong. Correct answer: ${q.options[q.answer]}`}
              </p>
            )}
          </div>
        ))}

        <div className="flex space-x-4 mt-6">
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Check Answers
          </button>
          <button
            onClick={handleClear}
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            Clear
          </button>
        </div>

        {submitted && (
          <div className="mt-6 p-4 bg-gray-100 rounded text-center">
            <p className="font-bold text-lg text-gray-800">
              ✅ Your Score: {score} / {questions.length}
            </p>
            <p className="text-blue-600 font-semibold text-xl">
              Percentage: {percentage}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LogarithmTest;
