 import  { useState } from "react";

export const ErrorPage = () => {
  const [move, setMove] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;

    setMove({ x, y });
  };

  const resetMouse = () => {
    setMove({ x: 0, y: 0 });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={resetMouse}
      className="min-h-screen flex flex-col items-center justify-center bg-[#0b1120] text-white overflow-hidden px-5"
    >
      {/* 404 */}
      <h1 className="text-[150px] md:text-[220px] font-black leading-none text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
        404
      </h1>

      {/* Robot */}
      <div className="relative my-8">
        {/* Shadow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-blue-500/20 blur-xl rounded-full" />

        {/* Robot */}
        <div
          style={{
            transform: `translate(${move.x}px, ${move.y}px)`,
          }}
          className="text-[110px] md:text-[140px] transition-transform duration-150 ease-out cursor-pointer hover:animate-bounce"
        >
          🤖
        </div>
      </div>

      {/* Text */}
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
        Oops! Page Not Found
      </h2>

      <p className="text-gray-400 max-w-md text-center leading-7">
        The page you are looking for doesn't exist or has been moved.
        Let's get you back on track!
      </p>

      {/* Buttons */}
      <div className="flex gap-4 mt-8 flex-wrap justify-center">
        <a
          href="/"
          className="px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 hover:scale-105 transition-all duration-300 font-semibold"
        >
          Back to Home
        </a>

        <button
          onClick={() => window.history.back()}
          className="px-7 py-3 rounded-xl border border-gray-700 hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300 font-semibold"
        >
          Go Back
        </button>
      </div>

      {/* Footer */}
      <p className="mt-12 text-sm text-gray-600">
        © 404 Error • Lost in Space
      </p>
    </section>
  );
};