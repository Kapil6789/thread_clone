import Post from "../../components/Home/Post";
import Comments from "../../components/Home/Post/Comments";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAddCommentMutation, useSinglePostQuery } from "../../api.js";
import { Bounce, toast } from "react-toastify";

const SinglePost = () => {
  const params = useParams();

  const [comment, setComment] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");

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
        <form id="comment" onSubmit={handleAddComment} className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <input aria-label="Write a comment" placeholder="Write a comment..." className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm outline-none placeholder:text-gray-500" onChange={(e) => setComment(e.target.value)} value={comment} />
          <button type="submit" disabled={!comment.trim() || addCommentData.isLoading || !(data?.post?.id ?? data?.post?._id ?? params?.id)} className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-black">{addCommentData.isLoading ? "Sending..." : "Reply"}</button>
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
