import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 flex items-center justify-center px-6">
      <div className="max-w-3xl w-full text-center">
        {/* Hero Section */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight">
          Storeasy
        </h1>
        <p className="mt-4 text-lg md:text-xl text-slate-600">
          Your secure, simple, and smart storage solution.
        </p>

        {/* Illustration / Placeholder */}
        <div className="mt-10 flex justify-center">
          <div className="h-48 w-72 rounded-2xl bg-emerald-200/40 flex items-center justify-center shadow-inner">
            <span className="text-emerald-700 font-semibold">
              🚀 Store your files with ease
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/login"
            className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow-md hover:bg-emerald-700 transition-colors"
          >
            Login
          </Link>
          <Link
            to="/dashboard"
            className="px-6 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold shadow hover:bg-slate-200 transition-colors"
          >
            Dashboard
          </Link>
        </div>

        {/* Footer */}
        <p className="mt-12 text-xs text-slate-400">
          © {new Date().getFullYear()} Storeasy. All rights reserved.
        </p>
      </div>
    </div>
  );
}
