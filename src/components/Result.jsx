import React from "react";

const Result = ({solved,total,}) => {

  

  return (
    <div className=" w-3xl text-center p-10 bg-white rounded-xl m-60 ">
      <h2 className="text-2xl text-blue-800 font-bold">Quiz Completed</h2>
      <h3 className="mt-7 text-2xl font-bold ">
        You solved: {solved} / {total}
      </h3>
      
    </div>
  );
};

export default Result;