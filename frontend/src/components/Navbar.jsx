import { useState } from "react";
import { Link, NavLink } from "react-router";
import Logo from "./Logo";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Courses", path: "/courses" },
  { name: "Tests", path: "/quiz" },
  { name: "About", path: "/about" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const loggedIn = Boolean(localStorage.getItem("token"));
  const isStaff = ["admin", "staff"].includes(localStorage.getItem("role"));
  const close = () => setOpen(false);

  function logout() {
    ["token", "role", "user"].forEach((key) => localStorage.removeItem(key));
    window.location.assign("/");
  }

  const account = (
    <>
      {isStaff && <Link to="/admin/dashboard" className="rounded-lg px-4 py-3 font-medium hover:bg-wash">Admin</Link>}
      {loggedIn ? (
        <button type="button" onClick={logout} className="rounded-lg px-4 py-3 text-left font-medium hover:bg-wash">Log out</button>
      ) : (
        <NavLink to="/login" onClick={close} className="rounded-lg px-4 py-3 font-medium hover:bg-wash">Log in</NavLink>
      )}
      <NavLink to="/enquire" onClick={close} className="btn">Enquire</NavLink>
    </>
  );

  const link = ({ isActive }) =>
    `rounded-lg px-4 py-3 font-medium ${isActive ? "bg-sheet text-print" : "hover:bg-wash"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="shell flex h-18 items-center justify-between gap-4">
        <Link to="/" onClick={close} aria-label="XYZ Institution, home"><Logo /></Link>

        <nav aria-label="Main" className="hidden gap-1 lg:flex">
          {navLinks.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === "/"} className={link}>{item.name}</NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-1 lg:flex">{account}</div>

        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" className="-mr-3 rounded-lg px-3 py-3 font-semibold lg:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="menu" aria-label="Main" className="shell absolute inset-x-0 top-full flex flex-col gap-1 border-b border-line bg-white py-4 shadow-xl lg:hidden">
          {navLinks.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === "/"} onClick={close} className={link}>{item.name}</NavLink>
          ))}
          {account}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
