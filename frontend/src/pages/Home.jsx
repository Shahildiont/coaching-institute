import { Link } from "react-router";
import SampleSheet from "../components/SampleSheet";
import EnquireBand from "../components/EnquireBand";
import useList from "../components/useList";
import { rupees, tidy } from "../components/format";
import { getPublicCourses } from "../services/publicService";

const steps = [
  ["Choose a course", "Pick JEE or NEET, and study in class, online or a mix of both."],
  ["Practise against the clock", "Take timed multiple-choice tests and get used to the pressure."],
  ["Use your score", "See what you got right and wrong. A good score can earn you a discount coupon."],
];

function Home() {
  const { items, loading, error } = useList(getPublicCourses, "courses");
  const courses = items.slice(0, 3);

  return (
    <main>
      <section className="overflow-hidden bg-sheet">
        <div className="shell grid gap-x-14 gap-y-10 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:items-end">
          <div className="lg:self-center lg:pb-20">
            <h1 className="text-[2.6rem] leading-[1.03] font-semibold tracking-[-0.035em] sm:text-6xl xl:text-7xl">Get exam ready, one bubble at a time</h1>
            <p className="mt-5 max-w-md text-lg text-muted">Courses and timed practice tests for JEE and NEET. Try three questions right here.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/courses" className="btn">See courses</Link>
              <Link to="/quiz" className="btn btn-quiet">Take a test</Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-lg pb-12 lg:pb-16">
            <img src="/students.webp" alt="Two students looking at a laptop" width="800" height="745" fetchPriority="high" className="mx-auto -mb-10 w-4/5 max-w-sm" />
            <div className="relative"><SampleSheet /></div>
          </div>
        </div>
      </section>

      <section className="shell py-16 sm:py-24">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How it works</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <span aria-hidden="true" className="flex gap-2">
                {steps.map((_, n) => <span key={n} className={`h-5 w-5 rounded-full border-2 ${n <= i ? "border-ink bg-ink" : "border-print-line"}`} />)}
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {!error && (loading || courses.length > 0) && (
        <section className="bg-wash">
          <div className="shell py-16 sm:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Courses open now</h2>
              <Link to="/courses" className="py-3 font-semibold underline underline-offset-4">See all courses</Link>
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {loading
                ? [0, 1, 2].map((i) => <li key={i} className="h-56 animate-pulse rounded-2xl bg-slate-200/60" />)
                : courses.map((course) => (
                    <li key={course._id}>
                      <Link to={`/courses/${course._id}/payment`} className="flex h-full flex-col rounded-2xl bg-white p-6 transition-shadow hover:shadow-lg">
                        <span className="text-xl font-semibold tracking-tight">{course.title}</span>
                        <span className="mt-2 text-muted">{tidy(course.description)}</span>
                        <span className="mt-auto flex items-baseline justify-between gap-3 pt-8">
                          <span className="text-2xl font-semibold tabular-nums">{course.price ? rupees(course.price) : "Ask us"}</span>
                          <span className="text-muted">{course.duration}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
            </ul>
          </div>
        </section>
      )}

      <EnquireBand />
    </main>
  );
}

export default Home;
