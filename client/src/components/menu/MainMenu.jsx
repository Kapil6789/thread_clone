import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { Link } from "react-router-dom";
import { toggleColorMode, toggleMainMenu } from "../../context/AppContext.jsx";
import { useLogoutMeMutation } from "../../api.js";
import { useEffect } from "react";
import { Bounce, toast } from "react-toastify";

const MainMenu = () => {
  const { anchorE1, myInfo } = useAppState();

  const [logoutMe, logoutMeData] = useLogoutMeMutation();

  const dispatch = useAppDispatch();

  const handleClose = () => {
    dispatch(toggleMainMenu(null));
  };

  const handleToggleTheme = () => {
    handleClose();
    dispatch(toggleColorMode());
  };

  const handleLogout = async () => {
    handleClose();
    await logoutMe();
  };

  useEffect(() => {
    if (logoutMeData.isSuccess) {
      toast.warning(logoutMeData.data?.msg || logoutMeData.data?.message || "Logged out", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
        transition: Bounce,
      });
    }
    if (logoutMeData.isError) {
      toast.error(logoutMeData.error?.data?.msg || logoutMeData.error?.message || "Logout failed", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
        transition: Bounce,
      });
    }
  }, [logoutMeData.isSuccess, logoutMeData.isError]);

  if (!anchorE1) return null;
  return <div className="fixed inset-0 z-50" onClick={handleClose}>
    <div className="absolute right-4 top-16 w-56 overflow-hidden rounded-3xl border border-violet-100 bg-white/95 p-2 text-gray-900 shadow-2xl shadow-violet-950/15 backdrop-blur dark:border-white/10 dark:bg-[#17131d]/95 dark:text-white" onClick={(event) => event.stopPropagation()}>
      <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-violet-500">Your account</p>
      <button onClick={handleToggleTheme} className="w-full rounded-2xl px-3 py-3 text-left text-sm font-medium transition hover:bg-violet-50 dark:hover:bg-white/10">Toggle theme</button>
      <Link to={`/profile/threads/${myInfo?._id}`} onClick={handleClose} className="block rounded-2xl px-3 py-3 text-sm font-medium transition hover:bg-violet-50 dark:hover:bg-white/10">My profile</Link>
      <button onClick={handleLogout} className="w-full rounded-2xl px-3 py-3 text-left text-sm font-semibold text-violet-600 transition hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-500/10">Log out</button>
    </div>
  </div>;
};

export default MainMenu;
