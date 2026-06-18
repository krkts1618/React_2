import { useState } from "react";
import data from "./data";
export default function App() {
  const [curIndex, setIndex] = useState(0);
  const [showAnswer, setDisplay] = useState(false);
  const curCard = data[curIndex];
  function Toggle() {
    setDisplay((prev) => !prev);
  }
  function nextQuestion() {
    setIndex((cur) => {
      setDisplay(false);
      if (cur < data.length - 1) {
        return cur + 1;
      }
    });
  }
  function prevQuestion() {
    setDisplay(false);
    setIndex((cur) => {
      if (cur > 0) {
        return cur - 1;
      }
    });
  }
  return (
    <div>
      <h1 className="text-5xl font-bold text-center mt-5 text-white">
        Flash Cards
      </h1>
      <div className=" mt-15 p-6 m-auto  text-center border-gray-500 max-w-2xl border-5 bg-white">
        <h2 className="text-left text-2xl font-medium text-red-800">
          Questions:
        </h2>
        <p className="text-xl text-red-500  mt-3 mb-3">
          {curCard.id}. {curCard.question}
        </p>
        {showAnswer && (
          <div>
            <hr className="text-green-400 " />
            <p className="mt-3 text-xl text-blue-500">{curCard.answer}</p>
          </div>
        )}
        <button
          onClick={Toggle}
          className={`border px-4 py-2 mt-3 ${showAnswer ? "bg-red-500 text-white" : "bg-green-400 text-white"} rounded-2xl `}
        >
          {showAnswer ? "hide" : "show"}{" "}
        </button>
        <br />
        <div className="flex justify-center gap-4 mt-4">
          <button
            className="border border-green-400 bg-black px-4 py-2 text-center rounded-full text-white text-xl shadow-md shadow-gray-300 hover:bg-gray-700 active:scale-90 transition duration-1000"
            onClick={prevQuestion}
            disabled={curIndex === 0}
          >
            prev
          </button>
          <button
            className="border border-green-400 bg-black px-4 py-2 text-center rounded-full text-white text-xl shadow-md shadow-gray-300 hover:bg-gray-700 active:scale-90 transition duration-1000"
            onClick={nextQuestion}
            disabled={curIndex === data.length - 1}
          >
            next
          </button>
        </div>
      </div>
    </div>
  );
}
