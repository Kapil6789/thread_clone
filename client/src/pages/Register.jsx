import { useEffect, useState } from "react";
import { useLoginMutation, useSigninMutation } from "../api.js";
import { Bounce, toast } from "react-toastify";

const toastOptions = {
  position: "top-center",
  autoClose: 2500,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  theme: "colored",
  transition: Bounce,
};

const inputClass = "w-full rounded-2xl border border-violet-100 bg-white px-4 py-3.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100";

const Register = () => {
  const [signinUser, signinUserData] = useSigninMutation();
  const [loginUser, loginUserData] = useLoginMutation();
  const [login, setLogin] = useState(false);
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isLoading = signinUserData.isLoading || loginUserData.isLoading;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (login) {
      await loginUser({ username, password });
    } else {
      await signinUser({ username, email, password });
    }
  };

  useEffect(() => {
    if (signinUserData.isSuccess) {
      toast.success(signinUserData.data?.msg || "Your account is ready", toastOptions);
    }
    if (signinUserData.isError) {
      const message = [signinUserData.error?.data?.msg, signinUserData.error?.data?.err]
        .filter(Boolean)
        .join(": ");
      toast.error(message || signinUserData.error?.message || "Signup failed", toastOptions);
    }
  }, [signinUserData.isSuccess, signinUserData.isError]);

  useEffect(() => {
    if (loginUserData.isSuccess) {
      toast.success(loginUserData.data?.msg || "Welcome back", toastOptions);
    }
    if (loginUserData.isError) {
      const message = [loginUserData.error?.data?.msg, loginUserData.error?.data?.err]
        .filter(Boolean)
        .join(": ");
      toast.error(message || loginUserData.error?.message || "Login failed", toastOptions);
    }
  }, [loginUserData.isSuccess, loginUserData.isError]);

  return (
    <main className="min-h-screen bg-[#faf7ff] lg:grid lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-violet-950 via-violet-950 to-violet-950 px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -left-28 -top-28 h-96 w-96 rounded-full bg-violet-500/40 blur-3xl" />
        <div className="absolute -bottom-32 -right-16 h-[30rem] w-[30rem] rounded-full bg-violet-400/25 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 via-violet-500 to-violet-400 text-xl font-black text-white shadow-lg shadow-violet-500/30">t</span>
          <span className="text-lg font-semibold tracking-tight">thread</span>
        </div>
        <div className="relative max-w-xl pb-12">
          <p className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-100 backdrop-blur">A space for your thoughts</p>
          <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight xl:text-6xl">
            Join the conversation.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-violet-100/80">
            Share what’s on your mind and find people who care about the same things.
          </p>
          <div className="mt-10 flex items-center gap-3 text-sm text-violet-100/80">
            <span className="flex -space-x-2">
              <span className="h-8 w-8 rounded-full border-2 border-violet-950 bg-violet-300" />
              <span className="h-8 w-8 rounded-full border-2 border-violet-950 bg-violet-300" />
              <span className="h-8 w-8 rounded-full border-2 border-violet-950 bg-violet-200" />
            </span>
            <span>A little more connected, every day.</span>
          </div>
        </div>
        <p className="relative text-xs text-violet-200/50">© 2026 Thread. Make space for good conversations.</p>
      </section>

      <section className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-100/70 via-[#faf7ff] to-violet-50/60 px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-center gap-2 lg:hidden">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 via-violet-600 to-violet-500 text-lg font-black text-white shadow-lg shadow-violet-500/25">t</span>
            <span className="text-lg font-black tracking-tight text-slate-900">thread<span className="text-violet-600">.</span></span>
          </div>

          <div className="rounded-[2rem] border border-violet-100/80 bg-white/95 p-7 shadow-2xl shadow-violet-950/10 backdrop-blur sm:p-10">
            <div className="mb-8">
              <p className="mb-2 text-sm font-bold text-violet-700">{login ? "Welcome back" : "Get started for free"}</p>
              <h2 className="text-3xl font-black tracking-tight text-slate-950">
                {login ? "Log in to Thread" : "Create your account"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {login ? "Pick up where your conversations left off." : "Your next conversation starts here."}
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700">Username</span>
                <input
                  className={inputClass}
                  type="text"
                  autoComplete="username"
                  placeholder="jane_doe"
                  value={username}
                  onChange={(event) => setUserName(event.target.value)}
                  required
                />
              </label>

              {!login && (
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-slate-700">Email address</span>
                  <input
                    className={inputClass}
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </label>
              )}

              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700">Password</span>
                <input
                  className={inputClass}
                  type="password"
                  autoComplete={login ? "current-password" : "new-password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </label>

              <button
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-700 via-violet-600 to-violet-500 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-violet-200 disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={isLoading}
              >
                {isLoading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
                {isLoading ? "Please wait…" : login ? "Log in" : "Create account"}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              {login ? "New to Thread?" : "Already have an account?"}{" "}
              <button
                className="font-bold text-violet-700 hover:text-violet-900 focus:outline-none focus:underline"
                type="button"
                onClick={() => setLogin((current) => !current)}
              >
                {login ? "Create an account" : "Log in"}
              </button>
            </p>
          </div>
          <p className="mt-6 text-center text-xs text-slate-400">By continuing, you agree to keep conversations kind.</p>
        </div>
      </section>
    </main>
  );
};

export default Register;



  
