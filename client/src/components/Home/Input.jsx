import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { addPostModal } from "../../context/AppContext.jsx";

const Input = () => {
  const { myInfo } = useAppState();

  const dispatch = useAppDispatch();

  const handleAddPost = () => {
    dispatch(addPostModal(true));
  };

  return (
    <button type="button" onClick={handleAddPost} className="mx-4 my-4 flex w-[calc(100%-2rem)] items-center justify-between rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/[0.03] sm:mx-auto sm:w-[calc(100%-3rem)]">
      <span className="flex min-w-0 items-center gap-3"><img src={myInfo?.profilePic || "/image.png"} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" /><span className="truncate text-gray-500">Share something with your community...</span></span>
      <span className="ml-3 rounded-full bg-black px-5 py-2 text-sm font-semibold text-white dark:bg-white dark:text-black">Post</span>
    </button>
  );
};

export default Input;
