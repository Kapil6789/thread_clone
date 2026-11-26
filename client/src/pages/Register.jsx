import { useEffect, useState } from "react";
import { useLoginMutation, useSignupMutation } from "../api.js";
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

const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100";

const Register = () => {
  const [signupUser, signupUserData] = useSignupMutation();
  const [loginUser, loginUserData] = useLoginMutation();
  const [login, setLogin] = useState(false);
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isLoading = signupUserData.isLoading || loginUserData.isLoading;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (login) {
      await loginUser({ username, password });
    } else {
      await signupUser({ username, email, password });
    }
  };

  useEffect(() => {
    if (signupUserData.isSuccess) {
      toast.success(signupUserData.data?.msg || "Your account is ready", toastOptions);
    }
    if (signupUserData.isError) {
      const message = [signupUserData.error?.data?.msg, signupUserData.error?.data?.err]
        .filter(Boolean)
        .join(": ");
      toast.error(message || signupUserData.error?.message || "Signup failed", toastOptions);
    }
  }, [signupUserData.isSuccess, signupUserData.isError]);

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
    <main className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-slate-950 px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -left-28 -top-28 h-96 w-96 rounded-full bg-violet-600/40 blur-3xl" />
        <div className="absolute -bottom-32 -right-16 h-[30rem] w-[30rem] rounded-full bg-cyan-500/30 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-xl font-black text-slate-950">t</span>
          <span className="text-lg font-semibold tracking-tight">thread</span>
        </div>
        <div className="relative max-w-xl pb-12">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-violet-200">A space for your thoughts</p>
          <h1 className="text-5xl font-semibold leading-tight xl:text-6xl">
            Join the conversation.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-slate-300">
            Share what’s on your mind and find people who care about the same things.
          </p>
          <div className="mt-10 flex items-center gap-3 text-sm text-slate-300">
            <span className="flex -space-x-2">
              <span className="h-8 w-8 rounded-full border-2 border-slate-950 bg-fuchsia-300" />
              <span className="h-8 w-8 rounded-full border-2 border-slate-950 bg-cyan-300" />
              <span className="h-8 w-8 rounded-full border-2 border-slate-950 bg-amber-200" />
            </span>
            <span>A little more connected, every day.</span>
          </div>
        </div>
        <p className="relative text-xs text-slate-500">© 2026 Thread. Make space for good conversations.</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-center gap-2 lg:hidden">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-950 text-lg font-black text-white">t</span>
            <span className="text-lg font-semibold tracking-tight text-slate-900">thread</span>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xl shadow-slate-200/60 sm:p-10">
            <div className="mb-8">
              <p className="mb-2 text-sm font-semibold text-violet-700">{login ? "Welcome back" : "Get started for free"}</p>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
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
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:bg-violet-700 focus:outline-none focus:ring-4 focus:ring-violet-200 disabled:cursor-not-allowed disabled:opacity-60"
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
                className="font-semibold text-violet-700 hover:text-violet-900 focus:outline-none focus:underline"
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



  
