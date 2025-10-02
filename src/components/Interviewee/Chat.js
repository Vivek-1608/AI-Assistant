// src/components/Interviewee/Chat.js
import React, { useState, useEffect } from "react";
import { Button, Input, message } from "antd";
import { questionBank } from "../../utils/questions";
import Timer from "./Timer";

const difficultyTimers = { Easy: 20, Medium: 60, Hard: 120 };

const Chat = ({ profile, onComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [answers, setAnswers] = useState([]);

  // Initialize questions
  useEffect(() => {
    if (!profile) return;

    const selectedQuestions = [];
    ["Easy", "Medium", "Hard"].forEach((level) => {
      const filtered = questionBank.filter((q) => q.difficulty === level);
      for (let i = 0; i < 2; i++) {
        selectedQuestions.push(filtered[i % filtered.length]);
      }
    });

    setQuestions(selectedQuestions);
    setCurrentIndex(0);
    setCurrentAnswer("");
  }, [profile]);

  const handleNext = () => {
    if (!questions[currentIndex]) return;

    const questionObj = questions[currentIndex];
    const newAnswers = [
      ...answers,
      { ...questionObj, answer: currentAnswer || "(No answer)" },
    ];

    setAnswers(newAnswers);
    setCurrentAnswer("");

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      message.success("Interview Complete!");
      onComplete(newAnswers);
    }
  };

  if (!questions.length) return <div>Loading questions...</div>;

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#fff8e1", // Light cream background
        borderRadius: "8px",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h3>
        Question {currentIndex + 1} of {questions.length}
      </h3>
      <p>
        <b>({questions[currentIndex].difficulty})</b>{" "}
        {questions[currentIndex].question}
      </p>

      {/* Timer Component */}
      <Timer
        duration={difficultyTimers[questions[currentIndex].difficulty]}
        onTimeUp={handleNext}
        keyReset={currentIndex} // resets timer on next question
      />

      <Input.TextArea
        rows={4}
        value={currentAnswer}
        onChange={(e) => setCurrentAnswer(e.target.value)}
        placeholder="Type your answer here..."
        style={{ marginTop: "10px", borderRadius: "6px" }}
      />
      <Button
        type="primary"
        onClick={handleNext}
        style={{ marginTop: "10px" }}
      >
        Submit Answer
      </Button>
    </div>
  );
};

export default Chat;
