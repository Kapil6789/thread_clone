import { useNavigate } from "react-router-dom";

const Error = () => {
  const navigate = useNavigate();

  return (
    <>
      <main className="flex min-h-screen items-center justify-center bg-cover bg-center p-6" style={{ backgroundImage: 'url("/404-error-background_395-2147490955.avif")' }}>
        <section className="rounded-3xl border border-white/20 bg-white/90 p-10 text-center shadow-2xl backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">404 error</p><h1 className="mt-3 text-4xl font-bold">Page not found</h1><p className="mt-2 text-gray-600">That page doesn’t exist or may have moved.</p>
          <button className="mt-7 rounded-full bg-black px-6 py-3 font-semibold text-white hover:bg-gray-800" onClick={() => navigate(-1)}>Go back</button>
        </section>
      </main>
    </>
  );
};
export default Error;
