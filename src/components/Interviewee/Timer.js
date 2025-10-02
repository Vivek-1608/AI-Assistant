// src/components/Interviewee/Timer.js
import React, { useEffect, useState } from "react";
import { Progress } from "antd";

const Timer = ({ duration, onTimeUp, keyReset }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration); // reset when new question comes (keyReset changes)
  }, [duration, keyReset]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  return (
    <div style={{ marginTop: "10px" }}>
      <Progress
        percent={((duration - timeLeft) / duration) * 100}
        showInfo={true}
        strokeColor="#f5e1a4"
        format={() => `${timeLeft}s`}
        strokeWidth={10}
      />
    </div>
  );
};

export default Timer;
