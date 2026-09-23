import { useEffect, useState } from "react";
import Post from "../../components/Home/Post";
import Loading from "../../components/common/Loading";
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
      <header className="border-b border-gray-200 px-5 py-7 dark:border-white/10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-500">Your collection</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">Liked posts</h1>
        <p className="mt-2 text-sm text-gray-500">Posts you’ve liked around the community.</p>
      </header>

      {isLoading && allPosts.length === 0 ? <Loading /> : likedPosts.length > 0 ? (
        <div className="flex flex-col">{likedPosts.map((post) => <Post key={post.id ?? post._id} e={post} />)}</div>
      ) : !showMore && !isLoading ? (
        <div className="mx-4 my-8 rounded-3xl border border-dashed border-gray-300 px-6 py-12 text-center dark:border-white/20">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-rose-50 text-2xl text-rose-500 dark:bg-rose-500/10">♡</span>
          <h2 className="mt-4 text-lg font-semibold">No liked posts yet</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">When you like a post, it will be easy to find here.</p>
        </div>
      ) : isLoading ? <Loading /> : null}

      {showMore && <button type="button" disabled={isLoading} onClick={() => setPage((current) => current + 1)} className="mx-auto my-5 block rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold transition hover:bg-gray-100 disabled:opacity-50 dark:border-white/15 dark:hover:bg-white/10">{isLoading ? "Loading..." : "Load more posts"}</button>}
    </main>
  );
};

export default LikedPosts;
