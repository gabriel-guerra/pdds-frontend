import { useEffect, useState } from "react";

export default function Countdown() {
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    const count = setInterval(() => {
      const date = new Date();

      const hours = 23 - date.getHours();
      const minutes = 59 - date.getMinutes();
      const seconds = 59 - date.getSeconds();

      setCountdown(
        `${hours < 10 ? `0${hours}` : hours}:${
          minutes < 10 ? `0${minutes}` : minutes
        }:${seconds < 10 ? `0${seconds}` : seconds}`
      );
    }, 1000);

    return () => clearInterval(count);
  }, []);

  return <span>{countdown}</span>;
}
