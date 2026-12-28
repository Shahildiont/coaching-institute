import { NavLink, Outlet, useNavigate } from "react-router";
import { ADMIN_NAV_ITEMS } from "../adminAccess";

const linkBase = "block rounded-xl px-4 py-3 text-sm font-medium transition";
const activeClass = "bg-[#1b1f52] text-white";
const inactiveClass =
  "text-[#5a5c7d] hover:bg-[#fdeef3] hover:text-[#1b1f52]";

function AdminLayout() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const visibleNavItems = ADMIN_NAV_ITEMS.filter((item) =>
    item.roles.includes(role)
  );

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  }

  return (
    <div className="flex min-h-screen bg-[#f8f7fb]">
      <aside className="hidden w-[270px] shrink-0 border-r border-[#e3e1ec] bg-white lg:flex lg:flex-col">
        <div className="border-b border-[#e3e1ec] px-6 py-6">
          <h2 className="text-2xl font-bold text-[#1b1f52]">XYZ Admin</h2>
          <p className="mt-1 text-sm text-[#5a5c7d]">
            Institute management panel
          </p>
          <p className="mt-2 inline-block rounded-full bg-[#fdeef3] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#1b1f52]">
            {role || "guest"}
          </p>
        </div>

        <nav className="flex-1 space-y-2 p-4">
          {visibleNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${linkBase} ${isActive ? activeClass : inactiveClass}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="space-y-3 border-t border-[#e3e1ec] p-4">
          <NavLink
            to="/"
            className="block rounded-xl border border-[#e3e1ec] px-4 py-3 text-sm font-medium text-[#1b1f52] transition hover:bg-[#f8f7fb]"
          >
            Back to Website
          </NavLink>

          <button
            onClick={handleLogout}
            className="w-full rounded-xl bg-[#1b1f52] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#343a80]"
          >
            Logout
          </button>
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="border-b border-[#e3e1ec] bg-white px-5 py-4 lg:px-8">
          <p className="text-sm font-medium text-[#1b1f52]">Admin Panel</p>
          <h1 className="text-2xl font-bold text-[#1b1f52]">
            Institute Dashboard
          </h1>
          <nav aria-label="Admin" className="-mx-5 mt-4 flex gap-1 overflow-x-auto px-5 lg:hidden">
            {visibleNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `${linkBase} shrink-0 ${isActive ? activeClass : inactiveClass}`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <button type="button" onClick={handleLogout} className={`${linkBase} shrink-0 ${inactiveClass}`}>
              Logout
            </button>
          </nav>
        </header>

        <main className="flex-1 p-5 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;