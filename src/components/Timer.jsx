import { useEffect, useState } from "react";

function Timer({ onTimeEnd, resetKey }) {
  const [time, setTime] = useState(20);

  useEffect(() => {
    setTime(20);
  }, [resetKey]);

  useEffect(() => {
    if (time === 0) {
      onTimeEnd(); 
      return;
    }

    const interval = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [time]);

  return <h3>Time Left: {time}s</h3>;
}

export default Timer;