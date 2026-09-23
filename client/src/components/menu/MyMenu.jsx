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
    <div className="absolute right-4 top-24 w-44 rounded-2xl border border-gray-200 bg-white p-1.5 text-gray-900 shadow-xl dark:border-white/10 dark:bg-[#202020] dark:text-white" onClick={(event) => event.stopPropagation()}>
      <button onClick={handleDeletePost} className="w-full rounded-xl px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10">Delete post</button>
    </div>
  </div>;
};

export default MyMenu;
