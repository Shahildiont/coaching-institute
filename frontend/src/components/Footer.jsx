import { Link } from "react-router";
import Logo from "./Logo";

const links = [
  { to: "/courses", label: "Courses" },
  { to: "/quiz", label: "Tests" },
  { to: "/about", label: "About" },
  { to: "/enquire", label: "Enquire" },
];

function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="shell flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 text-muted">Courses and timed tests for JEE and NEET.</p>
        </div>
        <nav aria-label="Footer" className="-mx-3 flex flex-wrap">
          {links.map((item) => (
            <Link key={item.to} to={item.to} className="px-3 py-3 font-medium hover:underline">{item.label}</Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
