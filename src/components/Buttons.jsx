import React from "react";

const Buttons = ({onPrev,onNext,isLastQuestion,}) => {
  return (
    <div className="flex justify-between mt-5">
      <button className="p-4 border-none cursor-pointer rounded-xl font-bold bg-gray-400" onClick={onPrev}>Previous</button>
      <button className="p-4 border-none cursor-pointer rounded-xl font-bold bg-blue-600" onClick={onNext}>
        {isLastQuestion ? "Submit" : "Next"}
      </button>
    </div>
  );
};

export default Buttons;