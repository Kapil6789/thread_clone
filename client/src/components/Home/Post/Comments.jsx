import { useEffect, useRef, useState } from "react";
import { IoIosMore } from "react-icons/io";
import { IoSend } from "react-icons/io5";
import { useAppState } from "../../../context/AppContext.jsx";
import {useDeleteCommentMutation,useAddCommentMutation} from "../../../api.js";
import { Bounce, toast } from "react-toastify";
import formatRelativeTime from "../../../utils/formatRelativeTime.js";
import SpellcheckSuggestions from "../../common/SpellcheckSuggestions.jsx";

const Comments = ({ e, postId, showAddComment = false, onRefresh }) => {
  const { myInfo } = useAppState();

  const [anchorEl, setAnchorEl] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [commentText, setCommentText] = useState("");
  const commentInputRef = useRef(null);


  const [deleteComment, deleteCommentData] = useDeleteCommentMutation();
  const [addComment, addCommentData] = useAddCommentMutation();
  
 

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDeleteComment = async () => {
    try {
      const info = {
        postId,
        id: e?.id || e?._id,
      };
      await deleteComment(info);
      handleClose();
    
    } catch (error) {
      console.error("Delete comment error:", error);
    }
  };

  const handleAddComment = async (event) => {
    event.preventDefault();
    const text = commentText.trim();
    if (!text || !postId || postId === "undefined" || addCommentData.isLoading) return;
    const result = await addComment({ postId, text });
    if (result) {
      setCommentText("");
      onRefresh?.();
    }
  };

  const checkIsAdmin = () => {
    if (e && myInfo) {
      const authorId = e.author?.id || e.author?._id;
      const myId = myInfo.id || myInfo._id;
      setIsAdmin(authorId === myId);
    } else {
      setIsAdmin(false);
    }
  };

  useEffect(() => {
    checkIsAdmin();
  }, [e, myInfo]);

  useEffect(() => {
    if (deleteCommentData.isSuccess) {
      toast.success(deleteCommentData.data?.msg || "Comment deleted", {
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
    if (deleteCommentData.isError) {
      toast.error(deleteCommentData.error?.data?.msg || deleteCommentData.error?.message || "Comment deletion failed", {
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
  }, [deleteCommentData.isSuccess, deleteCommentData.isError]);

  useEffect(() => {
    if (addCommentData.isSuccess) {
      toast.success("Comment added successfully!", {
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
    if (addCommentData.isError) {
      toast.error(addCommentData.error?.data?.msg || addCommentData.error?.data?.err || addCommentData.error?.data?.error || addCommentData.error?.data?.message || "Failed to add comment", {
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
  }, [addCommentData.isSuccess, addCommentData.isError]);



  return (
    <div>
      {/* Existing comment display */}
      {e && <article className="mx-auto my-2 flex w-[95%] justify-between gap-3 rounded-2xl border border-violet-100/80 bg-white/70 px-4 py-4 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
        <div className="flex min-w-0 gap-3"><span className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-violet-500 via-violet-500 to-violet-400 p-[2px]"><img src={e?.author?.profilePic || "/image.png"} alt="" className="h-full w-full rounded-full border-2 border-white object-cover dark:border-[#17131d]" /></span><div className="min-w-0"><p className="text-sm font-bold text-violet-800 dark:text-violet-200">{e?.author?.userName || e?.author?.username || ""}</p><p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700 dark:text-slate-200">{e?.text || ""}</p></div></div>
        <div className="flex shrink-0 items-start gap-2 text-xs text-gray-500"><time dateTime={e?.createdAt || undefined} title={e?.createdAt ? new Date(e.createdAt).toLocaleString() : undefined}>{formatRelativeTime(e?.createdAt)}</time>{isAdmin && <button aria-label="Comment options" onClick={(event) => setAnchorEl(event.currentTarget)} className="rounded-full p-1 hover:bg-gray-100 dark:hover:bg-white/10"><IoIosMore size={20} /></button>}</div>
      </article>}

      {/* Add comment input - show when showAddComment prop is true and postId is valid */}
      {showAddComment && postId && postId !== 'undefined' && postId !== undefined && postId !== null && (
        <form className="mx-auto flex w-[95%] items-start gap-3 rounded-2xl border border-violet-100/80 bg-white/75 px-3 py-3 dark:border-white/10 dark:bg-white/[0.03]" onSubmit={handleAddComment}>
          <span className="mt-1 rounded-full bg-gradient-to-br from-violet-500 via-violet-500 to-violet-400 p-[2px]"><img src={myInfo?.profilePic || "/image.png"} alt="" className="h-8 w-8 rounded-full border-2 border-white object-cover dark:border-[#17131d]" /></span>
          <div className="min-w-0 flex-1">
            <input ref={commentInputRef} spellCheck className="w-full rounded-2xl border border-violet-100 bg-violet-50/40 px-4 py-2.5 text-sm outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-white/[0.03] dark:focus:border-violet-400/40 dark:focus:ring-violet-900/20" placeholder="Write a comment..." value={commentText} onChange={(event) => setCommentText(event.target.value)} />
            <SpellcheckSuggestions text={commentText} onChange={setCommentText} inputRef={commentInputRef} />
          </div>
          <button type="submit" disabled={!commentText.trim() || addCommentData.isLoading} aria-label="Send comment" className="mt-1 rounded-2xl bg-gradient-to-br from-violet-600 to-violet-600 p-3 text-white shadow-md shadow-violet-500/20 transition hover:scale-105 disabled:opacity-40"><IoSend /></button>
        </form>
      )}

      {/* Delete Menu */}
      {anchorEl && <div className="fixed inset-0 z-40" onClick={handleClose}><button onClick={handleDeleteComment} className="absolute right-6 top-24 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm text-red-600 shadow-xl dark:border-white/10 dark:bg-[#202020]">Delete comment</button></div>}
    </div>
  );
};
export default Comments;
