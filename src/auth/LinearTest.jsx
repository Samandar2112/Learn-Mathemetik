import React, { useState } from "react";

const questions = [
  {
    question: "1. Solve: 2x + 5 = 0",
    options: ["x = -5/2", "x = 5/2", "x = 5", "x = -5"],
    answer: 0,
  },
  {
    question: "2. Solve: 3x - 7 = 8",
    options: ["x = -5", "x = 5", "x = 7", "x = -7"],
    answer: 1,
  },
  {
    question: "3. Solve: x + 9 = 0",
    options: ["x = -9", "x = 9", "x = 0", "x = 1"],
    answer: 0,
  },
  {
    question: "4. If 4x = 20, then x = ?",
    options: ["4", "5", "6", "20"],
    answer: 1,
  },
  {
    question: "5. Solve: 7x + 2 = 16",
    options: ["x = 2", "x = -2", "x = 14", "x = -14"],
    answer: 0,
  },
  {
    question: "6. Solve: -2x + 3 = 7",
    options: ["x = -2", "x = 2", "x = 4", "x = -4"],
    answer: 0,
  },
  {
    question: "7. Solve: 5x = 0",
    options: ["x = 5", "x = 0", "x = -5", "x = 1"],
    answer: 1,
  },
  {
    question: "8. Solve: 10x - 15 = 5",
    options: ["x = 2", "x = -2", "x = 1", "x = -1"],
    answer: 0,
  },
  {
    question: "9. Solve: x/2 = 6",
    options: ["x = 12", "x = 3", "x = 6", "x = -12"],
    answer: 0,
  },
  {
    question: "10. Solve: 9 - x = 4",
    options: ["x = -5", "x = 5", "x = 4", "x = -4"],
    answer: 1,
  },
];

const LinearTest = () => {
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
          Linear Equation Test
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

export default LinearTest;
