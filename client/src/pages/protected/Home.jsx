import Input from "../../components/Home/Input";
import Post from "../../components/Home/Post";
import Loading from "../../components/common/Loading";
import EmptyState from "../../components/common/EmptyState.jsx";
import { useAllPostQuery } from "../../api.js";
import { useEffect, useState } from "react";
import { useAppState } from "../../context/AppContext.jsx";

const Home = () => {
  const [page, setPage] = useState(1);
  const [showMore, setShowMore] = useState(true);
  const { data, isLoading } = useAllPostQuery(page);
  const { allPosts, myInfo, darkMode } = useAppState();

  const handleClick = () => {
    setPage((pre) => pre + 1);
  };

  useEffect(() => {
    if (data) {
      if ((data.posts?.length || 0) < 3) {
        setShowMore(false);
      }
    }
  }, [data]);

  return (
    <main className={`mx-auto min-h-[calc(100vh-4rem)] w-full max-w-3xl pb-24 ${darkMode ? "text-gray-100" : "text-gray-900"}`}>
      <header className="relative isolate overflow-hidden border-b border-violet-100/80 px-4 pb-4 pt-8 dark:border-white/10 sm:px-6">
        <div aria-hidden="true" className="absolute -right-10 -top-20 -z-10 h-48 w-48 rounded-full bg-violet-300/30 blur-3xl dark:bg-violet-500/10" />
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-100 to-violet-100 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-violet-800 dark:from-violet-500/15 dark:to-violet-500/10 dark:text-violet-200"><span className="h-1.5 w-1.5 rounded-full bg-violet-500" />Your community</p>
            <h1 className="mt-3 bg-gradient-to-r from-violet-800 via-violet-700 to-violet-600 bg-clip-text text-4xl font-black tracking-tight text-transparent dark:from-violet-200 dark:via-violet-200 dark:to-violet-200">Home</h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">A fresh take on what your community is sharing.</p>
          </div>
          <span className="rounded-full bg-gradient-to-br from-violet-500 via-violet-500 to-violet-400 p-[2px] shadow-lg shadow-violet-500/20"><img src={myInfo?.profilePic || "/image.png"} alt="" className="h-12 w-12 rounded-full border-2 border-white object-cover dark:border-[#100d16]" /></span>
        </div>
        <div role="tablist" aria-label="Feed filter" className="mt-6 flex gap-2">
          <span role="tab" aria-selected="true" className="rounded-full bg-gradient-to-r from-violet-600 to-violet-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-violet-500/15">For you</span>
          <span role="tab" aria-selected="false" className="rounded-full px-4 py-2 text-xs font-semibold text-slate-500 transition hover:bg-violet-50 dark:text-slate-400 dark:hover:bg-white/5">Following</span>
        </div>
      </header>
      <Input />
      <div className="mx-auto mb-10 flex w-full flex-col">
        {allPosts ? (
          allPosts.length > 0 ? (
            allPosts.map((e) => {
              return <Post key={e._id} e={e} />;
            })
          ) : (
            <EmptyState eyebrow="Your community" title="Your feed starts here" description="Share a thought or follow people to bring fresh conversations into your home feed." />
          )
        ) : isLoading ? (
          <Loading />
        ) : null}
      </div>
      {showMore && allPosts?.length > 0 ? (
        <button disabled={isLoading} className="mx-auto my-5 block rounded-full border border-violet-200 bg-white/70 px-6 py-3 text-sm font-bold text-violet-800 shadow-sm transition hover:border-violet-300 hover:bg-violet-50 disabled:opacity-50 dark:border-white/15 dark:bg-white/5 dark:text-violet-200 dark:hover:bg-white/10" onClick={handleClick}>{isLoading ? "Loading..." : "Load more"}</button>
      ) : (
        allPosts?.length > 0 && (
          <p className="mb-20 text-center text-sm text-gray-500">You’ve reached the end</p>
        )
      )}
    </main>
  );
};

export default Home;
