import { Link } from "react-router";

function EnquireBand() {
  return (
    <section className="overflow-hidden bg-ink text-white">
      <div className="shell grid items-end gap-6 md:grid-cols-2">
        <div className="pt-14 md:py-20">
          <h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">Not sure which course fits you?</h2>
          <p className="mt-4 max-w-md text-lg text-white/85">Tell us your exam and where you are in your preparation. We will help you choose.</p>
          <Link to="/enquire" className="btn mt-7 bg-white text-ink hover:bg-sheet">Ask us</Link>
        </div>
        <img src="/classmates.webp" alt="Four students holding their books" width="1100" height="640" loading="lazy" className="mx-auto w-full max-w-lg" />
      </div>
    </section>
  );
}

export default EnquireBand;
