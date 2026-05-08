import { Link, Outlet, useNavigate } from "react-router-dom";

function Layout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("carepulse_user") || "null");

  const logout = () => {
    localStorage.removeItem("carepulse_user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <aside className="fixed left-0 top-0 hidden h-full w-64 border-r border-white/10 bg-slate-900/80 p-6 md:block">
        <div className="mb-10">
          <h1 className="text-2xl font-bold text-cyan-300">CarePulse AI</h1>
          <p className="mt-1 text-sm text-slate-400">Elder care intelligence</p>
        </div>

        <nav className="space-y-3">
          <Link className="block rounded-2xl px-4 py-3 text-slate-200 hover:bg-cyan-400/10" to="/">
            Dashboard
          </Link>
          <Link className="block rounded-2xl px-4 py-3 text-slate-200 hover:bg-cyan-400/10" to="/residents">
            Residents
          </Link>
          <Link className="block rounded-2xl px-4 py-3 text-slate-200 hover:bg-cyan-400/10" to="/alerts">
            Alerts
          </Link>
        </nav>

        <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/5 p-4">
          <p className="text-sm font-semibold">{user?.name}</p>
          <p className="text-xs text-slate-400">{user?.role}</p>
          <button
            onClick={logout}
            className="mt-3 w-full rounded-xl bg-rose-500/20 px-3 py-2 text-sm text-rose-200 hover:bg-rose-500/30"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="md:ml-64">
        <div className="mx-auto max-w-7xl p-5 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Layout;
