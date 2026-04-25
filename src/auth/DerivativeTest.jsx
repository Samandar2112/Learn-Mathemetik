import React, { useState } from "react";

const questions = [
  {
    question: "1. What is the derivative of f(x) = x²?",
    options: ["x", "2x", "x³", "2"],
    answer: 1,
  },
  {
    question: "2. What is the derivative of f(x) = 5x?",
    options: ["0", "1", "5", "x"],
    answer: 2,
  },
  {
    question: "3. If f(x) = 7 (a constant), what is f′(x)?",
    options: ["0", "1", "7", "x"],
    answer: 0,
  },
  {
    question: "4. What is the derivative of f(x) = 3x³?",
    options: ["9x²", "6x", "3x²", "x³"],
    answer: 0,
  },
  {
    question: "5. If f(x) = x⁴ + 2x, what is f′(x)?",
    options: ["4x³ + 2", "4x³", "2x³", "x⁴"],
    answer: 0,
  },
  {
    question: "6. What is the derivative of f(x) = sin(x)?",
    options: ["cos(x)", "-cos(x)", "sin(x)", "-sin(x)"],
    answer: 0,
  },
  {
    question: "7. What is the derivative of f(x) = cos(x)?",
    options: ["cos(x)", "-sin(x)", "sin(x)", "-cos(x)"],
    answer: 1,
  },
  {
    question: "8. If f(x) = e^x, then f′(x) = ?",
    options: ["e^x", "xe^x", "1", "0"],
    answer: 0,
  },
  {
    question: "9. If f(x) = ln(x), then f′(x) = ?",
    options: ["1/x", "x", "ln(x)", "0"],
    answer: 0,
  },
  {
    question: "10. If f(x) = x² + 3x + 4, what is f′(x)?",
    options: ["2x + 3", "2x + 4", "x² + 3", "3x"],
    answer: 0,
  },
];

const DerivativeTest = () => {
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
          Derivative Test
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

export default DerivativeTest;
