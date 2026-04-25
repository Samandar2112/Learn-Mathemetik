import React, { useState } from "react";

const questions = [
  {
    question: "1. What is an irrational equation?",
    options: [
      "An equation with fractions",
      "An equation with a variable inside a root",
      "An equation with degree 2",
      "An equation with only integers",
    ],
    answer: 1,
  },
  {
    question: "2. Which of the following is an example of an irrational equation?",
    options: ["x² + 5x + 6 = 0", "√(x+2) = 3", "2x + 7 = 0", "x³ - 4 = 0"],
    answer: 1,
  },
  {
    question: "3. What is the first step in solving most irrational equations?",
    options: [
      "Expand both sides",
      "Isolate the radical term",
      "Differentiate the equation",
      "Integrate both sides",
    ],
    answer: 1,
  },
  {
    question: "4. What can squaring both sides of an irrational equation introduce?",
    options: ["More variables", "Extraneous solutions", "Complex roots", "New radicals"],
    answer: 1,
  },
  {
    question: "5. Why must all solutions be checked in the original equation?",
    options: [
      "To ensure domain restrictions are met",
      "To verify no extraneous solutions",
      "To simplify the equation",
      "Both A and B",
    ],
    answer: 3,
  },
  {
    question: "6. Solve: √(x + 4) = 6. What is x?",
    options: ["32", "36", "40", "16"],
    answer: 0,
  },
  {
    question: "7. Solve: √(2x - 1) = 3. What is x?",
    options: ["5", "4", "3", "2"],
    answer: 0,
  },
  {
    question: "8. If √(x+1) = x - 1, what should be considered first?",
    options: ["That x must be ≥ 1", "That x must be ≤ 0", "That x must be prime", "That x is irrational"],
    answer: 0,
  },
  {
    question: "9. What is the domain restriction for √(x-3)?",
    options: ["x ≤ 3", "x ≥ 3", "x > 0", "x < 0"],
    answer: 1,
  },
  {
    question: "10. Solve: √(x) + 2 = 5. What is x?",
    options: ["9", "4", "16", "25"],
    answer: 0,
  },
];

const IrrationalTest = () => {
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
      <div className="w-full ml-25 bg-white  rounded-lg p-6">
        <h1 className="text-2xl font-bold text-blue-600 mb-4">
          Irrational Equations Test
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
                  answers[qIndex] === q.answer ? "text-green-600" : "text-red-600"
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

export default IrrationalTest;
