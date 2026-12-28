import { Link } from "react-router";
import Logo from "./Logo";

// The form shared by the Log in and Sign up pages.
function AuthForm({ title, intro, notice, error, fields, values, onChange, onSubmit, loading, submitLabel, busyLabel, footer }) {
  return (
    <main className="flex min-h-dvh flex-col bg-sheet">
      <div className="shell py-5"><Link to="/" aria-label="XYZ Institution, home" className="inline-block"><Logo /></Link></div>
      <div className="shell flex max-w-md flex-1 flex-col justify-center pt-6 pb-20">
        <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-3 text-muted">{intro}</p>
        <form onSubmit={onSubmit} className="mt-8 grid gap-5 rounded-2xl border-2 border-print-line bg-white p-6 sm:p-8">
          {notice && <p className="rounded-xl bg-wash px-4 py-3">{notice}</p>}
          {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-800">{error}</p>}
          {fields.map(({ label, ...field }) => (
            <label key={field.name} className="grid gap-2 font-medium">
              {label}
              <input {...field} required value={values[field.name]} onChange={onChange} className="field font-normal" />
            </label>
          ))}
          <button type="submit" disabled={loading} className="btn">{loading ? busyLabel : submitLabel}</button>
        </form>
        <p className="mt-6 text-center text-muted">{footer}</p>
      </div>
    </main>
  );
}

export default AuthForm;
