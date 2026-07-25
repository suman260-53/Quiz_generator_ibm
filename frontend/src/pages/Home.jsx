import { useState } from "react";
import API from "../services/api";

function Home() {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [questions, setQuestions] = useState(10);
  const [quizType, setQuizType] = useState("MCQ");
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const generateQuiz = async () => {
    if (!topic.trim()) {
      alert("Please enter a quiz topic.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/generate-quiz", {
        topic,
        difficulty,
        questions,
        quizType,
      });

     console.log(response.data);

    // Save quiz returned by backend
    setQuiz(response.data.quiz);

    setSelectedAnswers({});
    setScore(0);
    setSubmitted(false);

    // Clear any previous error
    setError("");
    }
     catch (error) {
      console.error(error);

      setError("Failed to generate quiz.");

      setQuiz([]);
    }
    finally {
      setLoading(false);
    }
  };
   
  const [quiz, setQuiz] = useState([]);
  const [error, setError] = useState("");
  
  const handleAnswerChange = (questionIndex, option) => {
  setSelectedAnswers((prev) => ({
    ...prev,
    [questionIndex]: option,
  }));
};

  const clearForm = () => {
  setTopic("");
  setDifficulty("Easy");
  setQuestions(10);
  setQuizType("MCQ");

  setQuiz([]);
  setSelectedAnswers({});
  setScore(0);
  setSubmitted(false);
  setError("");
};

  const submitQuiz = () => {

    let total = 0;

    quiz.forEach((q,index)=>{

        if(selectedAnswers[index]===q.answer){

            total++;

        }

    });

    setScore(total);

    setSubmitted(true);

  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100">

      {/* Hero Section */}

      <div className="max-w-6xl mx-auto px-6 py-10">

        <div className="text-center">

          <h1 className="text-5xl md:text-6xl font-extrabold text-blue-700">

            AI Quiz Generator

          </h1>

          <p className="text-gray-600 text-lg mt-4 max-w-3xl mx-auto">

            Generate intelligent quizzes using AI.
            Choose a topic, difficulty, number of questions,
            and quiz format to instantly create personalized quizzes.

          </p>

        </div>

        {/* Feature Cards */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-12">

          <div className="bg-white shadow-lg rounded-xl p-5 text-center">

            <div className="text-4xl">🤖</div>

            <h3 className="font-bold mt-3">

              AI Powered

            </h3>

            <p className="text-gray-500 text-sm mt-2">

              Generate quizzes using Gemini AI.

            </p>

          </div>

          <div className="bg-white shadow-lg rounded-xl p-5 text-center">

            <div className="text-4xl">📚</div>

            <h3 className="font-bold mt-3">

              Multiple Subjects

            </h3>

            <p className="text-gray-500 text-sm mt-2">

              Create quizzes for any topic.

            </p>

          </div>

          <div className="bg-white shadow-lg rounded-xl p-5 text-center">

            <div className="text-4xl">⚡</div>

            <h3 className="font-bold mt-3">

              Instant Generation

            </h3>

            <p className="text-gray-500 text-sm mt-2">

              AI generates quizzes within seconds.

            </p>

          </div>

          <div className="bg-white shadow-lg rounded-xl p-5 text-center">

            <div className="text-4xl">🎯</div>

            <h3 className="font-bold mt-3">

              Custom Difficulty

            </h3>

            <p className="text-gray-500 text-sm mt-2">

              Easy, Medium and Hard quizzes.

            </p>

          </div>

        </div>

        {/* Suggested Topics */}

        <div className="mt-10">

          <h3 className="font-semibold text-lg mb-3">

            Popular Topics

          </h3>

          <div className="flex flex-wrap gap-3">

            {[
              "Python",
              "Java",
              "DBMS",
              "Computer Networks",
              "Operating Systems",
              "Data Structures",
              "Machine Learning",
              "Cyber Security",
            ].map((item) => (

              <button
                key={item}
                onClick={() => setTopic(item)}
                className="bg-blue-100 hover:bg-blue-200 px-4 py-2 rounded-full text-sm transition"
              >
                {item}
              </button>

            ))}

          </div>

        </div>

        {/* Quiz Form */}

        <div className="max-w-3xl mx-auto mt-12 bg-white shadow-2xl rounded-2xl p-8">

          <h2 className="text-3xl font-bold text-center text-gray-800">

            Quiz Configuration

          </h2>

          <p className="text-center text-gray-500 mt-2 mb-8">

            Customize your AI-generated quiz.

          </p>

          <div className="space-y-6">

            {/* Topic */}

            <div>

              <label className="font-semibold">

                Quiz Topic

              </label>

              <input
                type="text"
                value={topic}
                placeholder="Example: Computer Networks"
                onChange={(e) => setTopic(e.target.value)}
                className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {topic === "" && (

                <p className="text-red-500 text-sm mt-2">

                  Topic is required.

                </p>

              )}

            </div>

            {/* Difficulty */}

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <label className="font-semibold">

                  Difficulty

                </label>

                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full mt-2 border rounded-lg px-4 py-3"
                >

                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>

                </select>

              </div>

              <div>

                <label className="font-semibold">

                  Number of Questions

                </label>

                <select
                  value={questions}
                  onChange={(e) =>
                    setQuestions(Number(e.target.value))
                  }
                  className="w-full mt-2 border rounded-lg px-4 py-3"
                >

                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={15}>15</option>
                  <option value={20}>20</option>

                </select>

              </div>

            </div>

            {/* Quiz Type */}

            <div>

              <label className="font-semibold">

                Quiz Type

              </label>

              <select
                value={quizType}
                onChange={(e) => setQuizType(e.target.value)}
                className="w-full mt-2 border rounded-lg px-4 py-3"
              >

                <option>MCQ</option>
                <option>True / False</option>
                <option>Short Answer</option>
                <option>Fill in the Blanks</option>

              </select>

            </div>

            {/* Buttons */}

            <div className="grid md:grid-cols-2 gap-4">

              <button
                onClick={generateQuiz}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition disabled:bg-gray-400"
              >

                {loading
                  ? "Generating Quiz..."
                  : "Generate AI Quiz"}

              </button>

              <button
                onClick={clearForm}
                className="border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition"
              >

                Clear Form

              </button>

            </div>

            {loading && (

              <div className="text-center text-blue-600">

                ⏳ AI is generating your quiz...

              </div>

            )}

            {error && (
            <div className="mt-4 p-4 bg-red-100 border border-red-300 rounded-lg text-red-700">
              {error}
            </div>
          )}

          </div>

        </div>


        {quiz.length > 0 && (

        <div className="max-w-3xl mx-auto mt-10 bg-white rounded-2xl shadow-2xl p-8">

        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">

        Generated Quiz

        </h2>

      

{/* Questions */}

{quiz.map((q,index)=>(

<div
key={index}
className="border rounded-xl p-5 mb-8"
>

<h3 className="font-bold text-lg mb-4">
Q{index+1}. {q.question}
</h3>

<div className="space-y-3">

{q.options.map((option,i)=>(

<label
  key={i}
  className={`flex items-center border rounded-lg p-3 cursor-pointer transition

  ${
    submitted && option === q.answer
      ? "bg-green-100 border-green-500"
      : submitted &&
        selectedAnswers[index] === option &&
        option !== q.answer
      ? "bg-red-100 border-red-500"
      : "hover:bg-blue-50"
  }

`}
>

<input
type="radio"
name={`question-${index}`}
value={option}
checked={selectedAnswers[index]===option}
onChange={()=>handleAnswerChange(index,option)}
className="mr-3"
/>

{option}

</label>

))}

</div>

{submitted && (

<p className="mt-4 text-green-700 font-semibold">

✅ Correct Answer: {q.answer}

</p>

)}

</div>

))}

{/* ONE Submit Button */}

<div className="text-center mt-8">

<button
onClick={submitQuiz}
className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold"
>

Submit Quiz

</button>

</div>

{/* Result */}

{submitted && (

<div className="mt-8 bg-green-100 border border-green-300 rounded-xl p-6">

<h2 className="text-3xl font-bold text-center text-green-700">
Quiz Result
</h2>

<p className="text-center text-5xl font-bold mt-5">
{score} / {quiz.length}
</p>

<p className="text-center text-gray-600 mt-2">
You answered {score} out of {quiz.length} questions correctly.
</p>

</div>

)}

</div>

)}

   

        {/* Footer */}

        <footer className="text-center text-gray-500 mt-10 pb-6">

          <p>

            Powered by <strong>React</strong> •{" "}
            <strong>FastAPI</strong> •{" "}
            <strong>Gemini AI</strong> •{" "}
            <strong>Docker</strong>

          </p>

        </footer>

      </div>

    </div>
  );
}

export default Home;