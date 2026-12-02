import { useNavigate } from "react-router-dom";

const Error = () => {
  const navigate = useNavigate();

  return (
    <>
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-violet-950 via-violet-950 to-violet-900 p-6">
        <div aria-hidden="true" className="absolute -left-16 top-0 h-72 w-72 rounded-full bg-violet-400/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-16 right-0 h-80 w-80 rounded-full bg-violet-300/25 blur-3xl" />
        <section className="relative w-full max-w-lg rounded-[2rem] border border-white/20 bg-white/95 p-10 text-center shadow-2xl shadow-black/20 backdrop-blur">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-violet-600 via-violet-600 to-violet-500 text-2xl font-black text-white shadow-lg shadow-violet-500/25">!</span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-violet-700">404 error</p><h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Page not found</h1><p className="mt-2 text-slate-600">That page doesn’t exist or may have moved.</p>
          <button className="mt-7 rounded-full bg-gradient-to-r from-violet-700 via-violet-600 to-violet-500 px-7 py-3 font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5" onClick={() => navigate(-1)}>Go back</button>
        </section>
      </main>
    </>
  );
};
export default Error;
