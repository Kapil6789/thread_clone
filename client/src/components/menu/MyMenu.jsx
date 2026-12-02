import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { toggleMyMenu } from "../../context/AppContext.jsx";
import { useDeletePostMutation } from "../../api.js";
import { useEffect } from "react";
import { Bounce, toast } from "react-toastify";

const MyMenu = () => {
  const { anchorE2, postId } = useAppState();

  const dispatch = useAppDispatch();

  const [deletePost, deletePostData] = useDeletePostMutation();

  const handleClose = () => {
    dispatch(toggleMyMenu(null));
  };

  const handleDeletePost = async () => {
    handleClose();
    await deletePost(postId);
  };

  useEffect(() => {
    if (deletePostData.isSuccess) {
      toast.warning(deletePostData.data?.msg || "Post deleted", {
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
    if (deletePostData.isError) {
      toast.error(deletePostData.error?.data?.msg || deletePostData.error?.message || "Post deletion failed", {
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
  }, [deletePostData.isSuccess, deletePostData.isError]);

  if (!anchorE2) return null;
  return <div className="fixed inset-0 z-50" onClick={handleClose}>
    <div className="absolute right-4 top-24 w-48 rounded-3xl border border-violet-100 bg-white/95 p-2 text-gray-900 shadow-2xl shadow-violet-950/15 backdrop-blur dark:border-white/10 dark:bg-[#17131d]/95 dark:text-white" onClick={(event) => event.stopPropagation()}>
      <p className="px-3 pb-1 pt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-violet-500">Post options</p>
      <button onClick={handleDeletePost} className="w-full rounded-2xl px-3 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-500/10">Delete post</button>
    </div>
  </div>;
};

export default MyMenu;
