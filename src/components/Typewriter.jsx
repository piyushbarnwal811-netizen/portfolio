import { useEffect, useState } from "react";

const Typewriter = ({ words }) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const speed = deleting ? 45 : 85;

    const timeout = setTimeout(() => {
      setText((prev) =>
        deleting ? current.substring(0, prev.length - 1) : current.substring(0, prev.length + 1)
      );

      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), 700);
      } else if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((prev) => prev + 1);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words]);

  return (
    <span className="font-semibold text-cyan-300">
      {text}
      <span className="ml-1 animate-pulse">|</span>
    </span>
  );
};

export default Typewriter;
