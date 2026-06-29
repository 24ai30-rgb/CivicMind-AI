import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">

      {/* Sidebar */}

      <aside className="w-72 h-screen bg-slate-900 border-r border-slate-700 shadow-2xl sticky top-0">

        <Sidebar />

      </aside>

      {/* Main Content */}

      <main className="flex-1 overflow-y-auto">

        <div className="p-8 max-w-[1700px] mx-auto">

          {children}

        </div>

      </main>

    </div>
  );
}