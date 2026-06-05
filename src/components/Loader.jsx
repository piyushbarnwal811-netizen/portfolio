import { useEffect, useState } from "react";

const Loader = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 4;
      });
    }, 35);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] grid place-content-center bg-surface">
      <div className="glass rounded-2xl p-8 text-center">
        <h1 className="font-display text-2xl text-cyan-300"Unloading Portfolio</h1>
        <p className="mt-4 text-xl font-semibold">{count}%</p>
        <div className="mt-4 h-2 w-56 overflow-hidden rounded-full bg-slate-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Loader;
