import EnquireBand from "../components/EnquireBand";

const sections = [
  ["What we do", "We teach JEE and NEET courses and run timed practice tests. Students always know what to study next and how they are doing."],
  ["Who it is for", "Students who want a steady routine, and schools that want one place to run tests and follow results."],
  ["How we work", "Short, regular lessons, then a test on what you learned. Your score shows what to revise before you move on."],
];

function About() {
  return (
    <main>
      <div className="bg-sheet">
        <div className="shell py-14 sm:py-20">
          <h1 className="max-w-3xl text-4xl leading-[1.06] font-semibold tracking-tight sm:text-6xl">Good preparation is a routine, not a rush</h1>
        </div>
      </div>
      <div className="shell divide-y divide-line py-8 sm:py-12">
        {sections.map(([title, text]) => (
          <section key={title} className="grid gap-3 py-8 md:grid-cols-[1fr_2fr] md:gap-10">
            <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
            <p className="max-w-[60ch] text-lg text-muted">{text}</p>
          </section>
        ))}
      </div>
      <EnquireBand />
    </main>
  );
}

export default About;
