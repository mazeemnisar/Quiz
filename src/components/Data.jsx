import { useState } from "react";
import Timer from "./Timer";
import Result from "./Result";
import Buttons from "./Buttons";

function Data({ questions }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [solved, setSolved] = useState(0);
  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex((prev) => prev + 1);
      setSelected("");
    } else {
      setShowResult(true);
    }
  };
const handlePrev = () => {
    if (index > 0) {
      setIndex((prev) => prev - 1);
      setSelected("");
    }
  };

  const handleAnswer = (option) => {setSelected(option.question);

  if (option.isCorrect) {
    setSolved(
      (prev) => prev + 1
    );
  }
};
  if (showResult) {
    return (
      <Result
        solved={solved}
        total={questions.length}
      />
    );
  }

  return (
    <div className="w-3xl p-7 rounded-2xl bg-white m-25 ">
      <div className="text-right font-bold text-black mb-2.5">
        <Timer onTimeEnd={handleNext} resetKey={index}/>
      </div>

      <h2 className="mb-5 text-black">{questions[index]?.question}</h2>

      {questions[index]?.options.map((item, i) => (
        <div
          className="flex items-center p-3 mb-2.5 border-2 border-gray-500 rounded-xl cursor-pointer hover:bg-gray-400"
          key={i}
        >
          <input
            type="radio"
            name="option"
            className="mr-2.5"
            checked={selected === item.question}
            onChange={() => handleAnswer(item)}
          />

          <label>
            {item.question}
          </label>
          
        </div>
      ))}

      {/* {selected === item.question ? (
            item.question === questions[index].correct ? (
              <p className="correct">(Correct)</p>
            ) : (
              <p className="wrong">(Wrong)</p>
            )
          ) : null} */}

      <Buttons
        onPrev={handlePrev}
        onNext={handleNext}
        isLastQuestion={index === questions.length - 1}
      />
    </div>
  );
}

export default Data;