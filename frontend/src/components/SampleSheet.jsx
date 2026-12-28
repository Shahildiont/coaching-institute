import { useState } from "react";
import { Link } from "react-router";

const questions = [
  {
    subject: "Physics",
    text: "A ball is dropped from a height of 20 m. How long does it take to reach the ground? (g = 10 m/s²)",
    options: ["1 s", "2 s", "4 s", "20 s"],
    answer: 1,
    why: "h = ½gt², so 20 = 5t² and t = 2 s.",
  },
  {
    subject: "Chemistry",
    text: "How many moles of water are there in 36 g of water?",
    options: ["0.5", "1", "2", "18"],
    answer: 2,
    why: "One mole of water is 18 g, so 36 ÷ 18 = 2 moles.",
  },
  {
    subject: "Biology",
    text: "Which part of a human cell makes most of its ATP?",
    options: ["Nucleus", "Ribosome", "Golgi body", "Mitochondrion"],
    answer: 3,
    why: "Mitochondria make most of the ATP, through aerobic respiration.",
  },
];

// Three sample questions, answered by filling a bubble as on the real exam sheet.
function SampleSheet() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const finished = index === questions.length;
  const score = answers.filter((a, i) => a === questions[i].answer).length;

  if (finished) {
    return (
      <div className="rounded-2xl border-2 border-print-line bg-white p-6 sm:p-8">
        <p className="text-3xl font-semibold tracking-tight">You got {score} of {questions.length}</p>
        <p className="mt-2 text-muted">A full test is timed and gives you a score for every attempt.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/quiz" className="btn">Take a full test</Link>
          <button type="button" className="btn btn-quiet" onClick={() => { setIndex(0); setAnswers([]); }}>Try again</button>
        </div>
      </div>
    );
  }

  const question = questions[index];
  const picked = answers[index];
  const answered = picked !== undefined;

  return (
    <div className="rounded-2xl border-2 border-print-line bg-white p-5 sm:p-7">
      <div className="flex justify-between gap-4 font-medium text-print">
        <span>{question.subject}</span>
        <span>{index + 1} of {questions.length}</span>
      </div>
      <h2 className="mt-3 text-lg leading-snug font-semibold sm:text-xl">{question.text}</h2>

      <div className="mt-4 grid gap-1">
        {question.options.map((option, i) => {
          const right = answered && i === question.answer;
          const wrong = answered && i === picked && !right;
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              aria-pressed={picked === i}
              onClick={() => setAnswers([...answers, i])}
              className={`group -mx-2 flex min-h-12 items-center gap-3 rounded-xl px-2 text-left font-medium ${right ? "bg-emerald-50" : wrong ? "bg-amber-50" : answered ? "" : "hover:bg-sheet"}`}
            >
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-sm transition-colors ${picked === i ? "border-ink bg-ink text-white" : "border-print text-print group-enabled:group-hover:bg-white"}`}>
                {"ABCD"[i]}
              </span>
              <span className="flex-1">{option}</span>
              {right && <span className="text-sm font-semibold text-emerald-800">Correct answer</span>}
              {wrong && <span className="text-sm font-semibold text-amber-900">Your answer</span>}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-4 min-h-24 border-t border-print-line pt-4 sm:min-h-18">
        {answered ? (
          <div className="flex items-center justify-between gap-4">
            <p className="text-muted">{question.why}</p>
            <button type="button" className="btn shrink-0" onClick={() => setIndex(index + 1)}>
              {index + 1 === questions.length ? "See score" : "Next"}
            </button>
          </div>
        ) : (
          <p className="text-muted">Fill a bubble to answer.</p>
        )}
      </div>
    </div>
  );
}

export default SampleSheet;
