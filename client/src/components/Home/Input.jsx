import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { addPostModal } from "../../context/AppContext.jsx";
import { FaArrowRight, FaPlus } from "react-icons/fa6";

const Input = () => {
  const { myInfo } = useAppState();

  const dispatch = useAppDispatch();

  const handleAddPost = () => {
    dispatch(addPostModal(true));
  };

  return (
    <button type="button" onClick={handleAddPost} className="group mx-4 my-5 flex w-[calc(100%-2rem)] items-center justify-between gap-4 rounded-3xl border border-violet-100/80 bg-white/90 p-4 text-left shadow-lg shadow-violet-950/5 transition duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-950/10 dark:border-white/10 dark:bg-[#17131d]/90 dark:hover:border-violet-400/30 sm:mx-auto sm:w-[calc(100%-3rem)] sm:p-5">
      <span className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 rounded-full bg-gradient-to-br from-violet-500 via-violet-500 to-violet-400 p-[2px]"><img src={myInfo?.profilePic || "/image.png"} alt="" className="h-11 w-11 rounded-full border-2 border-white object-cover dark:border-[#17131d]" /></span>
        <span className="min-w-0"><span className="block truncate font-semibold text-slate-800 dark:text-white">What’s on your mind, {myInfo?.username || myInfo?.userName || "there"}?</span><span className="mt-0.5 block text-sm text-slate-500">Start a conversation with your community</span></span>
      </span>
      <span className="flex h-11 shrink-0 items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-violet-600 to-violet-500 px-4 text-sm font-bold text-white shadow-md shadow-violet-500/20 transition group-hover:gap-3">
        <FaPlus size={12} /><span className="hidden sm:inline">Create</span><FaArrowRight size={12} className="hidden sm:inline" />
      </span>
    </button>
  );
};

export default Input;
