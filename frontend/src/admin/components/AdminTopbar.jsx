    function AdminTopbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#e3e1ec] bg-white/90 backdrop-blur">
      <div className="flex items-center justify-between px-5 py-4 lg:px-8">
        <div>
          <p className="text-sm font-medium text-[#1b1f52]">Admin Panel</p>
          <h1 className="text-2xl font-bold text-[#1b1f52]">
            Institute Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="rounded-xl border border-[#e3e1ec] px-4 py-2 text-sm font-medium text-[#1b1f52] transition hover:bg-[#f8f7fb]">
            Notifications
          </button>
          <button className="rounded-xl bg-[#1b1f52] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#343a80]">
            Admin
          </button>
        </div>
      </div>
    </header>
  );
}

export default AdminTopbar;