import React, { useState } from "react";

const questions = [
  {
    question: "1. What is an arithmetic progression (AP)?",
    options: [
      "A sequence with a constant ratio",
      "A sequence with a constant difference",
      "A sequence with random numbers",
      "A polynomial equation",
    ],
    answer: 1,
  },
  {
    question: "2. What is the general term of an AP?",
    options: [
      "aₙ = a × rⁿ⁻¹",
      "aₙ = a + (n − 1)d",
      "aₙ = a − nd",
      "aₙ = a/d + n",
    ],
    answer: 1,
  },
  {
    question: "3. What does 'a' represent in an AP?",
    options: ["Common ratio", "Last term", "First term", "Number of terms"],
    answer: 2,
  },
  {
    question: "4. What does 'd' represent in an AP?",
    options: [
      "Common ratio",
      "Common difference",
      "Denominator",
      "Degree of sequence",
    ],
    answer: 1,
  },
  {
    question: "5. If a = 3 and d = 5, what is the 6th term?",
    options: ["23", "28", "30", "33"],
    answer: 0,
  },
  {
    question: "6. The sum of the first n terms of an AP is:",
    options: [
      "Sₙ = (n/2)(2a + (n − 1)d)",
      "Sₙ = a × rⁿ⁻¹",
      "Sₙ = n × d",
      "Sₙ = (a + d)/n",
    ],
    answer: 0,
  },
  {
    question: "7. Find the 10th term of AP: 7, 11, 15, …",
    options: ["43", "47", "51", "55"],
    answer: 1,
  },
  {
    question: "8. Find the sum of first 5 terms of AP: 2, 4, 6, 8, …",
    options: ["25", "30", "35", "40"],
    answer: 1,
  },
  {
    question: "9. Which of the following is NOT an arithmetic progression?",
    options: [
      "5, 10, 15, 20, …",
      "2, 4, 8, 16, …",
      "7, 14, 21, 28, …",
      "100, 95, 90, 85, …",
    ],
    answer: 1,
  },
  {
    question: "10. If the nth term of an AP is 50, a = 5 and d = 3, find n.",
    options: ["12", "13", "14", "15"],
    answer: 2,
  },
];

const ArifmeticProgressTest = () => {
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
      <div className="w-full ml-25 bg-white  rounded-lg pt-20">
        <h1 className="text-2xl font-bold text-blue-600 mb-4">
          Arithmetic Progression Test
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
          <div className="mt-6 p-4 bg-gray-100 rounded">
            <p className="font-bold text-lg">
              Your Score: {score} / {questions.length}
            </p>
            <p className="text-blue-600 font-semibold">
              Percentage: {percentage}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArifmeticProgressTest;
