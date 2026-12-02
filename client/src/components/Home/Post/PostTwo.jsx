import { FaRegHeart, FaRegComment, FaRetweet, FaHeart } from "react-icons/fa6";
import { IoMdSend } from "react-icons/io";
import { useAppState } from "../../../context/AppContext.jsx";
import { Link } from "react-router-dom";
import { useLikePostMutation,useRepostMutation } from "../../../api.js";

import { useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";

const PostTwo = ({ e }) => {
  const { myInfo } = useAppState();

  const [likePost, likePostData] = useLikePostMutation();
  const [repost, repostData] = useRepostMutation();

  const [isLiked, setIsLiked] = useState(false);


  // derive safe values
  const postId = e?.id ?? e?._id ?? null;
  const adminUsername = e?.admin?.username ?? e?.admin?.userName ?? "";

  const handleLike = async () => {
    if (!postId) return;
    const wasLiked = isLiked;
    setIsLiked(!wasLiked);
    const result = await likePost(postId);
    if (!result) setIsLiked(wasLiked);
  };

  const checkIsLiked = () => {
    const myUserId = myInfo?.id ?? myInfo?._id;
    if (!myUserId || !Array.isArray(e?.likes)) {
      setIsLiked(false);
      return;
    }
    const liked = e.likes.some((like) => {
      const likerId =
        like?.user?.id ??
        like?.user?._id ??
        like?.userId ??
        like?.id ??
        like?._id;
      return likerId != null && myUserId != null && String(likerId) === String(myUserId);
    });
    setIsLiked(!!liked);
  };

  const handleRepost = async () => {
    if (!postId) return;
    await repost(postId);
  };

  useEffect(() => {
    checkIsLiked();
  }, [e, myInfo]);

  useEffect(() => {
    if (likePostData.isError) {
      const errorMessage = likePostData.error?.data?.msg
        || likePostData.error?.data?.error
        || likePostData.error?.data?.err
        || likePostData.error?.data?.message
        || likePostData.error?.message
        || (likePostData.error?.status ? `Like request failed (HTTP ${likePostData.error.status})` : "Could not reach the server. Check that the server is running and try again.");
      toast.error(errorMessage, {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
        transition: Bounce,
      });
    }
  }, [likePostData.isError, likePostData.error]);

  useEffect(() => {
    if (repostData.isSuccess) {
      toast.success(repostData.data?.msg || "Reposted", {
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
    if (repostData.isError) {
      toast.error(repostData.error?.data?.msg || repostData.error?.message || "Repost failed", {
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
  }, [repostData.isSuccess, repostData.isError]);

  return (
    <div className="flex min-w-0 flex-1 flex-col justify-between">
      <div className="flex flex-col gap-3">
        <div><p className="text-sm font-bold tracking-tight text-violet-800 dark:text-violet-200">{adminUsername || "Community member"}</p><Link to={`/post/${postId ?? ""}`} className="text-inherit no-underline"><p className="mt-1 whitespace-pre-wrap break-words text-[0.95rem] leading-relaxed text-slate-800 dark:text-slate-100">{e?.text || ""}</p></Link></div>
        {e?.media && <img src={e.media} alt="Post attachment" loading="lazy" className="max-h-[32rem] w-full max-w-xl rounded-2xl object-cover" />}
      </div>
      <div className="mt-4 flex flex-col gap-1"><div className="flex items-center gap-2 py-1 text-gray-600 dark:text-gray-300">
        {isLiked ? <button type="button" aria-label="Unlike" aria-pressed="true" disabled={likePostData.isLoading} onClick={handleLike} className="rounded-xl bg-violet-50 p-2 text-violet-500 transition hover:bg-violet-100 disabled:opacity-50 dark:bg-violet-500/10 dark:hover:bg-violet-500/20"><FaHeart size={19} /></button> : <button type="button" aria-label="Like" aria-pressed="false" disabled={likePostData.isLoading} onClick={handleLike} className="rounded-xl p-2 transition hover:bg-violet-50 hover:text-violet-500 disabled:opacity-50 dark:hover:bg-violet-500/10"><FaRegHeart size={19} /></button>}
        <Link to={`/post/${postId ?? ""}#comment`} aria-label="Comment" className="rounded-xl p-2 text-inherit no-underline transition hover:bg-violet-50 hover:text-violet-700 dark:hover:bg-violet-500/10 dark:hover:text-violet-200"><FaRegComment size={19} /></Link>
        <button type="button" aria-label="Repost" disabled={repostData.isLoading} onClick={handleRepost} className="rounded-xl p-2 transition hover:bg-violet-50 hover:text-violet-700 disabled:opacity-50 dark:hover:bg-violet-500/10 dark:hover:text-violet-200"><FaRetweet size={19} /></button><IoMdSend size={19} className="ml-1 text-gray-400" />
      </div><p className="text-xs font-medium text-gray-500">{e?.likes?.length || 0} likes <span className="mx-1 text-violet-400">·</span> {e?.comments?.length || 0} comments</p></div>
    </div>
  );
};
export default PostTwo;
