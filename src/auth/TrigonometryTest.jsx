import React, { useState } from "react";

const questions = [
  { question: "1. Find sin(π/2)", options: ["0", "1", "-1", "π/2"], answer: 1 },
  { question: "2. Find cos(0)", options: ["0", "1", "-1", "π/2"], answer: 1 },
  { question: "3. Find tan(π/4)", options: ["0", "1", "-1", "π/4"], answer: 1 },
  { question: "4. If sin(x) = 1, x = ?", options: ["π/2", "0", "π", "2π"], answer: 0 },
  { question: "5. If cos(x) = 0, x = ?", options: ["π/2", "0", "π/4", "π/6"], answer: 0 },
  { question: "6. Find cot(π/4)", options: ["0", "1", "-1", "undefined"], answer: 1 },
  { question: "7. Find sec(0)", options: ["0", "1", "-1", "undefined"], answer: 1 },
  { question: "8. Find csc(π/2)", options: ["0", "1", "-1", "undefined"], answer: 1 },
  { question: "9. If tan(x) = 1, x = ?", options: ["π/4", "0", "π/2", "π"], answer: 0 },
  { question: "10. sin²(x) + cos²(x) = ?", options: ["0", "1", "2", "undefined"], answer: 1 },
];

const TrigonometryTest = () => {
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const handleOptionChange = (qIndex, optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => setSubmitted(true);
  const handleClear = () => {
    setAnswers(Array(questions.length).fill(null));
    setSubmitted(false);
  };

  const score = answers.reduce((acc, ans, i) => (ans === questions[i].answer ? acc + 1 : acc), 0);
  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="w-[1440px] bg-white mt-[-24px]">
      <div className="w-full ml-25 bg-white rounded-lg pt-20">
        <h1 className="text-2xl font-bold text-blue-600 mb-4">Trigonometry Test</h1>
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
              <p className={`mt-2 text-sm ${answers[qIndex] === q.answer ? "text-green-600" : "text-red-600"}`}>
                {answers[qIndex] === q.answer ? "✅ Correct" : `❌ Wrong. Correct answer: ${q.options[q.answer]}`}
              </p>
            )}
          </div>
        ))}
        <div className="flex space-x-4 mt-6">
          <button onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Check Answers</button>
          <button onClick={handleClear} className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">Clear</button>
        </div>
        {submitted && (
          <div className="mt-6 p-4 bg-gray-100 rounded text-center">
            <p className="font-bold text-lg text-gray-800">✅ Your Score: {score} / {questions.length}</p>
            <p className="text-blue-600 font-semibold text-xl">Percentage: {percentage}%</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrigonometryTest;
