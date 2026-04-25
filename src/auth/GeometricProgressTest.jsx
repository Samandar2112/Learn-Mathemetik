import React, { useState } from "react";

const questions = [
  {
    question: "1. Find the 4th term of GP: 2, 6, 18, …",
    options: ["54", "36", "72", "48"],
    answer: 0,
  },
  {
    question: "2. If a = 3 and r = 2, find the 5th term of GP",
    options: ["48", "24", "96", "32"],
    answer: 2,
  },
  {
    question: "3. Find the sum of first 4 terms of GP: 1, 3, 9, 27, …",
    options: ["40", "30", "39", "36"],
    answer: 3,
  },
  {
    question: "4. If a = 5 and r = 0.5, find the sum to infinity",
    options: ["10", "5", "2.5", "7.5"],
    answer: 0,
  },
  {
    question: "5. Find the 3rd term of GP: 7, 21, …",
    options: ["63", "49", "42", "28"],
    answer: 0,
  },
  {
    question: "6. If a = 2 and r = 3, find the sum of first 3 terms",
    options: ["20", "26", "18", "24"],
    answer: 1,
  },
  {
    question: "7. Find the sum of first 5 terms of GP: 1, 2, 4, 8, …",
    options: ["31", "30", "32", "33"],
    answer: 0,
  },
  {
    question: "8. Find the 2nd term of GP: a = 4, r = 3",
    options: ["4", "12", "8", "16"],
    answer: 1,
  },
  {
    question: "9. If a = 6, r = 0.5, find the 4th term",
    options: ["0.75", "1.5", "3", "2"],
    answer: 0,
  },
  {
    question: "10. Sum to infinity of GP: 8, 4, 2, …",
    options: ["16", "14", "15", "12"],
    answer: 0,
  },
];

const GeometricProgressTest = () => {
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
          Geometric Progression Test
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

export default GeometricProgressTest;
