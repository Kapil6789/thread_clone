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
      <article className="mx-auto flex w-full items-start justify-between border-b border-gray-200 p-3 transition hover:bg-gray-50 dark:border-white/10 dark:hover:bg-white/[0.03] md:w-[min(100%,50rem)] md:p-5">
        <div className="flex min-w-0 flex-1 gap-3">
          <PostOne e={e} />
          <PostTwo e={e} />
        </div>
        <div className="ml-2 flex items-center gap-1 text-sm text-gray-500">
          <time dateTime={e?.createdAt || undefined} title={e?.createdAt ? new Date(e.createdAt).toLocaleString() : undefined}>{formatRelativeTime(e?.createdAt)}</time>
          {isAdmin ? (
            <button aria-label="Post options" className="rounded-full p-1 hover:bg-gray-200 dark:hover:bg-white/10" onClick={handleOpenMenu}><IoIosMore size={22} /></button>
          ) : (
            <IoIosMore size={22} />
          )}
        </div>
      </article>
    </>
  );
};

export default Post;
