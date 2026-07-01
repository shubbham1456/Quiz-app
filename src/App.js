import React, { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
    answer: "Delhi",
  },
  {
    question: "Which language is used in React?",
    options: ["Python", "Java", "JavaScript", "C++"],
    answer: "JavaScript",
  },
  {
    question: "2 + 2 = ?",
    options: ["3", "4", "5", "6"],
    answer: "4",
  },
  {
    question: "HTML stands for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Multi Language",
      "None",
    ],
    answer: "Hyper Text Markup Language",
  },
];

function App() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    setSelected(option);
  };

  const nextQuestion = () => {
    if (selected === questions[currentQ].answer) {
      setScore(score + 1);
    }

    setSelected("");

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setSelected("");
    setShowResult(false);
  };

  return (
    <div className="container">
      <h1>Quiz Master 🧠</h1>

      {showResult ? (
        <div className="result">
          <h2>Your Score: {score} / {questions.length}</h2>
          <button onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div className="quiz-box">
          <h2>{questions[currentQ].question}</h2>

          <div className="options">
            {questions[currentQ].options.map((opt, index) => (
              <button
                key={index}
                className={selected === opt ? "selected" : ""}
                onClick={() => handleAnswer(opt)}
              >
                {opt}
              </button>
            ))}
          </div>

          <button
            className="next-btn"
            onClick={nextQuestion}
            disabled={!selected}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default App;