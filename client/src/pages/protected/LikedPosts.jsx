import { useEffect, useState } from "react";
import Post from "../../components/Home/Post";
import Loading from "../../components/common/Loading";
import EmptyState from "../../components/common/EmptyState.jsx";
import { useAllPostQuery } from "../../api.js";
import { useAppState } from "../../context/AppContext.jsx";

const LikedPosts = () => {
  const [page, setPage] = useState(1);
  const [showMore, setShowMore] = useState(true);
  const { data, isLoading } = useAllPostQuery(page);
  const { allPosts, myInfo, darkMode } = useAppState();
  const userId = myInfo?.id ?? myInfo?._id;

  useEffect(() => {
    if (data && (data.posts?.length || 0) < 3) setShowMore(false);
  }, [data]);

  const likedPosts = allPosts.filter((post) =>
    Array.isArray(post?.likes) && post.likes.some((like) => {
      const likerId = like?.user?.id ?? like?.user?._id ?? like?.userId ?? like?.user_id;
      return likerId != null && userId != null && String(likerId) === String(userId);
    })
  );

  return (
    <main className={`mx-auto min-h-screen w-full max-w-3xl pb-24 ${darkMode ? "text-gray-100" : "text-gray-900"}`}>
      <header className="relative isolate overflow-hidden border-b border-violet-100/80 px-5 py-8 dark:border-white/10">
        <div aria-hidden="true" className="absolute -right-8 -top-16 -z-10 h-44 w-44 rounded-full bg-violet-300/25 blur-3xl dark:bg-violet-500/10" />
        <p className="inline-flex rounded-full bg-violet-100 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-violet-700 dark:bg-violet-500/10 dark:text-violet-200">Your collection</p>
        <h1 className="mt-3 bg-gradient-to-r from-violet-600 via-violet-600 to-violet-700 bg-clip-text text-4xl font-black tracking-tight text-transparent dark:from-violet-200 dark:via-violet-200 dark:to-violet-200">Liked posts</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Posts you’ve liked around the community.</p>
      </header>

      {isLoading && allPosts.length === 0 ? <Loading /> : likedPosts.length > 0 ? (
        <div className="flex flex-col">{likedPosts.map((post) => <Post key={post.id ?? post._id} e={post} />)}</div>
      ) : !showMore && !isLoading ? (
        <EmptyState eyebrow="Your collection" icon="♡" title="No liked posts yet" description="When you like a post, it will be easy to find here." />
      ) : isLoading ? <Loading /> : null}

      {showMore && <button type="button" disabled={isLoading} onClick={() => setPage((current) => current + 1)} className="mx-auto my-5 block rounded-full border border-violet-200 bg-white/70 px-6 py-3 text-sm font-bold text-violet-800 shadow-sm transition hover:border-violet-300 hover:bg-violet-50 disabled:opacity-50 dark:border-white/15 dark:bg-white/5 dark:text-violet-200 dark:hover:bg-white/10">{isLoading ? "Loading..." : "Load more posts"}</button>}
    </main>
  );
};

export default LikedPosts;
