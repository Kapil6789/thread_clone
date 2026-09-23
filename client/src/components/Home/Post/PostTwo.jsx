import { FaRegHeart, FaRegComment, FaRetweet, FaHeart } from "react-icons/fa6";
import { IoMdSend } from "react-icons/io";
import { useAppState } from "../../../context/AppContext.jsx";
import { Link } from "react-router-dom";
import { useLikePostMutation,useRepostMutation } from "../../../api.js";

import { useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";

const PostTwo = ({ e }) => {
  const { darkMode, myInfo } = useAppState();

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
        <div><p className="text-sm font-semibold">{adminUsername}</p><Link to={`/post/${postId ?? ""}`} className="text-inherit no-underline"><p className="mt-1 whitespace-pre-wrap break-words text-[0.95rem] leading-relaxed">{e?.text || ""}</p></Link></div>
        {e?.media && <img src={e.media} alt="Post attachment" loading="lazy" className="max-h-[32rem] w-full max-w-xl rounded-2xl object-cover" />}
      </div>
      <div className="mt-4 flex flex-col gap-1"><div className="flex items-center gap-5 py-1 text-gray-600 dark:text-gray-300">
        {isLiked ? <button type="button" aria-label="Unlike" aria-pressed="true" disabled={likePostData.isLoading} onClick={handleLike} className="text-rose-500 disabled:opacity-50"><FaHeart size={22} /></button> : <button type="button" aria-label="Like" aria-pressed="false" disabled={likePostData.isLoading} onClick={handleLike} className="hover:text-rose-500 disabled:opacity-50"><FaRegHeart size={22} /></button>}
        <Link to={`/post/${postId ?? ""}#comment`} className="text-inherit no-underline"><FaRegComment size={22} /></Link>
        <button aria-label="Repost" onClick={handleRepost} className="hover:text-emerald-600"><FaRetweet size={22} /></button><IoMdSend size={22} />
      </div><p className="text-xs text-gray-500">{e?.likes?.length || 0} likes · {e?.comments?.length || 0} comments</p></div>
    </div>
  );
};
export default PostTwo;
