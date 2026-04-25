import React, { useState } from "react";

const questions = [
  {
    question: "1. If f(x) = 2x + 3, find f(5)",
    options: ["10", "13", "15", "8"],
    answer: 1,
  },
  {
    question: "2. If f(x) = x², find f(4)",
    options: ["16", "8", "12", "20"],
    answer: 0,
  },
  {
    question: "3. If f(x) = √x, find f(25)",
    options: ["4", "6", "5", "7"],
    answer: 2,
  },
  {
    question: "4. If f(x) = 3x - 7, find f(2)",
    options: ["-1", "1", "2", "5"],
    answer: 0,
  },
  {
    question: "5. If f(x) = 1/x, find f(0.5)",
    options: ["0.5", "1", "2", "0"],
    answer: 2,
  },
  {
    question: "6. If f(x) = x² + 2x, find f(-3)",
    options: ["3", "9", "-3", "15"],
    answer: 3,
  },
  {
    question: "7. If f(x) = 2x² - 4, find f(3)",
    options: ["14", "18", "20", "12"],
    answer: 0,
  },
  {
    question: "8. If f(x) = |x|, find f(-7)",
    options: ["-7", "0", "7", "1"],
    answer: 2,
  },
  {
    question: "9. If f(x) = 5x, find f(0)",
    options: ["0", "1", "5", "10"],
    answer: 0,
  },
  {
    question: "10. If f(x) = x³, find f(-2)",
    options: ["8", "-8", "4", "-4"],
    answer: 1,
  },
];

const FunctionsTest = () => {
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
          Functions Test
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

export default FunctionsTest;
