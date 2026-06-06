import { useState, useEffect } from "react";
import Question from "./components/Questions";
import Data from "./components/Data";

function App() {
  const [questions, setQuestions] = useState(() => {
    const savedQuestions =
      localStorage.getItem("Questions");

    return savedQuestions
      ? JSON.parse(savedQuestions)
      : [];
  });

  const [startQuiz, setStartQuiz] =useState(false);
  useEffect(() => {
    localStorage.setItem("Questions",JSON.stringify(questions));
  }, [questions]);
  const addQuestion = (newQuestion) => {setQuestions((prev) => [ ...prev,newQuestion,]);
  };

  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500  flex justify-center items-center">
      {!startQuiz ? (
        <Question
          addQuestion={addQuestion}
          startQuiz={() =>
            setStartQuiz(true)
          }
          total={questions.length}
        />
      ) : (
       <div className="flex flex-col ">
  <Data questions={questions} />

  <button
    className="w-50 mt-6 mb-6 px-6 py-3 rounded-xl font-bold bg-gray-400 hover:bg-gray-100 cursor-pointer "
    onClick={() => setStartQuiz(false)}
  >
    Back To Form
  </button>
</div>
      )}
      
    </div>
  );
}
export default App;