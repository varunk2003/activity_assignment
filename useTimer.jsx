import { useState, useEffect, useRef } from "react";

export const useTimer = () => {
  const [time, setTime] = useState(0);
  const ref = useRef(null);

  const start = () => {
    ref.current = setInterval(() => {
      setTime(t => t + 1);
    }, 1000);
  };

  const stop = () => clearInterval(ref.current);

  useEffect(() => {
    return () => clearInterval(ref.current);
  }, []);

  return { time, start, stop, setTime };
};
