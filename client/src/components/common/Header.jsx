import Navbar from "./Navbar";
import { IoMenu } from "react-icons/io5";
import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { toggleMainMenu } from "../../context/AppContext.jsx";
import { Link } from "react-router-dom";

const Header = () => {
  const { darkMode } = useAppState();

  const dispatch = useAppDispatch();

  const handleOpenMenu = (e) => {
    dispatch(toggleMainMenu(e.currentTarget));
  };

  return (
    <>
      <header className={`sticky top-0 z-30 border-b backdrop-blur-xl ${darkMode ? "border-white/10 bg-[#100d16]/85" : "border-violet-100/80 bg-white/85"}`}>
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="group flex items-center gap-2.5 text-inherit no-underline">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 via-violet-600 to-violet-500 text-xl font-black text-white shadow-lg shadow-violet-500/25 transition group-hover:-rotate-6">t</span>
            <span className="text-lg font-black tracking-tight">thread<span className="text-violet-600 dark:text-violet-300">.</span></span>
          </Link>
          <div className="hidden flex-1 justify-center md:flex"><Navbar /></div>
          <button type="button" aria-label="Open menu" onClick={handleOpenMenu} className="rounded-2xl border border-violet-100 p-2.5 text-violet-700 shadow-sm transition hover:bg-violet-50 dark:border-white/10 dark:text-violet-200 dark:hover:bg-white/10">
            <IoMenu size={22} />
          </button>
        </div>
      </header>
      <div className={`fixed inset-x-0 bottom-0 z-30 border-t px-2 py-2.5 shadow-[0_-8px_30px_rgba(70,30,110,0.08)] backdrop-blur-xl md:hidden ${darkMode ? "border-white/10 bg-[#100d16]/95" : "border-violet-100 bg-white/95"}`}><Navbar /></div>
    </>
  );
};

export default Header;
