import React, { useState } from "react";

const questions = [
  { question: "1. ∫ 2x dx", options: ["x² + C", "2x² + C", "x + C", "2x + C"], answer: 0 },
  { question: "2. ∫ (3x² + 4) dx", options: ["x³ + 4x + C", "3x³ + 4x + C", "x² + 4x + C", "3x² + 4 + C"], answer: 0 },
  { question: "3. ∫ sin(x) dx", options: ["cos(x) + C", "-cos(x) + C", "sin(x) + C", "-sin(x) + C"], answer: 1 },
  { question: "4. ∫ cos(x) dx", options: ["sin(x) + C", "-sin(x) + C", "cos(x) + C", "-cos(x) + C"], answer: 0 },
  { question: "5. ∫ e^x dx", options: ["e^x + C", "x·e^x + C", "ln(x) + C", "1/e^x + C"], answer: 0 },
  { question: "6. ∫ x³ dx", options: ["x⁴ + C", "x⁴/4 + C", "3x³ + C", "x³/3 + C"], answer: 1 },
  { question: "7. ∫ 1/x dx", options: ["ln|x| + C", "1/x + C", "x + C", "e^x + C"], answer: 0 },
  { question: "8. ∫ (5x² − 3x + 2) dx", options: ["5x³ − 3x² + 2x + C", "5x³/3 − 3x²/2 + 2x + C", "x³ − x² + 2x + C", "5x² − 3x + 2 + C"], answer: 1 },
  { question: "9. ∫ sec²(x) dx", options: ["tan(x) + C", "cot(x) + C", "sec(x) + C", "-tan(x) + C"], answer: 0 },
  { question: "10. ∫ 1/(1 + x²) dx", options: ["arctan(x) + C", "arcsin(x) + C", "ln|x| + C", "x/(1 + x²) + C"], answer: 0 },
];

const IntegralTest = () => {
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

  const score = answers.reduce((acc, ans, i) => ans === questions[i].answer ? acc + 1 : acc, 0);
  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="w-[1440px] bg-white mt-[-24px]">
      <div className="w-full ml-25 bg-white rounded-lg pt-20">
        <h1 className="text-2xl font-bold text-blue-600 mb-4">Integral Test</h1>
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

export default IntegralTest;
