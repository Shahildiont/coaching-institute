import { useState } from "react";
import { useLocation } from "react-router";
import { createEnquiry } from "../services/enquiryService";

const empty = { name: "", phone: "", email: "", courseInterest: "", message: "" };

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name", required: true },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", required: true },
  { name: "email", label: "Email (optional)", type: "email", autoComplete: "email" },
  { name: "courseInterest", label: "Course (optional)", type: "text" },
];

function Enquire() {
  const location = useLocation();
  const [formData, setFormData] = useState({ ...empty, courseInterest: location.state?.course || "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = ({ target }) => setFormData((prev) => ({ ...prev, [target.name]: target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSent(false);
    try {
      await createEnquiry({ ...formData, source: "landing-page" });
      setSent(true);
      setFormData(empty);
    } catch (err) {
      setError(err instanceof TypeError ? "We could not reach the server. Please try again in a minute." : err.message || "Your question was not sent. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-sheet">
      <div className="shell grid gap-10 py-12 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">Ask us anything about your preparation</h1>
          <p className="mt-5 max-w-md text-lg text-muted">Tell us which exam you are taking and what you need help with. Parents are welcome to write too.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 rounded-2xl border-2 border-print-line bg-white p-6 sm:p-8">
          {fields.map(({ label, ...field }) => (
            <label key={field.name} className="grid gap-2 font-medium">
              {label}
              <input {...field} value={formData[field.name]} onChange={handleChange} className="field font-normal" />
            </label>
          ))}
          <label className="grid gap-2 font-medium">
            Your question (optional)
            <textarea name="message" rows="4" value={formData.message} onChange={handleChange} className="field resize-y font-normal" />
          </label>
          {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-800">{error}</p>}
          {sent && <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-emerald-900">Thank you. We have your question and will contact you soon.</p>}
          <button type="submit" disabled={loading} className="btn">{loading ? "Sending…" : "Send"}</button>
        </form>
      </div>
    </main>
  );
}

export default Enquire;
