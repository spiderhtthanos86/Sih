import React, { useState } from "react";

// ✅ Quiz Data
const quizData = {
  Earthquake: [
    {
      question: "What should you do during an earthquake?",
      options: [
        "Run outside immediately",
        "Stand under a doorway",
        "Drop, Cover, and Hold On",
        "Use the elevator to exit",
      ],
      answer: 2,
    },
    {
      question: "Which instrument is used to measure earthquakes?",
      options: ["Barometer", "Seismograph", "Thermometer", "Altimeter"],
      answer: 1,
    },
  ],
  Flood: [
    {
      question: "What is the safest action during a flood?",
      options: [
        "Move to higher ground",
        "Stay in the basement",
        "Drive through flooded roads",
        "Swim across",
      ],
      answer: 0,
    },
    {
      question: "Which factor mainly causes floods?",
      options: [
        "Lack of rainfall",
        "Heavy rainfall or dam break",
        "Volcano eruption",
        "Strong winds",
      ],
      answer: 1,
    },
  ],
  Hurricane: [
    {
      question: "What scale is used to measure hurricanes?",
      options: [
        "Richter scale",
        "Beaufort scale",
        "Saffir-Simpson scale",
        "Mercalli scale",
      ],
      answer: 2,
    },
    {
      question: "Where is the calmest part of a hurricane?",
      options: ["The Eye", "The Eyewall", "Rainbands", "Storm Surge"],
      answer: 0,
    },
  ],
};

// ✅ Reordering Game Data
const reorderData = {
  Earthquake: ["Drop to the ground", "Take cover", "Hold On", "Evacuate safely"],
  Flood: [
    "Move to higher ground",
    "Avoid flooded roads",
    "Listen to alerts",
    "Stay safe until all-clear",
  ],
  Hurricane: [
    "Secure property",
    "Stock emergency kit",
    "Stay indoors",
    "Evacuate if ordered",
  ],
};

export default function DisasterGame() {
  const [gameType, setGameType] = useState(""); // quiz or reorder
  const [selectedDisaster, setSelectedDisaster] = useState("");

  // Quiz State
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  // Reorder State
  const [selectedOrder, setSelectedOrder] = useState([]);
  const [reorderCompleted, setReorderCompleted] = useState(false);
  const [reorderScore, setReorderScore] = useState(0);

  // Reset Game
  const restartGame = () => {
    setGameType("");
    setSelectedDisaster("");
    setCurrentQuestion(0);
    setQuizScore(0);
    setQuizCompleted(false);
    setAnswered(false);
    setSelectedOption(null);
    setSelectedOrder([]);
    setReorderCompleted(false);
    setReorderScore(0);
  };

  // Handle Quiz Answer
  const handleQuizAnswer = (optionIndex) => {
    if (answered) return;
    setSelectedOption(optionIndex);
    setAnswered(true);
    if (optionIndex === quizData[selectedDisaster][currentQuestion].answer) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const nextQuizQuestion = () => {
    const next = currentQuestion + 1;
    if (next < quizData[selectedDisaster].length) {
      setCurrentQuestion(next);
      setSelectedOption(null);
      setAnswered(false);
    } else {
      setQuizCompleted(true);
    }
  };

  // Handle Reordering
  const handleReorderClick = (task) => {
    if (!selectedOrder.includes(task)) {
      setSelectedOrder([...selectedOrder, task]);
    }
  };

  const checkReorder = () => {
    const correctOrder = reorderData[selectedDisaster];
    let points = 0;
    selectedOrder.forEach((task, idx) => {
      if (task === correctOrder[idx]) points++;
    });
    setReorderScore(points);
    setReorderCompleted(true);
  };

  // Final Score
  let finalScore = "";
  if (gameType === "quiz" && selectedDisaster) {
    finalScore = `${quizScore} / ${quizData[selectedDisaster].length}`;
  } else if (gameType === "reorder" && selectedDisaster) {
    finalScore = `${reorderScore} / ${reorderData[selectedDisaster].length}`;
  }

  return (
    <div className="p-4 bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a] min-h-screen flex flex-col items-center space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">
        Disaster Readiness Game
      </h2>

      {/* Step 1: Select Game Type */}
      {!gameType && (
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => setGameType("quiz")}
            className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg transform hover:scale-105 transition"
          >
            Quiz Game
          </button>
          <button
            onClick={() => setGameType("reorder")}
            className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg transform hover:scale-105 transition"
          >
            Reordering Game
          </button>
        </div>
      )}

      {/* Step 2: Select Disaster */}
      {gameType && !selectedDisaster && (
        <div className="flex flex-wrap gap-4 justify-center mt-4">
          {Object.keys(quizData).map((disaster) => (
            <button
              key={disaster}
              onClick={() => setSelectedDisaster(disaster)}
              className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow-lg transform hover:scale-105 transition"
            >
              {disaster}
            </button>
          ))}
        </div>
      )}

      {/* Step 3A: Quiz Game */}
      {gameType === "quiz" &&
        selectedDisaster &&
        !quizCompleted && (
          <div className="bg-[#1a2f4d] p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-md flex flex-col space-y-4 animate-fadeIn">
            <h3 className="text-lg sm:text-xl text-white">
              Q{currentQuestion + 1}. {quizData[selectedDisaster][currentQuestion].question}
            </h3>
            <div className="flex flex-col gap-3">
              {quizData[selectedDisaster][currentQuestion].options.map((option, idx) => {
                let buttonClass = "px-4 py-3 rounded-xl text-left text-white font-medium transition transform ";
                if (answered) {
                  if (idx === quizData[selectedDisaster][currentQuestion].answer) buttonClass += "bg-green-600 scale-105";
                  else if (idx === selectedOption) buttonClass += "bg-red-600 scale-95";
                  else buttonClass += "bg-gray-700";
                } else {
                  buttonClass += "bg-gray-700 hover:bg-gray-600 hover:scale-105";
                }
                return (
                  <button
                    key={idx}
                    onClick={() => handleQuizAnswer(idx)}
                    disabled={answered}
                    className={buttonClass}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className="flex justify-end mt-2">
                <button
                  onClick={nextQuizQuestion}
                  className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg transform hover:scale-105 transition"
                >
                  {currentQuestion + 1 < quizData[selectedDisaster].length ? "Next" : "Finish"}
                </button>
              </div>
            )}
          </div>
        )}

      {/* Step 3B: Reordering Game */}
      {gameType === "reorder" &&
        selectedDisaster &&
        !reorderCompleted && (
          <div className="bg-[#1a2f4d] p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-md flex flex-col space-y-4 animate-fadeIn">
            <h3 className="text-lg sm:text-xl text-white">
              Arrange tasks in correct order ({selectedDisaster})
            </h3>
            <div className="flex flex-col gap-3">
              {reorderData[selectedDisaster].map((task, idx) => (
                <button
                  key={idx}
                  onClick={() => handleReorderClick(task)}
                  disabled={selectedOrder.includes(task)}
                  className={`px-4 py-3 rounded-xl text-left text-white font-medium transition transform ${
                    selectedOrder.includes(task) ? "bg-gray-500" : "bg-gray-700 hover:bg-gray-600 hover:scale-105"
                  }`}
                >
                  {task}
                </button>
              ))}
            </div>
            {selectedOrder.length === reorderData[selectedDisaster].length && (
              <div className="flex justify-end mt-2">
                <button
                  onClick={checkReorder}
                  className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg transform hover:scale-105 transition"
                >
                  Check Order
                </button>
              </div>
            )}
            {selectedOrder.length > 0 && (
              <div className="mt-4 text-white">
                <p>Your order:</p>
                <ol className="list-decimal ml-6">
                  {selectedOrder.map((task, idx) => (
                    <li key={idx}>{task}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}

      {/* Final Score */}
      {(quizCompleted || reorderCompleted) && (
        <div className="bg-[#1a2f4d] p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-md flex flex-col items-center space-y-4 animate-fadeIn">
          <h3 className="text-xl sm:text-2xl text-white">Game Completed ✅</h3>
          <p className="text-lg sm:text-xl text-orange-400">Your Score: {finalScore}</p>
          <button
            onClick={restartGame}
            className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg transform hover:scale-105 transition"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}
