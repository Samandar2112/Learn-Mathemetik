
import React, { useState } from "react";

const questions = [
  {
    question: "1. What is the general form of a quadratic equation?",
    options: ["ax + b = 0", "ax² + bx + c = 0", "ax³ + bx² + c = 0", "x² + y² = r²"],
    answer: 1,
  },
  {
    question: "2. What is the degree of a quadratic equation?",
    options: ["1", "2", "3", "4"],
    answer: 1,
  },
  {
    question: "3. In the quadratic formula, what does b² - 4ac represent?",
    options: ["The parabola", "The discriminant", "The coefficient", "The solution"],
    answer: 1,
  },
  {
    question: "4. If the discriminant is greater than 0, how many roots are there?",
    options: ["No roots", "One real root", "Two distinct real roots", "Two complex roots"],
    answer: 2,
  },
  {
    question: "5. If D = 0, what type of roots does the quadratic equation have?",
    options: ["Two complex roots", "Two equal real roots", "Two distinct real roots", "No roots"],
    answer: 1,
  },
  {
    question: "6. Which of the following is NOT a method to solve quadratic equations?",
    options: ["Quadratic formula", "Factoring", "Completing the square", "Integration"],
    answer: 3,
  },
  {
    question: "7. The graph of a quadratic equation is called?",
    options: ["Line", "Circle", "Parabola", "Hyperbola"],
    answer: 2,
  },
  {
    question: "8. Solve: x² - 5x + 6 = 0",
    options: ["x=1, x=6", "x=2, x=3", "x=-2, x=-3", "x=0, x=6"],
    answer: 1,
  },
  {
    question: "9. Solve: x² + x + 1 = 0, what type of roots?",
    options: ["Real equal roots", "Real distinct roots", "Complex roots", "No roots"],
    answer: 2,
  },
  {
    question: "10. Which part of the quadratic formula gives two possible answers?",
    options: ["± symbol", "Denominator", "Discriminant", "Coefficient a"],
    answer: 0,
  },
];

const QuadraticTest = () => {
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
        <div className="w-full ml-25  bg-white  rounded-lg pt-20">
      <h1 className="text-2xl font-bold text-blue-600 mb-4">Quadratic Equations Test</h1>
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
        <div className="mt-6 p-4 bg-gray-100 rounded">
          <p className="font-bold text-lg">Your Score: {score} / {questions.length}</p>
          <p className="text-blue-600 font-semibold">Percentage: {percentage}%</p>
        </div>
      )}
    </div>
    </div>
  );
};

export default QuadraticTest;


