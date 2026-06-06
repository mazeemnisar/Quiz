import { useState } from "react";

const createOptions = () => {
  const arr = [];

  for (let i = 0; i < 4; i++) {
    arr.push({
      question: "",
      isCorrect: false,
    });
  }

  return arr;
};

function Question({ addQuestion, startQuiz, total }) {
  const [form, setForm] = useState({
    question: "",
    options: createOptions(),
    correct: "",
  });

  const handleQuestion = (e) => {
    setForm({ ...form, question: e.target.value });
  };

  const handleOption = (index, value) => {
    const newOptions = [...form.options];
    newOptions[index].question = value;

    setForm({ ...form, options: newOptions });
  };

  const handleCorrect = (e) => {
    const index = Number(e.target.value);

    const updatedOptions = form.options.map((item, i) => ({...item,isCorrect: i === index,}));

    setForm({...form,correct: index,options: updatedOptions,});
  };

  const Add = () => {
  // if (!form.question.trim()) return;
  // if (form.options.length === 0) return;
  // if (form.options.some((opt) => !opt.option.trim())) return;
  // if (!form.options.some((opt) => opt.isCorrect)) return;

    if (
      form.question
        .split("")
        .filter((item) => item !== " ")
        .join("") === ""
    ) {
      return;
    }

    if (
      form.options.some(
        (item) =>
          item.question
            .split("")
            .filter((char) => char !== " ")
            .join("") === "",
      )
    ) {
      return;
    }

    addQuestion(form);

    setForm({
      question: "",
      options: createOptions(),
      correct: "",
    });
  };

  return (
    <div className="bg-white w-3xl p-5 rounded-md">
      <h2 className="text-center mb-6 text-black text-3xl">Add Questions</h2>

      <input
        className="w-full p-3.5 rounded-2xl text-base mb-5 border-2 border-gray-700 outline-none box-border"
        type="text"
        placeholder="Enter Question"
        value={form.question}
        onChange={handleQuestion}
      />

      {form.options.map((item, i) => (
        <div key={i}>
          <input
            className="w-full p-3 mt-3 border-2 border-gray-700 rounded-xl text-base outline-none box-border"
            type="text"
            placeholder="Enter the Options"
            value={item.question}
            onChange={(e) => handleOption(i, e.target.value)}
          />

        </div>

      ))}

      <select className="w-full p-3 mt-3.5 rounded-b-xl text-base outline-none border border-gray-700 rounded-xl " value={form.correct} onChange={handleCorrect}>
        <option value="">Select Correct Answer</option>

        {form.options.map((item, i) => (
          <option key={i} value={i}>
            {item.question
              .split("")
              .filter((char) => char !== " ")
              .join("") || `Option ${i + 1}`}
          </option>
        ))}
      </select>


      <button className="w-full p-3.5 mt-5 border-none rounded-xl bg-blue-500 text-white text-base font-bold cursor-pointer hover:bg-gray-400" 
      onClick={Add} disabled={total >= 10}>
        {total >= 10 ? "Question Limit Reached" : "Add Question"}
      </button>

      <h3 className="mt-5 text-center text-black text-xl">Total Questions: {total}</h3>

      <button
        className="w-full p-3.5 mt-5 border-none rounded-xl bg-blue-500 text-white text-base font-bold cursor-pointer hover:bg-gray-400"
        onClick={() => {
          if (total === 0) {
            alert("No Question Added");
            return;
          }

          startQuiz();
        }}
      >
        Start Quiz
      </button>
    </div>
  );
}

export default Question;
