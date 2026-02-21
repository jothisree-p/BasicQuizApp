import React, { useState } from "react";

const quizData = [
  { question: "What is the capital of France?", options: ["Paris", "Berlin", "London", "Rome"], answer: "Paris" },
  { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: "Mars" },
  { question: "Who developed the theory of relativity?", options: ["Newton", "Einstein", "Tesla", "Edison"], answer: "Einstein" },
  { question: "Which is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Pacific" },
  { question: "Which gas do plants absorb from the atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Carbon Dioxide" },
  { question: "What is the national animal of India?", options: ["Elephant", "Tiger", "Lion", "Peacock"], answer: "Tiger" },
  { question: "Which language is used to style web pages?", options: ["HTML", "CSS", "Python", "C++"], answer: "CSS" },
  { question: "What is the square root of 64?", options: ["6", "7", "8", "9"], answer: "8" },
  { question: "Which is the smallest prime number?", options: ["1", "2", "3", "5"], answer: "2" },
  { question: "Who is known as the Father of Computers?", options: ["Charles Babbage", "Alan Turing", "Bill Gates", "Steve Jobs"], answer: "Charles Babbage" }
];

function App() {
  const [start, setStart] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option) => {
    if (option === quizData[currentQ].answer) {
      setScore(score + 1);
    }
    const nextQ = currentQ + 1;
    if (nextQ < quizData.length) {
      setCurrentQ(nextQ);
    } else {
      setFinished(true);
    }
  };

  return (
    <div style={styles.container}>
      {!start ? (
        <div style={styles.welcomeBox}>
          <h1 style={styles.title}>🎉 Welcome to the Quiz 🎉</h1>
          <p style={styles.subtitle}>Test your knowledge with 10 fun questions!</p>
          <button style={styles.startBtn} onClick={() => setStart(true)}>
            Start Quiz 🚀
          </button>
        </div>
      ) : !finished ? (
        <div style={styles.quizBox}>
          <h2 style={styles.question}>{quizData[currentQ].question}</h2>
          <div style={styles.options}>
            {quizData[currentQ].options.map((opt, index) => (
              <button key={index} style={styles.optionBtn} onClick={() => handleAnswer(opt)}>
                {opt}
              </button>
            ))}
          </div>
          <p style={styles.progress}>Question {currentQ + 1} of {quizData.length}</p>
        </div>
      ) : (
        <div style={styles.resultBox}>
          <h2 style={styles.title}>🎊 Quiz Finished 🎊</h2>
          <p style={styles.subtitle}>Your Score: {score} / {quizData.length}</p>
          <button style={styles.startBtn} onClick={() => window.location.reload()}>
            Play Again 🔄
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    fontFamily: "'Poppins', sans-serif",
    textAlign: "center",
  },
  welcomeBox: {
    background: "rgba(0,0,0,0.6)",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.4)"
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "20px"
  },
  subtitle: {
    fontSize: "1.2rem",
    marginBottom: "20px"
  },
  startBtn: {
    padding: "12px 24px",
    fontSize: "1.2rem",
    backgroundColor: "#ff9800",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  quizBox: {
    background: "rgba(0,0,0,0.6)",
    padding: "30px",
    borderRadius: "16px",
    maxWidth: "500px",
    width: "100%",
  },
  question: {
    fontSize: "1.5rem",
    marginBottom: "20px",
  },
  options: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  optionBtn: {
    padding: "12px",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#03a9f4",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },
  progress: {
    marginTop: "15px",
    fontStyle: "italic"
  },
  resultBox: {
    background: "rgba(0,0,0,0.6)",
    padding: "40px",
    borderRadius: "16px",
  }
};

export default App;
