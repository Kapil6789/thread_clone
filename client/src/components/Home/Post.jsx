import { IoIosMore } from "react-icons/io";
import PostOne from "./Post/PostOne";
import PostTwo from "./Post/PostTwo";
import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { addPostId, toggleMyMenu } from "../../context/AppContext.jsx";
import { useEffect, useState } from "react";
import formatRelativeTime from "../../utils/formatRelativeTime.js";

const Post = ({ e }) => {
  const { darkMode, myInfo } = useAppState();

  const [isAdmin, setIsAdmin] = useState();


  const dispatch = useAppDispatch();

  const handleOpenMenu = (event) => {
    dispatch(addPostId(e.id));
    dispatch(toggleMyMenu(event.currentTarget));
  };

  const checkIsAdmin = () => {
    if (e?.admin?.id === myInfo?.id) {
      setIsAdmin(true);
      return;
    }
    setIsAdmin(false);
  };

  useEffect(() => {
    if (e && myInfo && e.admin) {
      checkIsAdmin();
    }
  }, [e, myInfo]);

  return (
    <>
      <article className={`mx-auto my-3 flex w-[min(100%-1rem,50rem)] items-start justify-between gap-2 rounded-3xl border p-4 shadow-lg shadow-violet-950/5 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl md:p-5 ${darkMode ? "border-white/10 bg-[#17131d]/90 hover:border-violet-400/25" : "border-violet-100/80 bg-white/90 hover:border-violet-200"}`}>
        <div className="flex min-w-0 flex-1 gap-3">
          <PostOne e={e} />
          <PostTwo e={e} />
        </div>
        <div className="ml-1 flex items-center gap-1 text-xs text-gray-500">
          <time className="whitespace-nowrap rounded-full bg-violet-50 px-2.5 py-1 font-medium text-violet-700 dark:bg-violet-500/10 dark:text-violet-200" dateTime={e?.createdAt || undefined} title={e?.createdAt ? new Date(e.createdAt).toLocaleString() : undefined}>{formatRelativeTime(e?.createdAt)}</time>
          {isAdmin ? (
            <button aria-label="Post options" className="rounded-xl p-1.5 transition hover:bg-violet-50 hover:text-violet-700 dark:hover:bg-white/10 dark:hover:text-violet-200" onClick={handleOpenMenu}><IoIosMore size={22} /></button>
          ) : (
            <span aria-hidden="true" className="px-1 text-gray-300 dark:text-gray-600"><IoIosMore size={22} /></span>
          )}
        </div>
      </article>
    </>
  );
};

export default Post;
