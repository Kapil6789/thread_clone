import Post from "../../components/Home/Post";
import Comments from "../../components/Home/Post/Comments";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useAddCommentMutation, useSinglePostQuery } from "../../api.js";
import { Bounce, toast } from "react-toastify";
import SpellcheckSuggestions from "../../components/common/SpellcheckSuggestions.jsx";

const SinglePost = () => {
  const params = useParams();

  const [comment, setComment] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");
  const commentInputRef = useRef(null);

  const { data, refetch } = useSinglePostQuery(params?.id);
  const [addComment, addCommentData] = useAddCommentMutation();

  const handleAddComment = async (event) => {
    event.preventDefault();
    const text = comment.trim();
    const postId = data?.post?.id ?? data?.post?._id ?? params?.id;
    if (!text) {
      setSubmitMessage("Write a comment before replying.");
      return;
    }
    if (!postId) {
      setSubmitMessage("The post is still loading. Please try again shortly.");
      return;
    }
    if (addCommentData.isLoading) return;
    setSubmitMessage("Sending your reply...");
    await addComment({ postId, text });
  };

  useEffect(() => {
    if (addCommentData.isSuccess) {
      setComment("");
      setSubmitMessage("Your reply was posted.");
      refetch();
      toast.success(addCommentData.data?.msg || "Comment added", {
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
      const message = addCommentData.error?.data?.msg || addCommentData.error?.data?.err || addCommentData.error?.data?.error || addCommentData.error?.data?.message || addCommentData.error?.message || `Comment request failed${addCommentData.error?.status ? ` (HTTP ${addCommentData.error.status})` : ""}.`;
      setSubmitMessage(message);
      toast.error(message, {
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
    <>
      <main className="mx-auto my-5 flex w-full max-w-3xl flex-col gap-4 px-3">
        <Post e={data?.post} />
        <form id="comment" onSubmit={handleAddComment} className="flex items-start gap-3 rounded-3xl border border-violet-100/80 bg-white/85 p-4 shadow-lg shadow-violet-950/5 dark:border-white/10 dark:bg-[#17131d]/85">
          <div className="min-w-0 flex-1">
            <input ref={commentInputRef} spellCheck aria-label="Write a comment" placeholder="Write a comment..." className="w-full rounded-2xl border border-violet-100 bg-violet-50/40 px-4 py-3 text-sm outline-none transition placeholder:text-gray-500 focus:border-violet-300 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-white/[0.03] dark:focus:border-violet-400/40 dark:focus:ring-violet-900/20" onChange={(e) => setComment(e.target.value)} value={comment} />
            <SpellcheckSuggestions text={comment} onChange={setComment} inputRef={commentInputRef} />
          </div>
          <button type="submit" disabled={!comment.trim() || addCommentData.isLoading || !(data?.post?.id ?? data?.post?._id ?? params?.id)} className="rounded-full bg-gradient-to-r from-violet-600 via-violet-600 to-violet-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-violet-500/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40">{addCommentData.isLoading ? "Sending..." : "Reply"}</button>
        </form>
        <p aria-live="polite" role="status" className={`min-h-5 px-2 text-sm ${addCommentData.isError ? "text-red-600" : "text-gray-500"}`}>{submitMessage}</p>
        <div className="mx-auto flex w-full flex-col gap-2">
          {data
            ? data.post?.comments?.length > 0
              ? data.post.comments.map((e) => {
                  return <Comments key={e.id} e={e} postId={data?.post.id} />; // Changed from _id to id
                })
              : null
            : null}
        </div>
      </main>
    </>
  );
};

export default SinglePost;
