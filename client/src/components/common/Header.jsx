import Navbar from "./Navbar";
import { IoMenu } from "react-icons/io5";
import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { toggleMainMenu } from "../../context/AppContext.jsx";

const Header = () => {
  const { darkMode } = useAppState();

  const dispatch = useAppDispatch();

  const handleOpenMenu = (e) => {
    dispatch(toggleMainMenu(e.currentTarget));
  };

  return (
    <>
      <header className={`sticky top-0 z-30 border-b ${darkMode ? "border-white/10 bg-[#121212]/95" : "border-gray-200 bg-white/95"} backdrop-blur`}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <img src="/image.png" alt="Threadline" className="h-10 w-12 object-contain" />
          <div className="hidden flex-1 justify-center md:flex"><Navbar /></div>
          <button type="button" aria-label="Open menu" onClick={handleOpenMenu} className="rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10">
            <IoMenu size={28} />
          </button>
        </div>
      </header>
      <div className={`fixed inset-x-0 bottom-0 z-30 border-t px-2 py-3 md:hidden ${darkMode ? "border-white/10 bg-[#121212]" : "border-gray-200 bg-white"}`}><Navbar /></div>
    </>
  );
};

export default Header;
